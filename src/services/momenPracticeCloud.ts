import type { PracticeStore } from '../data/apPractice/storage';

const endpoint = import.meta.env.MODE === 'pages' ? '' : import.meta.env.VITE_MOMEN_GRAPHQL_URL?.trim() ?? '';

type GraphQLError = { message?: string };
type GraphQLResult<T> = { data?: T; errors?: GraphQLError[] };
export type CloudSession = { accountId: string; jwt: string };
export type CloudPracticeSnapshot = { id: string; progress: PracticeStore; updatedAt: string | null };

const SIGN_IN = `mutation SignIn($username:String!,$password:String!,$register:Boolean!){authenticateWithUsername(username:$username password:$password register:$register){account{id permissionRoles} jwt{token}}}`;
const LOAD = `query LoadMyProgress{practice_progress(limit:1){id progress_data created_at updated_at}}`;
const INSERT = `mutation InsertMyProgress($playerId:bigint!,$progress:jsonb!){insert_practice_progress_one(object:{player_id:$playerId,progress_data:$progress}){id progress_data updated_at}}`;
const UPDATE = `mutation UpdateMyProgress($id:bigint!,$progress:jsonb!){update_practice_progress_by_pk(pk_columns:{id:$id},_set:{progress_data:$progress}){id progress_data updated_at}}`;

export const cloudSaveConfigured = Boolean(endpoint);

async function request<T>(query:string,variables:Record<string,unknown>,jwt?:string):Promise<T>{
  if(!endpoint) throw new Error('Cloud Save is not configured for this build.');
  let response:Response;
  try {
    response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',...(jwt?{Authorization:`Bearer ${jwt}`}:{})},body:JSON.stringify({query,variables})});
  } catch {
    throw new Error('Cloud Save could not reach the server. Offline progress is unchanged.');
  }
  let result:GraphQLResult<T>;
  try {
    // Momen's bigint scalar is emitted as an unquoted JSON integer. Quote GraphQL
    // id fields before JSON.parse so values never pass through IEEE-754 numbers.
    const text=await response.text();
    result=JSON.parse(text.replace(/("id"\s*:\s*)(-?\d+)/g,'$1"$2"')) as GraphQLResult<T>;
  }
  catch { throw new Error(`Cloud Save returned an unreadable response (HTTP ${response.status}).`); }
  if(!response.ok||result.errors?.length||!result.data){
    const message=result.errors?.map(error=>error.message).filter(Boolean).join('; ');
    throw new Error(message||`Cloud Save request failed (HTTP ${response.status}).`);
  }
  return result.data;
}

function bigint(value:unknown,label:string):string{
  if(typeof value==='string'&&/^\d+$/.test(value)) return value;
  throw new Error(`Cloud Save returned an invalid ${label}.`);
}

export async function authenticateCloud(username:string,password:string,register:boolean):Promise<CloudSession>{
  const data=await request<{authenticateWithUsername:{account:{id:unknown};jwt:{token:string}}}>(SIGN_IN,{username,password,register});
  const auth=data.authenticateWithUsername;
  if(!auth?.jwt?.token) throw new Error('Cloud Save sign-in did not return a user session.');
  return {accountId:bigint(auth.account?.id,'account ID'),jwt:auth.jwt.token};
}

export async function loadCloudPractice(session:CloudSession):Promise<CloudPracticeSnapshot|null>{
  const data=await request<{practice_progress:Array<{id:unknown;progress_data:PracticeStore;updated_at?:string|null}>}>(LOAD,{},session.jwt);
  const row=data.practice_progress?.[0];
  return row?{id:bigint(row.id,'progress ID'),progress:row.progress_data,updatedAt:row.updated_at??null}:null;
}

export async function saveCloudPractice(session:CloudSession,progress:PracticeStore):Promise<CloudPracticeSnapshot>{
  const existing=await loadCloudPractice(session);
  if(existing){
    const data=await request<{update_practice_progress_by_pk:{id:unknown;progress_data:PracticeStore;updated_at?:string|null}}>(UPDATE,{id:existing.id,progress},session.jwt);
    const row=data.update_practice_progress_by_pk;
    if(!row) throw new Error('Cloud Save could not update this snapshot.');
    return {id:bigint(row.id,'progress ID'),progress:row.progress_data,updatedAt:row.updated_at??null};
  }
  const data=await request<{insert_practice_progress_one:{id:unknown;progress_data:PracticeStore;updated_at?:string|null}}>(INSERT,{playerId:session.accountId,progress},session.jwt);
  const row=data.insert_practice_progress_one;
  if(!row) throw new Error('Cloud Save could not create this snapshot.');
  return {id:bigint(row.id,'progress ID'),progress:row.progress_data,updatedAt:row.updated_at??null};
}
