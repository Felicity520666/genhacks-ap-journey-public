import { useGameTranslation } from '../i18n/useGameTranslation';
import {useEffect} from 'react';
import {useLocation,useNavigate,useSearchParams} from 'react-router-dom';
import Layout from '../components/Layout';
import Button from '../components/Button';
import {useLocale} from '../i18n/LocaleContext';
import {AP_CALCULUS_AB_UNITS} from '../data/apCurriculum';
import {UNIT_VIDEO_LESSONS,VIDEO_UI} from '../data/videoLibrary';
import type {LocaleCode} from '../i18n/types';

const safeReturn=(value:string|null)=>value&&['/study/tank-challenge','/showcase'].includes(value)?value:'/study';
const RETURN_QUESTION:Record<LocaleCode,string>={en:'Back to the same question',es:'Volver a la misma pregunta',fr:'Retour à la même question',de:'Zurück zur selben Aufgabe','pt-BR':'Voltar à mesma questão',hi:'उसी प्रश्न पर वापस',ko:'같은 문제로 돌아가기',ja:'同じ問題に戻る','zh-CN':'返回同一道题','zh-TW':'返回同一道題',ar:'العودة إلى السؤال نفسه'};

export default function VideoLessons(){
 const translate=useGameTranslation();
 const nav=useNavigate(),location=useLocation(),[query]=useSearchParams(),{locale}=useLocale(),ui=VIDEO_UI[locale];
 const returnTo=safeReturn(query.get('returnTo')),returnLabel=returnTo==='/study'?ui.back:RETURN_QUESTION[locale];
 useEffect(()=>{if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView({block:'start'})},[location.hash]);
 return <Layout showHomeNav showMenuNav title={ui.library}><main className="video-library"><section className="video-library__panel"><div className="video-library__top"><div><h1>{ui.library}</h1><p>{ui.libraryIntro}</p></div><Button variant="secondary" onClick={()=>nav(returnTo)}>{returnLabel}</Button></div><aside className="video-library__classroom"><a href="https://myap.collegeboard.org/" target="_blank" rel="noreferrer">{ui.classroom}</a><span>{ui.signIn}</span></aside><ol className="video-library__units">{UNIT_VIDEO_LESSONS.map(video=>{const unit=AP_CALCULUS_AB_UNITS[video.unit-1],unitCopy=unit.copy[locale];return <li id={`unit-${video.unit}`} key={video.id}><div><span className="video-library__unit">{ui.unit} {video.unit} · {video.topicId}</span><h2>{unitCopy.title}</h2><p>{translate(video.topic)}</p><small>{translate(video.title)} · {video.source}<br/>{ui.spoken}: {translate(video.language)}</small></div><a className="btn btn--secondary video-library__source" href={video.href} target="_blank" rel="noreferrer">{ui.openSource}</a></li>})}</ol><Button variant="secondary" onClick={()=>nav(returnTo)}>{returnLabel}</Button></section></main></Layout>
}
