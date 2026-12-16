"use client";
import {useEffect} from "react";
import {MotionScope,easing} from "@/components/motion/scope";
import {watchPolicy,type MotionPolicy} from "@/components/motion/policy";

export function AboutMotion(){
  useEffect(()=>{
    if(!("IntersectionObserver" in window)||!Element.prototype.animate)return;
    const target=document.querySelector<HTMLElement>('[data-about-motion="image"] [data-detail-image]');
    if(!target)return;
    const scope=new MotionScope("R17-about");
    let policy:MotionPolicy|undefined;
    let edge:HTMLElement|undefined, seen=false, visible=false;
    const allowed=()=>innerWidth>=1024&&(window.visualViewport?.scale??1)<=1.01&&parseFloat(getComputedStyle(document.documentElement).fontSize)<=20&&policy&&!policy.reduced&&!policy.paused&&!policy.suspended&&policy.visible;
    const settle=()=>{scope.settle();edge?.remove();edge=undefined;};
    const reveal=async()=>{
      if(seen||!allowed()||!visible)return;
      seen=true;
      try{await target.querySelector("img")?.decode();}catch{return;}
      if(scope.disposed||!allowed()||!visible)return;
      edge=document.createElement("span");
      edge.setAttribute("data-about-edge","");
      edge.setAttribute("aria-hidden","true");
      target.append(edge);
      scope.animate(edge,[{clipPath:"inset(0 92% 0 0)"},{clipPath:"inset(0 100% 0 0)"}],{duration:420,easing:easing()},()=>{edge?.remove();edge=undefined;});
    };
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting&&entry.intersectionRatio>=.25;if(visible)void reveal();else settle();},{threshold:[0,.25]});
    scope.observe(observer);
    watchPolicy(scope,state=>{policy=state;if(!allowed())settle();});
    observer.observe(target);
    return ()=>{settle();scope.dispose();};
  },[]);
  return null;
}
