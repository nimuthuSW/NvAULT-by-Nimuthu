(function(){const b=document.createElement("link").relList;if(b&&b.supports&&b.supports("modulepreload"))return;for(const j of document.querySelectorAll('link[rel="modulepreload"]'))r(j);new MutationObserver(j=>{for(const D of j)if(D.type==="childList")for(const K of D.addedNodes)K.tagName==="LINK"&&K.rel==="modulepreload"&&r(K)}).observe(document,{childList:!0,subtree:!0});function s(j){const D={};return j.integrity&&(D.integrity=j.integrity),j.referrerPolicy&&(D.referrerPolicy=j.referrerPolicy),j.crossOrigin==="use-credentials"?D.credentials="include":j.crossOrigin==="anonymous"?D.credentials="omit":D.credentials="same-origin",D}function r(j){if(j.ep)return;j.ep=!0;const D=s(j);fetch(j.href,D)}})();var qs={exports:{}},Ei={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var C0;function _x(){if(C0)return Ei;C0=1;var f=Symbol.for("react.transitional.element"),b=Symbol.for("react.fragment");function s(r,j,D){var K=null;if(D!==void 0&&(K=""+D),j.key!==void 0&&(K=""+j.key),"key"in j){D={};for(var te in j)te!=="key"&&(D[te]=j[te])}else D=j;return j=D.ref,{$$typeof:f,type:r,key:K,ref:j!==void 0?j:null,props:D}}return Ei.Fragment=b,Ei.jsx=s,Ei.jsxs=s,Ei}var w0;function Ox(){return w0||(w0=1,qs.exports=_x()),qs.exports}var o=Ox(),Gs={exports:{}},ae={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var D0;function Rx(){if(D0)return ae;D0=1;var f=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),j=Symbol.for("react.profiler"),D=Symbol.for("react.consumer"),K=Symbol.for("react.context"),te=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),$=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),A=Symbol.for("react.view_transition"),J=Symbol.iterator;function I(h){return h===null||typeof h!="object"?null:(h=J&&h[J]||h["@@iterator"],typeof h=="function"?h:null)}var se={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},k=Object.assign,w={};function L(h,C,Y){this.props=h,this.context=C,this.refs=w,this.updater=Y||se}L.prototype.isReactComponent={},L.prototype.setState=function(h,C){if(typeof h!="object"&&typeof h!="function"&&h!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,h,C,"setState")},L.prototype.forceUpdate=function(h){this.updater.enqueueForceUpdate(this,h,"forceUpdate")};function E(){}E.prototype=L.prototype;function re(h,C,Y){this.props=h,this.context=C,this.refs=w,this.updater=Y||se}var Be=re.prototype=new E;Be.constructor=re,k(Be,L.prototype),Be.isPureReactComponent=!0;var lt=Array.isArray;function W(){}var ue={H:null,A:null,T:null,S:null},St=Object.prototype.hasOwnProperty;function pt(h,C,Y){var X=Y.ref;return{$$typeof:f,type:h,key:C,ref:X!==void 0?X:null,props:Y}}function dt(h,C){return pt(h.type,C,h.props)}function gt(h){return typeof h=="object"&&h!==null&&h.$$typeof===f}function Lt(h){var C={"=":"=0",":":"=2"};return"$"+h.replace(/[=:]/g,function(Y){return C[Y]})}var Sn=/\/+/g;function Ve(h,C){return typeof h=="object"&&h!==null&&h.key!=null?Lt(""+h.key):C.toString(36)}function R(h){switch(h.status){case"fulfilled":return h.value;case"rejected":throw h.reason;default:switch(typeof h.status=="string"?h.then(W,W):(h.status="pending",h.then(function(C){h.status==="pending"&&(h.status="fulfilled",h.value=C)},function(C){h.status==="pending"&&(h.status="rejected",h.reason=C)})),h.status){case"fulfilled":return h.value;case"rejected":throw h.reason}}throw h}function F(h,C,Y,X,de){var he=typeof h;(he==="undefined"||he==="boolean")&&(h=null);var Ne=!1;if(h===null)Ne=!0;else switch(he){case"bigint":case"string":case"number":Ne=!0;break;case"object":switch(h.$$typeof){case f:case b:Ne=!0;break;case _:return Ne=h._init,F(Ne(h._payload),C,Y,X,de)}}if(Ne)return de=de(h),Ne=X===""?"."+Ve(h,0):X,lt(de)?(Y="",Ne!=null&&(Y=Ne.replace(Sn,"$&/")+"/"),F(de,C,Y,"",function(Dt){return Dt})):de!=null&&(gt(de)&&(de=dt(de,Y+(de.key==null||h&&h.key===de.key?"":(""+de.key).replace(Sn,"$&/")+"/")+Ne)),C.push(de)),1;Ne=0;var V=X===""?".":X+":";if(lt(h))for(var ne=0;ne<h.length;ne++)X=h[ne],he=V+Ve(X,ne),Ne+=F(X,C,Y,he,de);else if(ne=I(h),typeof ne=="function")for(h=ne.call(h),ne=0;!(X=h.next()).done;)X=X.value,he=V+Ve(X,ne++),Ne+=F(X,C,Y,he,de);else if(he==="object"){if(typeof h.then=="function")return F(R(h),C,Y,X,de);throw C=String(h),Error("Objects are not valid as a React child (found: "+(C==="[object Object]"?"object with keys {"+Object.keys(h).join(", ")+"}":C)+"). If you meant to render a collection of children, use an array instead.")}return Ne}function P(h,C,Y){if(h==null)return h;var X=[],de=0;return F(h,X,"","",function(he){return C.call(Y,he,de++)}),X}function ve(h){if(h._status===-1){var C=h._result,Y=C();Y.then(function(X){(h._status===0||h._status===-1)&&(h._status=1,h._result=X,Y.status===void 0&&(Y.status="fulfilled",Y.value=X))},function(X){(h._status===0||h._status===-1)&&(h._status=2,h._result=X,Y.status===void 0&&(Y.status="rejected",Y.reason=X))}),h._status===-1&&(h._status=0,h._result=Y)}if(h._status===1)return h._result.default;throw h._result}var be=typeof reportError=="function"?reportError:function(h){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var C=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof h=="object"&&h!==null&&typeof h.message=="string"?String(h.message):String(h),error:h});if(!window.dispatchEvent(C))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",h);return}console.error(h)};function ft(h){var C=ue.T,Y={};Y.types=C!==null?C.types:null,ue.T=Y;try{var X=h(),de=ue.S;de!==null&&de(Y,X),typeof X=="object"&&X!==null&&typeof X.then=="function"&&X.then(W,be)}catch(he){be(he)}finally{C!==null&&Y.types!==null&&(C.types=Y.types),ue.T=C}}function qt(h){var C=ue.T;if(C!==null){var Y=C.types;Y===null?C.types=[h]:Y.indexOf(h)===-1&&Y.push(h)}else ft(qt.bind(null,h))}var cn={map:P,forEach:function(h,C,Y){P(h,function(){C.apply(this,arguments)},Y)},count:function(h){var C=0;return P(h,function(){C++}),C},toArray:function(h){return P(h,function(C){return C})||[]},only:function(h){if(!gt(h))throw Error("React.Children.only expected to receive a single React element child.");return h}};return ae.Activity=p,ae.Children=cn,ae.Component=L,ae.Fragment=s,ae.Profiler=j,ae.PureComponent=re,ae.StrictMode=r,ae.Suspense=G,ae.ViewTransition=A,ae.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ue,ae.__COMPILER_RUNTIME={__proto__:null,c:function(h){return ue.H.useMemoCache(h)}},ae.addTransitionType=qt,ae.cache=function(h){return function(){return h.apply(null,arguments)}},ae.cacheSignal=function(){return null},ae.cloneElement=function(h,C,Y){if(h==null)throw Error("The argument must be a React element, but you passed "+h+".");var X=k({},h.props),de=h.key;if(C!=null)for(he in C.key!==void 0&&(de=""+C.key),C)!St.call(C,he)||he==="key"||he==="__self"||he==="__source"||he==="ref"&&C.ref===void 0||(X[he]=C[he]);var he=arguments.length-2;if(he===1)X.children=Y;else if(1<he){for(var Ne=Array(he),V=0;V<he;V++)Ne[V]=arguments[V+2];X.children=Ne}return pt(h.type,de,X)},ae.createContext=function(h){return h={$$typeof:K,_currentValue:h,_currentValue2:h,_threadCount:0,Provider:null,Consumer:null},h.Provider=h,h.Consumer={$$typeof:D,_context:h},h},ae.createElement=function(h,C,Y){var X,de={},he=null;if(C!=null)for(X in C.key!==void 0&&(he=""+C.key),C)St.call(C,X)&&X!=="key"&&X!=="__self"&&X!=="__source"&&(de[X]=C[X]);var Ne=arguments.length-2;if(Ne===1)de.children=Y;else if(1<Ne){for(var V=Array(Ne),ne=0;ne<Ne;ne++)V[ne]=arguments[ne+2];de.children=V}if(h&&h.defaultProps)for(X in Ne=h.defaultProps,Ne)de[X]===void 0&&(de[X]=Ne[X]);return pt(h,he,de)},ae.createRef=function(){return{current:null}},ae.forwardRef=function(h){return{$$typeof:te,render:h}},ae.isValidElement=gt,ae.lazy=function(h){return{$$typeof:_,_payload:{_status:-1,_result:h},_init:ve}},ae.memo=function(h,C){return{$$typeof:$,type:h,compare:C===void 0?null:C}},ae.startTransition=ft,ae.unstable_useCacheRefresh=function(){return ue.H.useCacheRefresh()},ae.use=function(h){return ue.H.use(h)},ae.useActionState=function(h,C,Y){return ue.H.useActionState(h,C,Y)},ae.useCallback=function(h,C){return ue.H.useCallback(h,C)},ae.useContext=function(h){return ue.H.useContext(h)},ae.useDebugValue=function(){},ae.useDeferredValue=function(h,C){return ue.H.useDeferredValue(h,C)},ae.useEffect=function(h,C){return ue.H.useEffect(h,C)},ae.useEffectEvent=function(h){return ue.H.useEffectEvent(h)},ae.useId=function(){return ue.H.useId()},ae.useImperativeHandle=function(h,C,Y){return ue.H.useImperativeHandle(h,C,Y)},ae.useInsertionEffect=function(h,C){return ue.H.useInsertionEffect(h,C)},ae.useLayoutEffect=function(h,C){return ue.H.useLayoutEffect(h,C)},ae.useMemo=function(h,C){return ue.H.useMemo(h,C)},ae.useOptimistic=function(h,C){return ue.H.useOptimistic(h,C)},ae.useReducer=function(h,C,Y){return ue.H.useReducer(h,C,Y)},ae.useRef=function(h){return ue.H.useRef(h)},ae.useState=function(h){return ue.H.useState(h)},ae.useSyncExternalStore=function(h,C,Y){return ue.H.useSyncExternalStore(h,C,Y)},ae.useTransition=function(){return ue.H.useTransition()},ae.version="19.3.1",ae}var E0;function Ps(){return E0||(E0=1,Gs.exports=Rx()),Gs.exports}var U=Ps(),$s={exports:{}},Ai={},Vs={exports:{}},Ys={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var A0;function Bx(){return A0||(A0=1,(function(f){function b(R,F){var P=R.length;R.push(F);e:for(;0<P;){var ve=P-1>>>1,be=R[ve];if(0<j(be,F))R[ve]=F,R[P]=be,P=ve;else break e}}function s(R){return R.length===0?null:R[0]}function r(R){if(R.length===0)return null;var F=R[0],P=R.pop();if(P!==F){R[0]=P;e:for(var ve=0,be=R.length,ft=be>>>1;ve<ft;){var qt=2*(ve+1)-1,cn=R[qt],h=qt+1,C=R[h];if(0>j(cn,P))h<be&&0>j(C,cn)?(R[ve]=C,R[h]=P,ve=h):(R[ve]=cn,R[qt]=P,ve=qt);else if(h<be&&0>j(C,P))R[ve]=C,R[h]=P,ve=h;else break e}}return F}function j(R,F){var P=R.sortIndex-F.sortIndex;return P!==0?P:R.id-F.id}if(f.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var D=performance;f.unstable_now=function(){return D.now()}}else{var K=Date,te=K.now();f.unstable_now=function(){return K.now()-te}}var G=[],$=[],_=1,p=null,A=3,J=!1,I=!1,se=!1,k=!1,w=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,E=typeof setImmediate<"u"?setImmediate:null;function re(R){for(var F=s($);F!==null;){if(F.callback===null)r($);else if(F.startTime<=R)r($),F.sortIndex=F.expirationTime,b(G,F);else break;F=s($)}}function Be(R){if(se=!1,re(R),!I)if(s(G)!==null)I=!0,lt||(lt=!0,gt());else{var F=s($);F!==null&&Ve(Be,F.startTime-R)}}var lt=!1,W=-1,ue=5,St=-1;function pt(){return k?!0:!(f.unstable_now()-St<ue)}function dt(){if(k=!1,lt){var R=f.unstable_now();St=R;var F=!0;try{e:{I=!1,se&&(se=!1,L(W),W=-1),J=!0;var P=A;try{t:{for(re(R),p=s(G);p!==null&&!(p.expirationTime>R&&pt());){var ve=p.callback;if(typeof ve=="function"){p.callback=null,A=p.priorityLevel;var be=ve(p.expirationTime<=R);if(R=f.unstable_now(),typeof be=="function"){p.callback=be,re(R),F=!0;break t}p===s(G)&&r(G),re(R)}else r(G);p=s(G)}if(p!==null)F=!0;else{var ft=s($);ft!==null&&Ve(Be,ft.startTime-R),F=!1}}break e}finally{p=null,A=P,J=!1}F=void 0}}finally{F?gt():lt=!1}}}var gt;if(typeof E=="function")gt=function(){E(dt)};else if(typeof MessageChannel<"u"){var Lt=new MessageChannel,Sn=Lt.port2;Lt.port1.onmessage=dt,gt=function(){Sn.postMessage(null)}}else gt=function(){w(dt,0)};function Ve(R,F){W=w(function(){R(f.unstable_now())},F)}f.unstable_IdlePriority=5,f.unstable_ImmediatePriority=1,f.unstable_LowPriority=4,f.unstable_NormalPriority=3,f.unstable_Profiling=null,f.unstable_UserBlockingPriority=2,f.unstable_cancelCallback=function(R){R.callback=null},f.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ue=0<R?Math.floor(1e3/R):5},f.unstable_getCurrentPriorityLevel=function(){return A},f.unstable_next=function(R){switch(A){case 1:case 2:case 3:var F=3;break;default:F=A}var P=A;A=F;try{return R()}finally{A=P}},f.unstable_requestPaint=function(){k=!0},f.unstable_runWithPriority=function(R,F){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var P=A;A=R;try{return F()}finally{A=P}},f.unstable_scheduleCallback=function(R,F,P){var ve=f.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?ve+P:ve):P=ve,R){case 1:var be=-1;break;case 2:be=250;break;case 5:be=1073741823;break;case 4:be=1e4;break;default:be=5e3}return be=P+be,R={id:_++,callback:F,priorityLevel:R,startTime:P,expirationTime:be,sortIndex:-1},P>ve?(R.sortIndex=P,b($,R),s(G)===null&&R===s($)&&(se?(L(W),W=-1):se=!0,Ve(Be,P-ve))):(R.sortIndex=be,b(G,R),I||J||(I=!0,lt||(lt=!0,gt()))),R},f.unstable_shouldYield=pt,f.unstable_wrapCallback=function(R){var F=A;return function(){var P=A;A=F;try{return R.apply(this,arguments)}finally{A=P}}}})(Ys)),Ys}var _0;function Ux(){return _0||(_0=1,Vs.exports=Bx()),Vs.exports}var Qs={exports:{}},rt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var O0;function kx(){if(O0)return rt;O0=1;var f=Ps();function b(_){var p="https://react.dev/errors/"+_;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var A=2;A<arguments.length;A++)p+="&args[]="+encodeURIComponent(arguments[A])}return"Minified React error #"+_+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(){}var r={d:{f:s,r:function(){throw Error(b(522))},D:s,C:s,L:s,m:s,X:s,S:s,M:s},p:0,findDOMNode:null},j=Symbol.for("react.portal"),D=Symbol.for("react.recoverable"),K=Symbol.for("react.optimistic_key");function te(_,p,A){var J=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:j,key:J==null?null:J===K?K:""+J,children:_,containerInfo:p,implementation:A}}var G=f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function $(_,p){if(_==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return rt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,rt.browser=function(_){return{$$typeof:D,_reason:_}},rt.createPortal=function(_,p){var A=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(b(299));return te(_,p,null,A)},rt.flushSync=function(_){var p=G.T,A=r.p;try{if(G.T=null,r.p=2,_)return _()}finally{G.T=p,r.p=A,r.d.f()}},rt.preconnect=function(_,p){typeof _=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(_,p))},rt.prefetchDNS=function(_){typeof _=="string"&&r.d.D(_)},rt.preinit=function(_,p){if(typeof _=="string"&&p&&typeof p.as=="string"){var A=p.as,J=$(A,p.crossOrigin),I=typeof p.integrity=="string"?p.integrity:void 0,se=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;A==="style"?r.d.S(_,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:J,integrity:I,fetchPriority:se}):A==="script"&&r.d.X(_,{crossOrigin:J,integrity:I,fetchPriority:se,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},rt.preinitModule=function(_,p){if(typeof _=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var A=$(p.as,p.crossOrigin);r.d.M(_,{crossOrigin:A,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&r.d.M(_)},rt.preload=function(_,p){if(typeof _=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var A=p.as,J=$(A,p.crossOrigin);r.d.L(_,A,{crossOrigin:J,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},rt.preloadModule=function(_,p){if(typeof _=="string")if(p){var A=$(p.as,p.crossOrigin);r.d.m(_,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:A,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else r.d.m(_)},rt.requestFormReset=function(_){r.d.r(_)},rt.unstable_batchedUpdates=function(_,p){return _(p)},rt.useFormState=function(_,p,A){return G.H.useFormState(_,p,A)},rt.useFormStatus=function(){return G.H.useHostTransitionStatus()},rt.version="19.3.1",rt}var R0;function Hx(){if(R0)return Qs.exports;R0=1;function f(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f)}catch(b){console.error(b)}}return f(),Qs.exports=kx(),Qs.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var B0;function Lx(){if(B0)return Ai;B0=1;var f=Ux(),b=Ps(),s=Hx();function r(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function j(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function D(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function K(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function te(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function G(e){if(D(e)!==e)throw Error(r(188))}function $(e){var t=e.alternate;if(!t){if(t=D(e),t===null)throw Error(r(188));return t!==e?null:e}for(var n=e,l=t;;){var a=n.return;if(a===null)break;var i=a.alternate;if(i===null){if(l=a.return,l!==null){n=l;continue}break}if(a.child===i.child){for(i=a.child;i;){if(i===n)return G(a),e;if(i===l)return G(a),t;i=i.sibling}throw Error(r(188))}if(n.return!==l.return)n=a,l=i;else{for(var u=!1,c=a.child;c;){if(c===n){u=!0,n=a,l=i;break}if(c===l){u=!0,l=a,n=i;break}c=c.sibling}if(!u){for(c=i.child;c;){if(c===n){u=!0,n=i,l=a;break}if(c===l){u=!0,l=i,n=a;break}c=c.sibling}if(!u)throw Error(r(189))}}if(n.alternate!==l)throw Error(r(190))}if(n.tag!==3)throw Error(r(188));return n.stateNode.current===n?e:t}function _(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=_(e),t!==null)return t;e=e.sibling}return null}function p(e,t,n,l,a,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,l,a,i)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&p(e.child,t,n,l,a,i))return!0;e=e.sibling}return!1}function A(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function J(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function I(e){var t=[null,null],n=A(e);return n===null||se(t,e,n.child,{foundSelf:!1}),t}function se(e,t,n,l){for(;n!==null;){if(n===t)l.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(l.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&se(e,t,n.child,l))return!0;n=n.sibling}return!1}function k(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(r(559))}}var w=null,L=null;function E(e,t,n){return e===n?!0:e===t?(w=e,!0):!1}function re(e,t,n){return e===n?(L=e,!1):e===t?(L!==null&&(w=e),!0):!1}function Be(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function lt(e,t,n){for(var l=0,a=e;a;a=n(a))l++;a=0;for(var i=t;i;i=n(i))a++;for(;0<l-a;)e=n(e),l--;for(;0<a-l;)t=n(t),a--;for(;l--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var W=Object.assign,ue=Symbol.for("react.element"),St=Symbol.for("react.transitional.element"),pt=Symbol.for("react.portal"),dt=Symbol.for("react.fragment"),gt=Symbol.for("react.strict_mode"),Lt=Symbol.for("react.profiler"),Sn=Symbol.for("react.consumer"),Ve=Symbol.for("react.context"),R=Symbol.for("react.forward_ref"),F=Symbol.for("react.suspense"),P=Symbol.for("react.suspense_list"),ve=Symbol.for("react.memo"),be=Symbol.for("react.lazy"),ft=Symbol.for("react.activity"),qt=Symbol.for("react.legacy_hidden"),cn=Symbol.for("react.memo_cache_sentinel"),h=Symbol.for("react.view_transition"),C=Symbol.for("react.recoverable"),Y=Symbol.iterator;function X(e){return e===null||typeof e!="object"?null:(e=Y&&e[Y]||e["@@iterator"],typeof e=="function"?e:null)}var de=Symbol.for("react.client.reference");function he(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===de?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case dt:return"Fragment";case Lt:return"Profiler";case gt:return"StrictMode";case F:return"Suspense";case P:return"SuspenseList";case ft:return"Activity";case h:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case pt:return"Portal";case Ve:return e.displayName||"Context";case Sn:return(e._context.displayName||"Context")+".Consumer";case R:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ve:return t=e.displayName||null,t!==null?t:he(e.type)||"Memo";case be:t=e._payload,e=e._init;try{return he(e(t))}catch{}}return null}var Ne=Array.isArray,V=b.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ne=s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Dt={pending:!1,data:null,method:null,action:null},Ll=[],kn=-1;function Gt(e){return{current:e}}function Ye(e){0>kn||(e.current=Ll[kn],Ll[kn]=null,kn--)}function Ee(e,t){kn++,Ll[kn]=e.current,e.current=t}var ze=Gt(null),Qe=Gt(null),Wt=Gt(null),fl=Gt(null);function ml(e,t){switch(Ee(Wt,t),Ee(Qe,e),Ee(ze,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Um(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Um(t),e=km(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ye(ze),Ee(ze,e)}function Nt(){Ye(ze),Ye(Qe),Ye(Wt)}function Fe(e){var t=e.memoizedState;t!==null&&(Ca._currentValue=t.memoizedState,Ee(fl,e)),t=ze.current;var n=km(t,e.type);t!==n&&(Ee(Qe,e),Ee(ze,n))}function Pt(e){Qe.current===e&&(Ye(ze),Ye(Qe)),fl.current===e&&(Ye(fl),Ca._currentValue=Dt)}var hl,_a;function en(e){if(hl===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);hl=t&&t[1]||"",_a=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+hl+e+_a}var Oa=!1;function ql(e,t){if(!e||Oa)return"";Oa=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var M=function(){throw Error()};if(Object.defineProperty(M.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(M,[])}catch(O){var g=O}Reflect.construct(e,[],M)}else{try{M.call()}catch(O){g=O}M=!1;try{var S=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),M=!0,new e}finally{M&&(S!==void 0?Object.defineProperty(e.prototype,"props",S):delete e.prototype.props)}}}else{try{throw Error()}catch(O){g=O}(M=e())&&typeof M.catch=="function"&&M.catch(function(){})}}catch(O){if(O&&g&&typeof O.stack=="string")return[O.stack,g.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=l.DetermineComponentFrameRoot(),u=i[0],c=i[1];if(u&&c){var d=u.split(`
`),y=c.split(`
`);for(a=l=0;l<d.length&&!d[l].includes("DetermineComponentFrameRoot");)l++;for(;a<y.length&&!y[a].includes("DetermineComponentFrameRoot");)a++;if(l===d.length||a===y.length)for(l=d.length-1,a=y.length-1;1<=l&&0<=a&&d[l]!==y[a];)a--;for(;1<=l&&0<=a;l--,a--)if(d[l]!==y[a]){if(l!==1||a!==1)do if(l--,a--,0>a||d[l]!==y[a]){var N=`
`+d[l].replace(" at new "," at ");return e.displayName&&N.includes("<anonymous>")&&(N=N.replace("<anonymous>",e.displayName)),N}while(1<=l&&0<=a);break}}}finally{Oa=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?en(n):""}function Ri(e,t){switch(e.tag){case 26:case 27:case 5:return en(e.type);case 16:return en("Lazy");case 13:return e.child!==t&&t!==null?en("Suspense Fallback"):en("Suspense");case 19:return en("SuspenseList");case 0:case 15:return ql(e.type,!1);case 11:return ql(e.type.render,!1);case 1:return ql(e.type,!0);case 31:return en("Activity");case 30:return en("ViewTransition");default:return""}}function Bi(e){try{var t="",n=null;do t+=Ri(e,n),n=e,e=e.return;while(e);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Ra=Object.prototype.hasOwnProperty,Ba=f.unstable_scheduleCallback,Ua=f.unstable_cancelCallback,Ui=f.unstable_shouldYield,fu=f.unstable_requestPaint,mt=f.unstable_now,z=f.unstable_getCurrentPriorityLevel,B=f.unstable_ImmediatePriority,Q=f.unstable_UserBlockingPriority,xe=f.unstable_NormalPriority,Ge=f.unstable_LowPriority,$t=f.unstable_IdlePriority,ye=f.log,ka=f.unstable_setDisableYieldValue,sn=null,We=null;function Hn(e){if(typeof ye=="function"&&ka(e),We&&typeof We.setStrictMode=="function")try{We.setStrictMode(sn,e)}catch{}}var Et=Math.clz32?Math.clz32:Qh,Vh=Math.log,Yh=Math.LN2;function Qh(e){return e>>>=0,e===0?32:31-(Vh(e)/Yh|0)|0}var ki=256,Hi=262144,Li=4194304;function pl(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function qi(e,t,n){var l=e.pendingLanes;if(l===0)return 0;var a=0,i=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var c=l&134217727;return c!==0?(l=c&~i,l!==0?a=pl(l):(u&=c,u!==0?a=pl(u):n||(n=c&~e,n!==0&&(a=pl(n))))):(c=l&~i,c!==0?a=pl(c):u!==0?a=pl(u):n||(n=l&~e,n!==0&&(a=pl(n)))),a===0?0:t!==0&&t!==a&&(t&i)===0&&(i=a&-a,n=t&-t,i>=n||i===32&&(n&4194048)!==0)?t:a}function Ha(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ur(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var l=31-Et(n),a=1<<l;t|=e[l],n&=~a}return t}function Xh(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cr(){var e=Li;return Li<<=1,(Li&62914560)===0&&(Li=4194304),e}function mu(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function La(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Zh(e,t,n,l,a,i){var u=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var c=e.entanglements,d=e.expirationTimes,y=e.hiddenUpdates;for(n=u&~n;0<n;){var N=31-Et(n),M=1<<N;c[N]=0,d[N]=-1;var g=y[N];if(g!==null)for(y[N]=null,N=0;N<g.length;N++){var S=g[N];S!==null&&(S.lane&=-536870913)}n&=~M}l!==0&&sr(e,l,0),i!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=i&~(u&~t))}function sr(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-Et(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|n&261930}function rr(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var l=31-Et(n),a=1<<l;a&t|e[l]&t&&(e[l]|=t),n&=~a}}function dr(e,t){var n=t&-t;return n=(n&42)!==0?1:hu(n),(n&(e.suspendedLanes|t))!==0?0:n}function hu(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function pu(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function fr(){var e=ne.p;return e!==0?e:(e=window.event,e===void 0?32:b0(e.type))}function mr(e,t){var n=ne.p;try{return ne.p=e,t()}finally{ne.p=n}}var Nn=Math.random().toString(36).slice(2),at="__reactFiber$"+Nn,zt="__reactProps$"+Nn,Gl="__reactContainer$"+Nn,hr="__reactEvents$"+Nn,Ih="__reactListeners$"+Nn,Kh="__reactHandles$"+Nn,pr="__reactResources$"+Nn,qa="__reactMarker$"+Nn,Gi="__reactLoad$"+Nn;function $i(e){delete e[at],delete e[zt],delete e[Ih],delete e[Kh]}function gl(e){var t;if(t=e[at])return t;for(var n=e.parentNode;n;){if(t=n[Gl]||n[at]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=e0(e);e!==null;){if(n=e[at])return n;e=e0(e)}return t}e=n,n=e.parentNode}return null}function $l(e){if(e=e[at]||e[Gl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ga(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(r(33))}function Vl(e){var t=e[pr];return t||(t=e[pr]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Pe(e){e[qa]=!0}function gr(e){e[Gi]=void 0}var xr=new Set,yr={};function xl(e,t){Yl(e,t),Yl(e+"Capture",t)}function Yl(e,t){for(yr[e]=t,e=0;e<t.length;e++)xr.add(t[e])}var Jh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),vr={},br={};function Fh(e){return Ra.call(br,e)?!0:Ra.call(vr,e)?!1:Jh.test(e)?br[e]=!0:(vr[e]=!0,!1)}var Te=!1;function Sr(){var e=Te;return Te=!1,e}function Vi(e,t,n){if(Fh(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Yi(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function zn(e,t,n,l){if(l===null)e.removeAttribute(n);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,l)}}function At(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Nr(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Wh(e,t,n){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var a=l.get,i=l.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(u){n=""+u,i.call(this,u)}}),Object.defineProperty(e,t,{enumerable:l.enumerable}),{getValue:function(){return n},setValue:function(u){n=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function gu(e){if(!e._valueTracker){var t=Nr(e)?"checked":"value";e._valueTracker=Wh(e,t,""+e[t])}}function zr(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),l="";return e&&(l=Nr(e)?e.checked?"true":"false":e.value),e=l,e!==n?(t.setValue(e),!0):!1}var Ph=/[\n"\\]/g;function Vt(e){return e.replace(Ph,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function xu(e,t,n,l,a,i,u,c){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),t!=null?u==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+At(t)):e.value!==""+At(t)&&(e.value=""+At(t)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),t!=null?u==="number"&&e.value==t?yu(e,At(e.value)):yu(e,At(t)):n!=null?yu(e,At(n)):l!=null&&e.removeAttribute("value"),a==null&&i!=null&&(e.defaultChecked=!!i),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+At(c):e.removeAttribute("name")}function Tr(e,t,n,l,a,i,u,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){gu(e);return}n=n!=null?""+At(n):"",t=t!=null?""+At(t):n,c||t===e.value||(e.value=t),e.defaultValue=t}l=l??a,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=c?e.checked:!!l,e.defaultChecked=!!l,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),gu(e)}function yu(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Ql(e,t,n,l){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&l&&(e[n].defaultSelected=!0)}else{for(n=""+At(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,l&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function Mr(e,t,n){if(t!=null&&(t=""+At(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+At(n):""}function jr(e,t,n,l){if(t==null){if(l!=null){if(n!=null)throw Error(r(92));if(Ne(l)){if(1<l.length)throw Error(r(93));l=l[0]}n=l}n==null&&(n=""),t=n}n=At(t),e.defaultValue=n,l=e.textContent,l===n&&l!==""&&l!==null&&(e.value=l),gu(e)}function Xl(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var ep=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Cr(e,t,n){var l=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,n):typeof n!="number"||n===0||ep.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function wr(e,t,n){if(t!=null&&typeof t!="object")throw Error(r(62));if(e=e.style,n!=null){for(var l in n)!n.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",Te=!0);for(var a in t)l=t[a],t.hasOwnProperty(a)&&n[a]!==l&&(Cr(e,a,l),Te=!0)}else for(var i in t)t.hasOwnProperty(i)&&Cr(e,i,t[i])}function vu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var tp=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),np=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Qi(e){return np.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function rn(){}var bu=null;function Su(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Zl=null,Il=null;function Dr(e){var t=$l(e);if(t&&(e=t.stateNode)){var n=e[zt]||null;e:switch(e=t.stateNode,t.type){case"input":if(xu(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Vt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var l=n[t];if(l!==e&&l.form===e.form){var a=l[zt]||null;if(!a)throw Error(r(90));xu(l,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)l=n[t],l.form===e.form&&zr(l)}break e;case"textarea":Mr(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Ql(e,!!n.multiple,t,!1)}}}var Nu=!1;function Er(e,t,n){if(Nu)return e(t,n);Nu=!0;try{var l=e(t);return l}finally{if(Nu=!1,(Zl!==null||Il!==null)&&(Xo(),Zl&&(t=Zl,e=Il,Il=Zl=null,Dr(t),e)))for(t=0;t<e.length;t++)Dr(e[t])}}function $a(e,t){var n=e.stateNode;if(n===null)return null;var l=n[zt]||null;if(l===null)return null;n=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(r(231,t,typeof n));return n}var Tn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),zu=!1;if(Tn)try{var Va={};Object.defineProperty(Va,"passive",{get:function(){zu=!0}}),window.addEventListener("test",Va,Va),window.removeEventListener("test",Va,Va)}catch{zu=!1}var Ln=null,Tu=null,Xi=null;function Ar(){if(Xi)return Xi;var e,t=Tu,n=t.length,l,a="value"in Ln?Ln.value:Ln.textContent,i=a.length;for(e=0;e<n&&t[e]===a[e];e++);var u=n-e;for(l=1;l<=u&&t[n-l]===a[i-l];l++);return Xi=a.slice(e,1<l?1-l:void 0)}function Zi(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ii(){return!0}function _r(){return!1}function xt(e){function t(n,l,a,i,u){this._reactName=n,this._targetInst=a,this.type=l,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(n=e[c],this[c]=n?n(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Ii:_r,this.isPropagationStopped=_r,this}return W(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ii)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ii)},persist:function(){},isPersistent:Ii}),t}var qn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ki=xt(qn),Ya=W({},qn,{view:0,detail:0}),lp=xt(Ya),Mu,ju,Qa,Ji=W({},Ya,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Qa&&(Qa&&e.type==="mousemove"?(Mu=e.screenX-Qa.screenX,ju=e.screenY-Qa.screenY):ju=Mu=0,Qa=e),Mu)},movementY:function(e){return"movementY"in e?e.movementY:ju}}),Or=xt(Ji),ap=W({},Ji,{dataTransfer:0}),ip=xt(ap),op=W({},Ya,{relatedTarget:0}),Cu=xt(op),up=W({},qn,{animationName:0,elapsedTime:0,pseudoElement:0}),cp=xt(up),sp=W({},qn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),rp=xt(sp),dp=W({},qn,{data:0}),Rr=xt(dp),fp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},mp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},hp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function pp(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=hp[e])?!!t[e]:!1}function wu(){return pp}var gp=W({},Ya,{key:function(e){if(e.key){var t=fp[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Zi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?mp[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wu,charCode:function(e){return e.type==="keypress"?Zi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Zi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),xp=xt(gp),yp=W({},Ji,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Br=xt(yp),vp=W({},qn,{submitter:0}),bp=xt(vp),Sp=W({},Ya,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wu}),Np=xt(Sp),zp=W({},qn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Tp=xt(zp),Mp=W({},Ji,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),jp=xt(Mp),Cp=W({},qn,{newState:0,oldState:0,source:0}),wp=xt(Cp),Dp=[9,13,27,32],Du=Tn&&"CompositionEvent"in window,Xa=null;Tn&&"documentMode"in document&&(Xa=document.documentMode);var Ep=Tn&&"TextEvent"in window&&!Xa,Ur=Tn&&(!Du||Xa&&8<Xa&&11>=Xa),kr=" ",Hr=!1;function Lr(e,t){switch(e){case"keyup":return Dp.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function qr(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Kl=!1;function Ap(e,t){switch(e){case"compositionend":return qr(t);case"keypress":return t.which!==32?null:(Hr=!0,kr);case"textInput":return e=t.data,e===kr&&Hr?null:e;default:return null}}function _p(e,t){if(Kl)return e==="compositionend"||!Du&&Lr(e,t)?(e=Ar(),Xi=Tu=Ln=null,Kl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ur&&t.locale!=="ko"?null:t.data;default:return null}}var Op={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Gr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Op[e.type]:t==="textarea"}function $r(e,t,n,l){Zl?Il?Il.push(l):Il=[l]:Zl=l,t=Wo(t,"onChange"),0<t.length&&(n=new Ki("onChange","change",null,n,l),e.push({event:n,listeners:t}))}var Za=null,Ia=null;function Rp(e){Em(e,0)}function Fi(e){var t=Ga(e);if(zr(t))return e}function Vr(e,t){if(e==="change")return t}var Yr=!1;if(Tn){var Eu;if(Tn){var Au="oninput"in document;if(!Au){var Qr=document.createElement("div");Qr.setAttribute("oninput","return;"),Au=typeof Qr.oninput=="function"}Eu=Au}else Eu=!1;Yr=Eu&&(!document.documentMode||9<document.documentMode)}function Xr(){Za&&(Za.detachEvent("onpropertychange",Zr),Ia=Za=null)}function Zr(e){if(e.propertyName==="value"&&Fi(Ia)){var t=[];$r(t,Ia,e,Su(e)),Er(Rp,t)}}function Bp(e,t,n){e==="focusin"?(Xr(),Za=t,Ia=n,Za.attachEvent("onpropertychange",Zr)):e==="focusout"&&Xr()}function Up(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Fi(Ia)}function kp(e,t){if(e==="click")return Fi(t)}function Hp(e,t){if(e==="input"||e==="change")return Fi(t)}function Lp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var _t=typeof Object.is=="function"?Object.is:Lp;function Ka(e,t){if(_t(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),l=Object.keys(t);if(n.length!==l.length)return!1;for(l=0;l<n.length;l++){var a=n[l];if(!Ra.call(t,a)||!_t(e[a],t[a]))return!1}return!0}function _u(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ir(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Kr(e,t){var n=Ir(e);e=0;for(var l;n;){if(n.nodeType===3){if(l=e+n.textContent.length,e<=t&&l>=t)return{node:n,offset:t-e};e=l}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ir(n)}}function Jr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Jr(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Fr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=_u(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=_u(e.document)}return t}function Ou(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var qp=Tn&&"documentMode"in document&&11>=document.documentMode,Jl=null,Ru=null,Ja=null,Bu=!1;function Wr(e,t,n){var l=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Bu||Jl==null||Jl!==_u(l)||(l=Jl,"selectionStart"in l&&Ou(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Ja&&Ka(Ja,l)||(Ja=l,l=Wo(Ru,"onSelect"),0<l.length&&(t=new Ki("onSelect","select",null,t,n),e.push({event:t,listeners:l}),t.target=Jl)))}function yl(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Fl={animationend:yl("Animation","AnimationEnd"),animationiteration:yl("Animation","AnimationIteration"),animationstart:yl("Animation","AnimationStart"),transitionrun:yl("Transition","TransitionRun"),transitionstart:yl("Transition","TransitionStart"),transitioncancel:yl("Transition","TransitionCancel"),transitionend:yl("Transition","TransitionEnd")},Uu={},Pr={};Tn&&(Pr=document.createElement("div").style,"AnimationEvent"in window||(delete Fl.animationend.animation,delete Fl.animationiteration.animation,delete Fl.animationstart.animation),"TransitionEvent"in window||delete Fl.transitionend.transition);function vl(e){if(Uu[e])return Uu[e];if(!Fl[e])return e;var t=Fl[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Pr)return Uu[e]=t[n];return e}var ed=vl("animationend"),td=vl("animationiteration"),nd=vl("animationstart"),Gp=vl("transitionrun"),$p=vl("transitionstart"),Vp=vl("transitioncancel"),ld=vl("transitionend"),ad=new Map,ku="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ku.push("scrollEnd");function tn(e,t){ad.set(e,t),xl(t,[e])}var Yp=0;function Mn(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=on.identifierPrefix;var n=Yp++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function id(e){if(e==null||typeof e=="string")return e;var t=null,n=xa;if(n!==null)for(var l=0;l<n.length;l++){var a=e[n[l]];if(a!=null){if(a==="none")return"none";t=t==null?a:t+(" "+a)}}return t??e.default}function jn(e,t){return e=id(e),t=id(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Wi=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Yt=[],Wl=0,Hu=0;function Pi(){for(var e=Wl,t=Hu=Wl=0;t<e;){var n=Yt[t];Yt[t++]=null;var l=Yt[t];Yt[t++]=null;var a=Yt[t];Yt[t++]=null;var i=Yt[t];if(Yt[t++]=null,l!==null&&a!==null){var u=l.pending;u===null?a.next=a:(a.next=u.next,u.next=a),l.pending=a}i!==0&&od(n,a,i)}}function eo(e,t,n,l){Yt[Wl++]=e,Yt[Wl++]=t,Yt[Wl++]=n,Yt[Wl++]=l,Hu|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function Lu(e,t,n,l){return eo(e,t,n,l),to(e)}function bl(e,t){return eo(e,null,null,t),to(e)}function od(e,t,n){e.lanes|=n;var l=e.alternate;l!==null&&(l.lanes|=n);for(var a=!1,i=e.return;i!==null;)i.childLanes|=n,l=i.alternate,l!==null&&(l.childLanes|=n),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(a=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,a&&t!==null&&(a=31-Et(n),e=i.hiddenUpdates,l=e[a],l===null?e[a]=[t]:l.push(t),t.lane=n|536870912),i):null}function to(e){if(50<yi)throw yi=0,Qo=null,Error(r(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Pl={};function Qp(e,t,n,l){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Tt(e,t,n,l){return new Qp(e,t,n,l)}function qu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Cn(e,t){var n=e.alternate;return n===null?(n=Tt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ud(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function no(e,t,n,l,a,i){var u=0;if(l=e,typeof l=="function")qu(l)&&(u=1);else if(typeof l=="string")u=vx(e,n,ze.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case ft:return e=Tt(31,n,t,a),e.elementType=ft,e.lanes=i,e;case dt:return Sl(n.children,a,i,t);case gt:u=8,a|=24;break;case Lt:return e=Tt(12,n,t,a|2),e.elementType=Lt,e.lanes=i,e;case F:return e=Tt(13,n,t,a),e.elementType=F,e.lanes=i,e;case P:return e=Tt(19,n,t,a),e.elementType=P,e.lanes=i,e;case qt:case h:return e=a|32,e=Tt(30,n,t,e),e.elementType=h,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case Ve:u=10;break e;case Sn:u=9;break e;case R:u=11;break e;case ve:u=14;break e;case be:u=16,l=null;break e}u=29,n=Error(r(130,e===null?"null":typeof e,"")),l=null}return t=Tt(u,n,t,a),t.elementType=e,t.type=l,t.lanes=i,t}function Sl(e,t,n,l){return e=Tt(7,e,l,t),e.lanes=n,e}function Gu(e,t,n){return e=Tt(6,e,null,t),e.lanes=n,e}function cd(e){var t=Tt(18,null,null,0);return t.stateNode=e,t}function $u(e,t,n){return t=Tt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var sd=new WeakMap;function Qt(e,t){if(typeof e=="object"&&e!==null){var n=sd.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Bi(t)},sd.set(e,t),t)}return{value:e,source:t,stack:Bi(t)}}var ea=[],ta=0,lo=null,Fa=0,Xt=[],Zt=0,Gn=null,dn=1,fn="";function wn(e,t){ea[ta++]=Fa,ea[ta++]=lo,lo=e,Fa=t}function rd(e,t,n){Xt[Zt++]=dn,Xt[Zt++]=fn,Xt[Zt++]=Gn,Gn=e;var l=dn;e=fn;var a=32-Et(l)-1;l&=~(1<<a),n+=1;var i=32-Et(t)+a;if(30<i){var u=a-a%5;i=(l&(1<<u)-1).toString(32),l>>=u,a-=u,dn=1<<32-Et(t)+a|n<<a|l,fn=i+e}else dn=1<<i|n<<a|l,fn=e}function ao(e){e.return!==null&&(wn(e,1),rd(e,1,0))}function Vu(e){for(;e===lo;)lo=ea[--ta],ea[ta]=null,Fa=ea[--ta],ea[ta]=null;for(;e===Gn;)Gn=Xt[--Zt],Xt[Zt]=null,fn=Xt[--Zt],Xt[Zt]=null,dn=Xt[--Zt],Xt[Zt]=null}function dd(e,t){Xt[Zt++]=dn,Xt[Zt++]=fn,Xt[Zt++]=Gn,dn=t.id,fn=t.overflow,Gn=e}var et=null,Oe=null,ce=!1,$n=null,It=!1,Yu=Error(r(519));function Vn(e){var t=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Wa(Qt(t,e)),Yu}function fd(e){var t=e.stateNode,n=e.type,l=e.memoizedProps;switch(t[at]=e,t[zt]=l,n){case"dialog":me("cancel",t),me("close",t);break;case"iframe":case"object":case"embed":me("load",t);break;case"video":case"audio":for(n=0;n<bi.length;n++)me(bi[n],t);break;case"source":me("error",t);break;case"img":case"image":case"link":me("error",t),me("load",t);break;case"details":me("toggle",t);break;case"input":me("invalid",t),Tr(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":me("invalid",t);break;case"textarea":me("invalid",t),jr(t,l.value,l.defaultValue,l.children)}n=l.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||l.suppressHydrationWarning===!0||Rm(t.textContent,n)?(l.popover!=null&&(me("beforetoggle",t),me("toggle",t)),l.onScroll!=null&&me("scroll",t),l.onScrollEnd!=null&&me("scrollend",t),l.onClick!=null&&(t.onclick=rn),t=!0):t=!1,t||Vn(e,!0)}function io(e){for(et=e.return;et;)switch(et.tag){case 5:case 31:case 13:It=!1;return;case 27:case 3:It=!0;return;default:et=et.return}}function na(e){if(e!==et)return!1;if(!ce)return io(e),ce=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||bs(e.type,e.memoizedProps)),n=!n),n&&Oe&&Vn(e),io(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Oe=Pm(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Oe=Pm(e)}else t===27?(t=Oe,il(e.type)?(e=Ds,Ds=null,Oe=e):Oe=t):Oe=et?Jt(e.stateNode.nextSibling):null;return!0}function Nl(){Oe=et=null,ce=!1}function Qu(){var e=$n;return e!==null&&(Ct===null?Ct=e:Ct.push.apply(Ct,e),$n=null),e}function Wa(e){$n===null?$n=[e]:$n.push(e)}var Xu=Gt(null),zl=null,Dn=null;function Yn(e,t,n){Ee(Xu,t._currentValue),t._currentValue=n}function En(e){e._currentValue=Xu.current,Ye(Xu)}function oo(e,t,n){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===n)break;e=e.return}}function Zu(e,t,n,l){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var i=a.dependencies;if(i!==null){var u=a.child;i=i.firstContext;e:for(;i!==null;){var c=i;i=a;for(var d=0;d<t.length;d++)if(c.context===t[d]){i.lanes|=n,c=i.alternate,c!==null&&(c.lanes|=n),oo(i.return,n,e),l||(u=null);break e}i=c.next}}else if(a.tag===18){if(u=a.return,u===null)throw Error(r(341));u.lanes|=n,i=u.alternate,i!==null&&(i.lanes|=n),oo(u,n,e),u=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,u=a.alternate,u!==null&&(u.lanes|=n),oo(a.return,n,e),u=a.child,u=u!==null?u.sibling:null):u=a.child;if(u!==null)u.return=a;else for(u=a;u!==null;){if(u===e){u=null;break}if(a=u.sibling,a!==null){a.return=u.return,u=a;break}u=u.return}a=u}}function Tl(e,t,n,l){e=null;for(var a=t,i=!1;a!==null;){if(!i){if((a.flags&524288)!==0)i=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var u=a.alternate;if(u===null)throw Error(r(387));if(u=u.memoizedProps,u!==null){var c=a.type;_t(a.pendingProps.value,u.value)||(e!==null?e.push(c):e=[c])}}else if(a===fl.current){if(u=a.alternate,u===null)throw Error(r(387));u.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(Ca):e=[Ca])}a=a.return}return e!==null&&Zu(t,e,n,l),t.flags|=262144,e!==null}function uo(e){for(e=e.firstContext;e!==null;){if(!_t(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ml(e){zl=e,Dn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function it(e){return md(zl,e)}function co(e,t){return zl===null&&Ml(e),md(e,t)}function md(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Dn===null){if(e===null)throw Error(r(308));Dn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Dn=Dn.next=t;return n}var Xp=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Zp=f.unstable_scheduleCallback,Ip=f.unstable_NormalPriority,Xe={$$typeof:Ve,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Iu(){return{controller:new Xp,data:new Map,refCount:0}}function Pa(e){e.refCount--,e.refCount===0&&Zp(Ip,function(){e.controller.abort()})}function hd(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var l=t[e];n.indexOf(l)===-1&&n.push(l)}}}var ei=null;function Kp(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var ti=null,Ku=0,jl=0,la=null;function Jp(e,t){if(ti===null){var n=ti=[];Ku=0,jl=ds(),la={status:"pending",value:void 0,then:function(l){n.push(l)}}}return Ku++,t.then(pd,pd),t}function pd(){if(--Ku===0&&(ei=null,ti!==null)){la!==null&&(la.status="fulfilled");var e=ti;ti=null,jl=0,la=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Fp(e,t){var n=[],l={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var a=0;a<n.length;a++)(0,n[a])(t)},function(a){for(l.status="rejected",l.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),l}var gd=V.S;V.S=function(e,t){if(sm=mt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Jp(e,t),ei!==null)for(var n=Sa;n!==null;)hd(n,ei),n=n.next;if(n=e.types,n!==null){for(var l=Sa;l!==null;)hd(l,n),l=l.next;if(jl!==0){l=ei,l===null&&(l=ei=[]);for(var a=0;a<n.length;a++){var i=n[a];l.indexOf(i)===-1&&l.push(i)}}}gd!==null&&gd(e,t)};var Cl=Gt(null);function Ju(){var e=Cl.current;return e!==null?e:_e.pooledCache}function so(e,t){t===null?Ee(Cl,Cl.current):Ee(Cl,t.pool)}function xd(){var e=Ju();return e===null?null:{parent:Xe._currentValue,pool:e}}var aa=Error(r(460)),Fu=Error(r(474)),ro=Error(r(542)),fo={then:function(){}};function yd(e){return e=e.status,e==="fulfilled"||e==="rejected"}function vd(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(rn,rn),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Sd(e),e===void 0&&!("reason"in t)?Error(r(600)):e;default:if(typeof t.status=="string")t.then(rn,rn);else{if(e=_e,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=l}},function(l){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Sd(e),e}throw Dl=t,aa}}function wl(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Dl=n,aa):n}}var Dl=null;function bd(){if(Dl===null)throw Error(r(459));var e=Dl;return Dl=null,e}function Sd(e){if(e===aa||e===ro)throw Error(r(483))}var ia=null,ni=0;function mo(e){var t=ni;return ni+=1,ia===null&&(ia=[]),vd(ia,e,t)}function Qn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function ho(e,t){throw t.$$typeof===ue?Error(r(525)):(e=Object.prototype.toString.call(t),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Nd(e){function t(x,m){if(e){var v=x.deletions;v===null?(x.deletions=[m],x.flags|=16):v.push(m)}}function n(x,m){if(!e)return null;for(;m!==null;)t(x,m),m=m.sibling;return null}function l(x){for(var m=new Map;x!==null;)x.key===null?m.set(x.index,x):m.set(x.key,x),x=x.sibling;return m}function a(x,m){return x=Cn(x,m),x.index=0,x.sibling=null,x}function i(x,m,v){return x.index=v,e?(v=x.alternate,v!==null?(v=v.index,v<m?(x.flags|=2,m):v):(x.flags|=134217730,m)):(x.flags|=1048576,m)}function u(x){return e&&x.alternate===null&&(x.flags|=134217730),x}function c(x,m,v,T){return m===null||m.tag!==6?(m=Gu(v,x.mode,T),m.return=x,m):(m=a(m,v),m.return=x,m)}function d(x,m,v,T){var H=v.type;return H===dt?(x=N(x,m,v.props.children,T,v.key),Qn(x,v),x):m!==null&&(m.elementType===H||typeof H=="object"&&H!==null&&H.$$typeof===be&&wl(H)===m.type)?(m=a(m,v.props),Qn(m,v),m.return=x,m):(m=no(v.type,v.key,v.props,null,x.mode,T),Qn(m,v),m.return=x,m)}function y(x,m,v,T){return m===null||m.tag!==4||m.stateNode.containerInfo!==v.containerInfo||m.stateNode.implementation!==v.implementation?(m=$u(v,x.mode,T),m.return=x,m):(m=a(m,v.children||[]),m.return=x,m)}function N(x,m,v,T,H){return m===null||m.tag!==7?(m=Sl(v,x.mode,T,H),m.return=x,m):(m=a(m,v),m.return=x,m)}function M(x,m,v){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Gu(""+m,x.mode,v),m.return=x,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case St:return v=no(m.type,m.key,m.props,null,x.mode,v),Qn(v,m),v.return=x,v;case pt:return m=$u(m,x.mode,v),m.return=x,m;case be:return m=wl(m),M(x,m,v)}if(Ne(m)||X(m))return m=Sl(m,x.mode,v,null),m.return=x,m;if(typeof m.then=="function")return M(x,mo(m),v);if(m.$$typeof===Ve)return M(x,co(x,m),v);ho(x,m)}return null}function g(x,m,v,T){var H=m!==null?m.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return H!==null?null:c(x,m,""+v,T);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case St:return v.key===H?d(x,m,v,T):null;case pt:return v.key===H?y(x,m,v,T):null;case be:return v=wl(v),g(x,m,v,T)}if(Ne(v)||X(v))return H!==null?null:N(x,m,v,T,null);if(typeof v.then=="function")return g(x,m,mo(v),T);if(v.$$typeof===Ve)return g(x,m,co(x,v),T);ho(x,v)}return null}function S(x,m,v,T,H){if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return x=x.get(v)||null,c(m,x,""+T,H);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case St:return x=x.get(T.key===null?v:T.key)||null,d(m,x,T,H);case pt:return x=x.get(T.key===null?v:T.key)||null,y(m,x,T,H);case be:return T=wl(T),S(x,m,v,T,H)}if(Ne(T)||X(T))return x=x.get(v)||null,N(m,x,T,H,null);if(typeof T.then=="function")return S(x,m,v,mo(T),H);if(T.$$typeof===Ve)return S(x,m,v,co(m,T),H);ho(m,T)}return null}function O(x,m,v,T){for(var H=null,ge=null,Z=m,ee=m=0,Ke=null;Z!==null&&ee<v.length;ee++){Z.index>ee?(Ke=Z,Z=null):Ke=Z.sibling;var Se=g(x,Z,v[ee],T);if(Se===null){Z===null&&(Z=Ke);break}e&&Z&&Se.alternate===null&&t(x,Z),m=i(Se,m,ee),ge===null?H=Se:ge.sibling=Se,ge=Se,Z=Ke}if(ee===v.length)return n(x,Z),ce&&wn(x,ee),H;if(Z===null){for(;ee<v.length;ee++)Z=M(x,v[ee],T),Z!==null&&(m=i(Z,m,ee),ge===null?H=Z:ge.sibling=Z,ge=Z);return ce&&wn(x,ee),H}for(Z=l(Z);ee<v.length;ee++)Ke=S(Z,x,ee,v[ee],T),Ke!==null&&(e&&(Se=Ke.alternate,Se!==null&&Z.delete(Se.key===null?ee:Se.key)),m=i(Ke,m,ee),ge===null?H=Ke:ge.sibling=Ke,ge=Ke);return e&&Z.forEach(function(rl){return t(x,rl)}),ce&&wn(x,ee),H}function q(x,m,v,T){if(v==null)throw Error(r(151));for(var H=null,ge=null,Z=m,ee=m=0,Ke=null,Se=v.next();Z!==null&&!Se.done;ee++,Se=v.next()){Z.index>ee?(Ke=Z,Z=null):Ke=Z.sibling;var rl=g(x,Z,Se.value,T);if(rl===null){Z===null&&(Z=Ke);break}e&&Z&&rl.alternate===null&&t(x,Z),m=i(rl,m,ee),ge===null?H=rl:ge.sibling=rl,ge=rl,Z=Ke}if(Se.done)return n(x,Z),ce&&wn(x,ee),H;if(Z===null){for(;!Se.done;ee++,Se=v.next())Se=M(x,Se.value,T),Se!==null&&(m=i(Se,m,ee),ge===null?H=Se:ge.sibling=Se,ge=Se);return ce&&wn(x,ee),H}for(Z=l(Z);!Se.done;ee++,Se=v.next())Se=S(Z,x,ee,Se.value,T),Se!==null&&(e&&(Ke=Se.alternate,Ke!==null&&Z.delete(Ke.key===null?ee:Ke.key)),m=i(Se,m,ee),ge===null?H=Se:ge.sibling=Se,ge=Se);return e&&Z.forEach(function(Ax){return t(x,Ax)}),ce&&wn(x,ee),H}function oe(x,m,v,T){if(typeof v=="object"&&v!==null&&v.type===dt&&v.key===null&&v.props.ref===void 0&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case St:e:{for(var H=v.key;m!==null;){if(m.key===H){if(H=v.type,H===dt){if(m.tag===7){n(x,m.sibling),T=a(m,v.props.children),Qn(T,v),T.return=x,x=T;break e}}else if(m.elementType===H||typeof H=="object"&&H!==null&&H.$$typeof===be&&wl(H)===m.type){n(x,m.sibling),T=a(m,v.props),Qn(T,v),T.return=x,x=T;break e}n(x,m);break}else t(x,m);m=m.sibling}v.type===dt?(T=Sl(v.props.children,x.mode,T,v.key),Qn(T,v),T.return=x,x=T):(T=no(v.type,v.key,v.props,null,x.mode,T),Qn(T,v),T.return=x,x=T)}return u(x);case pt:e:{for(H=v.key;m!==null;){if(m.key===H)if(m.tag===4&&m.stateNode.containerInfo===v.containerInfo&&m.stateNode.implementation===v.implementation){n(x,m.sibling),T=a(m,v.children||[]),T.return=x,x=T;break e}else{n(x,m);break}else t(x,m);m=m.sibling}T=$u(v,x.mode,T),T.return=x,x=T}return u(x);case be:return v=wl(v),oe(x,m,v,T)}if(Ne(v))return O(x,m,v,T);if(X(v)){if(H=X(v),typeof H!="function")throw Error(r(150));return v=H.call(v),q(x,m,v,T)}if(typeof v.then=="function")return oe(x,m,mo(v),T);if(v.$$typeof===Ve)return oe(x,m,co(x,v),T);ho(x,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,m!==null&&m.tag===6?(n(x,m.sibling),T=a(m,v),T.return=x,x=T):(n(x,m),T=Gu(v,x.mode,T),T.return=x,x=T),u(x)):n(x,m)}return function(x,m,v,T){try{ni=0;var H=oe(x,m,v,T);return ia=null,H}catch(Z){if(Z===aa||Z===ro)throw Z;var ge=Tt(29,Z,null,x.mode);return ge.lanes=T,ge.return=x,ge}finally{}}}var El=Nd(!0),zd=Nd(!1),Xn=!1;function Wu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Pu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Zn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function In(e,t,n){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(Me&2)!==0){var a=l.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),l.pending=t,t=to(e),od(e,null,n),t}return eo(e,l,t,n),to(e)}function li(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,n|=l,t.lanes=n,rr(e,n)}}function ec(e,t){var n=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,n===l)){var a=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var u={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?a=i=u:i=i.next=u,n=n.next}while(n!==null);i===null?a=i=t:i=i.next=t}else a=i=t;n={baseState:l.baseState,firstBaseUpdate:a,lastBaseUpdate:i,shared:l.shared,callbacks:l.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var tc=!1;function ai(){if(tc){var e=la;if(e!==null)throw e}}function ii(e,t,n,l){tc=!1;var a=e.updateQueue;Xn=!1;var i=a.firstBaseUpdate,u=a.lastBaseUpdate,c=a.shared.pending;if(c!==null){a.shared.pending=null;var d=c,y=d.next;d.next=null,u===null?i=y:u.next=y,u=d;var N=e.alternate;N!==null&&(N=N.updateQueue,c=N.lastBaseUpdate,c!==u&&(c===null?N.firstBaseUpdate=y:c.next=y,N.lastBaseUpdate=d))}if(i!==null){var M=a.baseState;u=0,N=y=d=null,c=i;do{var g=c.lane&-536870913,S=g!==c.lane;if(S?(pe&g)===g:(l&g)===g){g!==0&&g===jl&&(tc=!0),N!==null&&(N=N.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var O=e,q=c;g=t;var oe=n;switch(q.tag){case 1:if(O=q.payload,typeof O=="function"){M=O.call(oe,M,g);break e}M=O;break e;case 3:O.flags=O.flags&-65537|128;case 0:if(O=q.payload,g=typeof O=="function"?O.call(oe,M,g):O,g==null)break e;M=W({},M,g);break e;case 2:Xn=!0}}g=c.callback,g!==null&&(e.flags|=64,S&&(e.flags|=8192),S=a.callbacks,S===null?a.callbacks=[g]:S.push(g))}else S={lane:g,tag:c.tag,payload:c.payload,callback:c.callback,next:null},N===null?(y=N=S,d=M):N=N.next=S,u|=g;if(c=c.next,c===null){if(c=a.shared.pending,c===null)break;S=c,c=S.next,S.next=null,a.lastBaseUpdate=S,a.shared.pending=null}}while(!0);N===null&&(d=M),a.baseState=d,a.firstBaseUpdate=y,a.lastBaseUpdate=N,i===null&&(a.shared.lanes=0),tl|=u,e.lanes=u,e.memoizedState=M}}function Td(e,t){if(typeof e!="function")throw Error(r(191,e));e.call(t)}function Md(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Td(n[e],t)}var Kn=Gt(null),po=Gt(0);function jd(e,t){e=Bn,Ee(po,e),Ee(Kn,t),Bn=e|t.baseLanes}function nc(){Ee(po,Bn),Ee(Kn,Kn.current)}function lc(){Bn=po.current,Ye(Kn),Ye(po)}var ot=Gt(null),ht=null;function Jn(e){var t=e.alternate;Ee(ut,ut.current&1),Ee(ot,e),ht===null&&(t===null||Kn.current!==null||t.memoizedState!==null)&&(ht=e)}function ac(e){Ee(ut,ut.current),Ee(ot,e),ht===null&&(ht=e)}function Cd(e){e.tag===22?(Ee(ut,ut.current),Ee(ot,e),ht===null&&(ht=e)):Fn()}function Fn(){Ee(ut,ut.current),Ee(ot,ot.current)}function Ot(e){Ye(ot),ht===e&&(ht=null),Ye(ut)}var ut=Gt(0);function oi(e,t){Ee(ot,ot.current),Ee(ut,t)}function ic(e){Ye(ut),Ye(ot),ht===e&&(ht=null)}function go(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Cs(n)||ws(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var An=0,ie=null,Ae=null,Ze=null,xo=!1,oa=!1,Al=!1,yo=0,ui=0,ua=null,Wp=0;function He(){throw Error(r(321))}function oc(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!_t(e[n],t[n]))return!1;return!0}function uc(e,t,n,l,a,i){return An=i,ie=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,V.H=e===null||e.memoizedState===null?df:ff,Al=!1,i=n(l,a),Al=!1,oa&&(i=Dd(t,n,l,a)),wd(e),i}function wd(e){V.H=Mo;var t=Ae!==null&&Ae.next!==null;if(An=0,Ze=Ae=ie=null,xo=!1,ui=0,ua=null,t)throw Error(r(300));e===null||Ie||(e=e.dependencies,e!==null&&uo(e)&&(Ie=!0))}function Dd(e,t,n,l){ie=e;var a=0;do{if(oa&&(ua=null),ui=0,oa=!1,25<=a)throw Error(r(301));if(a+=1,Ze=Ae=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}V.H=og,i=t(n,l)}while(oa);return i}function Pp(){var e=V.H,t=e.useState()[0];return t=typeof t.then=="function"?ci(t):t,e=e.useState()[0],(Ae!==null?Ae.memoizedState:null)!==e&&(ie.flags|=1024),t}function cc(){var e=yo!==0;return yo=0,e}function sc(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function rc(e){if(xo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}xo=!1}An=0,Ze=Ae=ie=null,oa=!1,ui=yo=0,ua=null}function yt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ze===null?ie.memoizedState=Ze=e:Ze=Ze.next=e,Ze}function $e(){if(Ae===null){var e=ie.alternate;e=e!==null?e.memoizedState:null}else e=Ae.next;var t=Ze===null?ie.memoizedState:Ze.next;if(t!==null)Ze=t,Ae=e;else{if(e===null)throw ie.alternate===null?Error(r(467)):Error(r(310));Ae=e,e={memoizedState:Ae.memoizedState,baseState:Ae.baseState,baseQueue:Ae.baseQueue,queue:Ae.queue,next:null},Ze===null?ie.memoizedState=Ze=e:Ze=Ze.next=e}return Ze}function vo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ci(e){var t=ui;return ui+=1,ua===null&&(ua=[]),e=vd(ua,e,t),t=ie,(Ze===null?t.memoizedState:Ze.next)===null&&(t=t.alternate,V.H=t===null||t.memoizedState===null?df:ff),e}function bo(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ci(e);if(e.$$typeof===C)return;if(e.$$typeof===Ve)return it(e)}throw Error(r(438,String(e)))}function dc(e){var t=null,n=ie.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var l=ie.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=vo(),ie.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),l=0;l<e;l++)n[l]=cn;return t.index++,n}function _n(e,t){return typeof t=="function"?t(e):t}function So(e){var t=$e();return fc(t,Ae,e)}function fc(e,t,n){var l=e.queue;if(l===null)throw Error(r(311));l.lastRenderedReducer=n;var a=e.baseQueue,i=l.pending;if(i!==null){if(a!==null){var u=a.next;a.next=i.next,i.next=u}t.baseQueue=a=i,l.pending=null}if(i=e.baseState,a===null)e.memoizedState=i;else{t=a.next;var c=u=null,d=null,y=t,N=!1;do{var M=y.lane&-536870913;if(M!==y.lane?(pe&M)===M:(An&M)===M){var g=y.revertLane;if(g===0)d!==null&&(d=d.next={lane:0,revertLane:0,gesture:null,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null}),M===jl&&(N=!0);else if((An&g)===g){y=y.next,g===jl&&(N=!0);continue}else M={lane:0,revertLane:y.revertLane,gesture:null,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null},d===null?(c=d=M,u=i):d=d.next=M,ie.lanes|=g,tl|=g;M=y.action,Al&&n(i,M),i=y.hasEagerState?y.eagerState:n(i,M)}else g={lane:M,revertLane:y.revertLane,gesture:y.gesture,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null},d===null?(c=d=g,u=i):d=d.next=g,ie.lanes|=M,tl|=M;y=y.next}while(y!==null&&y!==t);if(d===null?u=i:d.next=c,!_t(i,e.memoizedState)&&(Ie=!0,N&&(n=la,n!==null)))throw n;e.memoizedState=i,e.baseState=u,e.baseQueue=d,l.lastRenderedState=i}return a===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function mc(e){var t=$e(),n=t.queue;if(n===null)throw Error(r(311));n.lastRenderedReducer=e;var l=n.dispatch,a=n.pending,i=t.memoizedState;if(a!==null){n.pending=null;var u=a=a.next;do i=e(i,u.action),u=u.next;while(u!==a);_t(i,t.memoizedState)||(Ie=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,l]}function Ed(e,t,n){var l=ie,a=$e(),i=ce;if(i){if(n===void 0)throw Error(r(407));n=n()}else n=t();var u=!_t((Ae||a).memoizedState,n);if(u&&(a.memoizedState=n,Ie=!0),a=a.queue,gc(Od.bind(null,l,a,e),[e]),e=a.getSnapshot!==t||u||Ze!==null&&(Ze.memoizedState.tag&1)!==0,ca(e?9:8,{destroy:void 0},_d.bind(null,l,a,n,t),null),e){if(l.flags|=2048,_e===null)throw Error(r(349));i||(An&127)!==0||Ad(l,t,n)}return n}function Ad(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ie.updateQueue,t===null?(t=vo(),ie.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function _d(e,t,n,l){t.value=n,t.getSnapshot=l,Rd(t)&&Bd(e)}function Od(e,t,n){return n(function(){Rd(t)&&Bd(e)})}function Rd(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!_t(e,n)}catch{return!0}}function Bd(e){var t=bl(e,2);t!==null&&wt(t,e,2)}function hc(e){var t=yt();if(typeof e=="function"){var n=e;if(e=n(),Al){Hn(!0);try{n()}finally{Hn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_n,lastRenderedState:e},t}function Ud(e,t,n,l){return e.baseState=n,fc(e,Ae,typeof l=="function"?l:_n)}function eg(e,t,n,l,a){if(To(e))throw Error(r(485));if(e=t.action,e!==null){var i={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};V.T!==null?n(!0):i.isTransition=!1,l(i),n=t.pending,n===null?(i.next=t.pending=i,kd(t,i)):(i.next=n.next,t.pending=n.next=i)}}function kd(e,t){var n=t.action,l=t.payload,a=e.state;if(t.isTransition){var i=V.T,u={};u.types=i!==null?i.types:null,V.T=u;try{var c=n(a,l),d=V.S;d!==null&&d(u,c),Hd(e,t,c)}catch(y){pc(e,t,y)}finally{i!==null&&u.types!==null&&(i.types=u.types),V.T=i}}else try{i=n(a,l),Hd(e,t,i)}catch(y){pc(e,t,y)}}function Hd(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(l){Ld(e,t,l)},function(l){return pc(e,t,l)}):Ld(e,t,n)}function Ld(e,t,n){t.status="fulfilled",t.value=n,qd(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,kd(e,n)))}function pc(e,t,n){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=n,qd(t),t=t.next;while(t!==l)}e.action=null}function qd(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Gd(e,t){return t}function $d(e,t){if(ce){var n=_e.formState;if(n!==null){e:{var l=ie;if(ce){if(Oe){t:{for(var a=Oe,i=It;a.nodeType!==8;){if(!i){a=null;break t}if(a=Jt(a.nextSibling),a===null){a=null;break t}}i=a.data,a=i==="F!"||i==="F"?a:null}if(a){Oe=Jt(a.nextSibling),l=a.data==="F!";break e}}Vn(l)}l=!1}l&&(t=n[0])}}return n=yt(),n.memoizedState=n.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gd,lastRenderedState:t},n.queue=l,n=cf.bind(null,ie,l),l.dispatch=n,l=hc(!1),i=Sc.bind(null,ie,!1,l.queue),l=yt(),a={state:t,dispatch:null,action:e,pending:null},l.queue=a,n=eg.bind(null,ie,a,i,n),a.dispatch=n,l.memoizedState=e,[t,n,!1]}function Vd(e){var t=$e();return Yd(t,Ae,e)}function Yd(e,t,n){if(t=fc(e,t,Gd)[0],e=So(_n)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=ci(t)}catch(u){throw u===aa?ro:u}else l=t;t=$e();var a=t.queue,i=a.dispatch;return n!==t.memoizedState&&(ie.flags|=2048,ca(9,{destroy:void 0},tg.bind(null,a,n),null)),[l,i,e]}function tg(e,t){e.action=t}function Qd(e){var t=$e(),n=Ae;if(n!==null)return Yd(t,n,e);$e(),t=t.memoizedState,n=$e();var l=n.queue.dispatch;return n.memoizedState=e,[t,l,!1]}function ca(e,t,n,l){return e={tag:e,create:n,deps:l,inst:t,next:null},t=ie.updateQueue,t===null&&(t=vo(),ie.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(l=n.next,n.next=e,e.next=l,t.lastEffect=e),e}function Xd(){return $e().memoizedState}function No(e,t,n,l){var a=yt();ie.flags|=e,a.memoizedState=ca(1|t,{destroy:void 0},n,l===void 0?null:l)}function zo(e,t,n,l){var a=$e();l=l===void 0?null:l;var i=a.memoizedState.inst;Ae!==null&&l!==null&&oc(l,Ae.memoizedState.deps)?a.memoizedState=ca(t,i,n,l):(ie.flags|=e,a.memoizedState=ca(1|t,i,n,l))}function Zd(e,t){No(8390656,8,e,t)}function gc(e,t){zo(2048,8,e,t)}function ng(e){ie.flags|=4;var t=ie.updateQueue;if(t===null)t=vo(),ie.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Id(e){var t=$e().memoizedState;return ng({ref:t,nextImpl:e}),function(){if((Me&2)!==0)throw Error(r(440));return t.impl.apply(void 0,arguments)}}function Kd(e,t){return zo(4,2,e,t)}function Jd(e,t){return zo(4,4,e,t)}function Fd(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Wd(e,t,n){n=n!=null?n.concat([e]):null,zo(4,4,Fd.bind(null,t,e),n)}function xc(){}function Pd(e,t){var n=$e();t=t===void 0?null:t;var l=n.memoizedState;return t!==null&&oc(t,l[1])?l[0]:(n.memoizedState=[e,t],e)}function ef(e,t){var n=$e();t=t===void 0?null:t;var l=n.memoizedState;if(t!==null&&oc(t,l[1]))return l[0];if(l=e(),Al){Hn(!0);try{e()}finally{Hn(!1)}}return n.memoizedState=[l,t],l}function yc(e,t,n){return n===void 0||(An&1073741824)!==0&&(pe&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=dm(),ie.lanes|=e,tl|=e,n)}function tf(e,t,n,l){return _t(n,t)?n:Kn.current!==null?(e=yc(e,n,l),_t(e,t)||(Ie=!0),e):(An&106)===0||(An&1073741824)!==0&&(pe&261930)===0?(Ie=!0,e.memoizedState=n):(e=dm(),ie.lanes|=e,tl|=e,t)}function nf(e,t,n,l,a){var i=ne.p;ne.p=i!==0&&8>i?i:8;var u=V.T,c={};c.types=u!==null?u.types:null,V.T=c,Sc(e,!1,t,n);try{var d=a(),y=V.S;if(y!==null&&y(c,d),d!==null&&typeof d=="object"&&typeof d.then=="function"){var N=Fp(d,l);si(e,t,N,kt(e))}else si(e,t,l,kt(e))}catch(M){si(e,t,{then:function(){},status:"rejected",reason:M},kt())}finally{ne.p=i,u!==null&&c.types!==null&&(u.types=c.types),V.T=u}}function lg(){}function vc(e,t,n,l){if(e.tag!==5)throw Error(r(476));var a=lf(e).queue;nf(e,a,t,Dt,n===null?lg:function(){return af(e),n(l)})}function lf(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Dt,baseState:Dt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_n,lastRenderedState:Dt},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_n,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function af(e){var t=lf(e);t.next===null&&(t=e.alternate.memoizedState),si(e,t.next.queue,{},kt())}function bc(){return it(Ca)}function of(){return $e().memoizedState}function uf(){return $e().memoizedState}function ag(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=kt();e=Zn(n);var l=In(t,e,n);l!==null&&(wt(l,t,n),li(l,t,n)),t={cache:Iu()},e.payload=t;return}t=t.return}}function ig(e,t,n){var l=kt();n={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},To(e)?sf(t,n):(n=Lu(e,t,n,l),n!==null&&(wt(n,e,l),rf(n,t,l)))}function cf(e,t,n){var l=kt();si(e,t,n,l)}function si(e,t,n,l){var a={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(To(e))sf(t,a);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var u=t.lastRenderedState,c=i(u,n);if(a.hasEagerState=!0,a.eagerState=c,_t(c,u))return eo(e,t,a,0),_e===null&&Pi(),!1}catch{}finally{}if(n=Lu(e,t,a,l),n!==null)return wt(n,e,l),rf(n,t,l),!0}return!1}function Sc(e,t,n,l){if(l={lane:2,revertLane:ds(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},To(e)){if(t)throw Error(r(479))}else t=Lu(e,n,l,2),t!==null&&wt(t,e,2)}function To(e){var t=e.alternate;return e===ie||t!==null&&t===ie}function sf(e,t){oa=xo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function rf(e,t,n){if((n&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,n|=l,t.lanes=n,rr(e,n)}}var Mo={readContext:it,use:bo,useCallback:He,useContext:He,useEffect:He,useImperativeHandle:He,useLayoutEffect:He,useInsertionEffect:He,useMemo:He,useReducer:He,useRef:He,useState:He,useDebugValue:He,useDeferredValue:He,useTransition:He,useSyncExternalStore:He,useId:He,useHostTransitionStatus:He,useFormState:He,useActionState:He,useOptimistic:He,useMemoCache:He,useCacheRefresh:He,useEffectEvent:He},df={readContext:it,use:bo,useCallback:function(e,t){return yt().memoizedState=[e,t===void 0?null:t],e},useContext:it,useEffect:Zd,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,No(4194308,4,Fd.bind(null,t,e),n)},useLayoutEffect:function(e,t){return No(4194308,4,e,t)},useInsertionEffect:function(e,t){No(4,2,e,t)},useMemo:function(e,t){var n=yt();t=t===void 0?null:t;var l=e();if(Al){Hn(!0);try{e()}finally{Hn(!1)}}return n.memoizedState=[l,t],l},useReducer:function(e,t,n){var l=yt();if(n!==void 0){var a=n(t);if(Al){Hn(!0);try{n(t)}finally{Hn(!1)}}}else a=t;return l.memoizedState=l.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},l.queue=e,e=e.dispatch=ig.bind(null,ie,e),[l.memoizedState,e]},useRef:function(e){var t=yt();return e={current:e},t.memoizedState=e},useState:function(e){e=hc(e);var t=e.queue,n=cf.bind(null,ie,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:xc,useDeferredValue:function(e,t){var n=yt();return yc(n,e,t)},useTransition:function(){var e=hc(!1);return e=nf.bind(null,ie,e.queue,!0,!1),yt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var l=ie,a=yt();if(ce){if(n===void 0)throw Error(r(407));n=n()}else{if(n=t(),_e===null)throw Error(r(349));(pe&127)!==0||Ad(l,t,n)}a.memoizedState=n;var i={value:n,getSnapshot:t};return a.queue=i,Zd(Od.bind(null,l,i,e),[e]),l.flags|=2048,ca(9,{destroy:void 0},_d.bind(null,l,i,n,t),null),n},useId:function(){var e=yt(),t=_e.identifierPrefix;if(ce){var n=fn,l=dn;n=(l&~(1<<32-Et(l)-1)).toString(32)+n,t="_"+t+"R_"+n,n=yo++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=Wp++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:bc,useFormState:$d,useActionState:$d,useOptimistic:function(e){var t=yt();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Sc.bind(null,ie,!0,n),n.dispatch=t,[e,t]},useMemoCache:dc,useCacheRefresh:function(){return yt().memoizedState=ag.bind(null,ie)},useEffectEvent:function(e){var t=yt(),n={impl:e};return t.memoizedState=n,function(){if((Me&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}},ff={readContext:it,use:bo,useCallback:Pd,useContext:it,useEffect:gc,useImperativeHandle:Wd,useInsertionEffect:Kd,useLayoutEffect:Jd,useMemo:ef,useReducer:So,useRef:Xd,useState:function(){return So(_n)},useDebugValue:xc,useDeferredValue:function(e,t){var n=$e();return tf(n,Ae.memoizedState,e,t)},useTransition:function(){var e=So(_n)[0],t=$e().memoizedState;return[typeof e=="boolean"?e:ci(e),t]},useSyncExternalStore:Ed,useId:of,useHostTransitionStatus:bc,useFormState:Vd,useActionState:Vd,useOptimistic:function(e,t){var n=$e();return Ud(n,Ae,e,t)},useMemoCache:dc,useCacheRefresh:uf,useEffectEvent:Id},og={readContext:it,use:bo,useCallback:Pd,useContext:it,useEffect:gc,useImperativeHandle:Wd,useInsertionEffect:Kd,useLayoutEffect:Jd,useMemo:ef,useReducer:mc,useRef:Xd,useState:function(){return mc(_n)},useDebugValue:xc,useDeferredValue:function(e,t){var n=$e();return Ae===null?yc(n,e,t):tf(n,Ae.memoizedState,e,t)},useTransition:function(){var e=mc(_n)[0],t=$e().memoizedState;return[typeof e=="boolean"?e:ci(e),t]},useSyncExternalStore:Ed,useId:of,useHostTransitionStatus:bc,useFormState:Qd,useActionState:Qd,useOptimistic:function(e,t){var n=$e();return Ae!==null?Ud(n,Ae,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:dc,useCacheRefresh:uf,useEffectEvent:Id};function Nc(e,t,n,l){t=e.memoizedState,n=n(l,t),n=n==null?t:W({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var zc={enqueueSetState:function(e,t,n){e=e._reactInternals;var l=kt(),a=Zn(l);a.payload=t,n!=null&&(a.callback=n),t=In(e,a,l),t!==null&&(wt(t,e,l),li(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var l=kt(),a=Zn(l);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=In(e,a,l),t!==null&&(wt(t,e,l),li(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=kt(),l=Zn(n);l.tag=2,t!=null&&(l.callback=t),t=In(e,l,n),t!==null&&(wt(t,e,n),li(t,e,n))}};function mf(e,t,n,l,a,i,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,i,u):t.prototype&&t.prototype.isPureReactComponent?!Ka(n,l)||!Ka(a,i):!0}function hf(e,t,n,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,l),t.state!==e&&zc.enqueueReplaceState(t,t.state,null)}function _l(e,t){var n=t;if("ref"in t){n={};for(var l in t)l!=="ref"&&(n[l]=t[l])}if(e=e.defaultProps){n===t&&(n=W({},n));for(var a in e)n[a]===void 0&&(n[a]=e[a])}return n}function pf(e){Wi(e)}function gf(e){console.error(e)}function xf(e){Wi(e)}function jo(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function yf(e,t,n){try{var l=e.onCaughtError;l(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Tc(e,t,n){return n=Zn(n),n.tag=3,n.payload={element:null},n.callback=function(){jo(e,t)},n}function vf(e){return e=Zn(e),e.tag=3,e}function bf(e,t,n,l){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var i=l.value;e.payload=function(){return a(i)},e.callback=function(){yf(t,n,l)}}var u=n.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){yf(t,n,l),typeof a!="function"&&(nl===null?nl=new Set([this]):nl.add(this));var c=l.stack;this.componentDidCatch(l.value,{componentStack:c!==null?c:""})})}function ug(e,t,n,l,a){if(n.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=n.alternate,t!==null&&Tl(t,n,a,!0),n=ot.current,n!==null){switch(n.tag){case 31:case 13:case 19:return ht===null?Zo():n.alternate===null&&Le===0&&(Le=3),n.flags&=-257,n.flags|=65536,n.lanes=a,l===fo?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([l]):t.add(l),cs(e,l,a)),!1;case 22:return n.flags|=65536,l===fo?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([l]):n.add(l)),cs(e,l,a)),!1}throw Error(r(435,n.tag))}return cs(e,l,a),Zo(),!1}if(ce)return t=ot.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,l!==Yu&&(e=Error(r(422),{cause:l}),Wa(Qt(e,n)))):(l!==Yu&&(t=Error(r(423),{cause:l}),Wa(Qt(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,l=Qt(l,n),a=Tc(e.stateNode,l,a),ec(e,a),Le!==4&&(Le=2)),!1;var i=Error(r(520),{cause:l});if(i=Qt(i,n),xi===null?xi=[i]:xi.push(i),Le!==4&&(Le=2),t===null)return!0;l=Qt(l,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Tc(n.stateNode,l,e),ec(n,e),!1;case 1:if(t=n.type,i=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(nl===null||!nl.has(i))))return n.flags|=65536,a&=-a,n.lanes|=a,a=vf(a),bf(a,e,n,l),ec(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Mc=Error(r(461)),Ie=!1;function Je(e,t,n,l){t.child=e===null?zd(t,null,n,l):El(t,e.child,n,l)}function Sf(e,t,n,l,a){n=n.render;var i=t.ref;if("ref"in l){var u={};for(var c in l)c!=="ref"&&(u[c]=l[c])}else u=l;return Ml(t),l=uc(e,t,n,u,i,a),c=cc(),e!==null&&!Ie?(sc(e,t,a),On(e,t,a)):(ce&&c&&ao(t),t.flags|=1,Je(e,t,l,a),t.child)}function Nf(e,t,n,l,a){if(e===null){var i=n.type;return typeof i=="function"&&!qu(i)&&i.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=i,zf(e,t,i,l,a)):(e=no(n.type,null,l,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!Oc(e,a)){var u=i.memoizedProps;if(n=n.compare,n=n!==null?n:Ka,n(u,l)&&e.ref===t.ref)return On(e,t,a)}return t.flags|=1,e=Cn(i,l),e.ref=t.ref,e.return=t,t.child=e}function zf(e,t,n,l,a){if(e!==null){var i=e.memoizedProps;if(Ka(i,l)&&e.ref===t.ref)if(Ie=!1,t.pendingProps=l=i,Oc(e,a))(e.flags&131072)!==0&&(Ie=!0);else return t.lanes=e.lanes,On(e,t,a)}return jc(e,t,n,l,a)}function Tf(e,t,n,l){var a=l.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|n:n,e!==null){for(l=t.child=e.child,a=0;l!==null;)a=a|l.lanes|l.childLanes,l=l.sibling;l=a&~i}else l=0,t.child=null;return Mf(e,t,i,n,l)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&so(t,i!==null?i.cachePool:null),i!==null?jd(t,i):nc(),Cd(t);else return l=t.lanes=536870912,Mf(e,t,i!==null?i.baseLanes|n:n,n,l)}else i!==null?(so(t,i.cachePool),jd(t,i),Fn(),t.memoizedState=null):(e!==null&&so(t,null),nc(),Fn());return Je(e,t,a,n),t.child}function ri(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Mf(e,t,n,l,a){var i=Ju();return i=i===null?null:{parent:Xe._currentValue,pool:i},t.memoizedState={baseLanes:n,cachePool:i},e!==null&&so(t,null),nc(),Cd(t),e!==null&&Tl(e,t,l,!0),t.childLanes=a,null}function Co(e,t){return t=wo({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function jf(e,t,n){return El(t,e.child,null,n),e=Co(t,t.pendingProps),e.flags|=2,Ot(t),t.memoizedState=null,e}function cg(e,t,n){var l=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ce){if(l.mode==="hidden")return e=Co(t,l),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ri(null,e);if(ac(t),(e=Oe)?(e=Wm(e,It),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Gn!==null?{id:dn,overflow:fn}:null,retryLane:536870912,hydrationErrors:null},n=cd(e),n.return=t,t.child=n,et=t,Oe=null)):e=null,e===null)throw Vn(t);return t.lanes=536870912,null}return Co(t,l)}var i=e.memoizedState;if(i!==null){var u=i.dehydrated;if(ac(t),a)if(t.flags&256)t.flags&=-257,t=jf(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(r(558));else if(Ie||Tl(e,t,n,!1),a=(n&e.childLanes)!==0,Ie||a){if(Kn.current===null){if(l=_e,l!==null&&(u=dr(l,n),u!==0&&u!==i.retryLane))throw i.retryLane=u,bl(e,u),wt(l,e,u),Mc;Zo()}t=jf(e,t,n)}else e=i.treeContext,Oe=Jt(u.nextSibling),et=t,ce=!0,$n=null,It=!1,e!==null&&dd(t,e),t=Co(t,l),t.flags|=134221824;return t}return e=Cn(e.child,{mode:l.mode,children:l.children}),e.ref=t.ref,t.child=e,e.return=t,e}function sa(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(r(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function jc(e,t,n,l,a){return Ml(t),n=uc(e,t,n,l,void 0,a),l=cc(),e!==null&&!Ie?(sc(e,t,a),On(e,t,a)):(ce&&l&&ao(t),t.flags|=1,Je(e,t,n,a),t.child)}function Cf(e,t,n,l,a,i){return Ml(t),t.updateQueue=null,n=Dd(t,l,n,a),wd(e),l=cc(),e!==null&&!Ie?(sc(e,t,i),On(e,t,i)):(ce&&l&&ao(t),t.flags|=1,Je(e,t,n,i),t.child)}function wf(e,t,n,l,a){if(Ml(t),t.stateNode===null){var i=Pl,u=n.contextType;typeof u=="object"&&u!==null&&(i=it(u)),i=new n(l,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=zc,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=l,i.state=t.memoizedState,i.refs={},Wu(t),u=n.contextType,i.context=typeof u=="object"&&u!==null?it(u):Pl,i.state=t.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(Nc(t,n,u,l),i.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&zc.enqueueReplaceState(i,i.state,null),ii(t,l,i,a),ai(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){i=t.stateNode;var c=t.memoizedProps,d=_l(n,c);i.props=d;var y=i.context,N=n.contextType;u=Pl,typeof N=="object"&&N!==null&&(u=it(N));var M=n.getDerivedStateFromProps;N=typeof M=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=t.pendingProps!==c,N||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||y!==u)&&hf(t,i,l,u),Xn=!1;var g=t.memoizedState;i.state=g,ii(t,l,i,a),ai(),y=t.memoizedState,c||g!==y||Xn?(typeof M=="function"&&(Nc(t,n,M,l),y=t.memoizedState),(d=Xn||mf(t,n,d,l,g,y,u))?(N||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=y),i.props=l,i.state=y,i.context=u,l=d):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{i=t.stateNode,Pu(e,t),u=t.memoizedProps,N=_l(n,u),i.props=N,M=t.pendingProps,g=i.context,y=n.contextType,d=Pl,typeof y=="object"&&y!==null&&(d=it(y)),c=n.getDerivedStateFromProps,(y=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==M||g!==d)&&hf(t,i,l,d),Xn=!1,g=t.memoizedState,i.state=g,ii(t,l,i,a),ai();var S=t.memoizedState;u!==M||g!==S||Xn||e!==null&&e.dependencies!==null&&uo(e.dependencies)?(typeof c=="function"&&(Nc(t,n,c,l),S=t.memoizedState),(N=Xn||mf(t,n,N,l,g,S,d)||e!==null&&e.dependencies!==null&&uo(e.dependencies))?(y||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(l,S,d),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(l,S,d)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=S),i.props=l,i.state=S,i.context=d,l=N):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),l=!1)}return i=l,sa(e,t),l=(t.flags&128)!==0,i||l?(i=t.stateNode,n=l&&typeof n.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&l?(t.child=El(t,e.child,null,a),t.child=El(t,null,n,a)):Je(e,t,n,a),t.memoizedState=i.state,e=t.child):e=On(e,t,a),e}function Df(e,t,n,l){return Nl(),t.flags|=256,Je(e,t,n,l),t.child}var Cc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function wc(e){return{baseLanes:e,cachePool:xd()}}function Dc(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Ut),e}function Ef(e,t,n){var l=t.pendingProps,a=!1,i=(t.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(ut.current&2)!==0),u&&(a=!0,t.flags&=-129),u=(t.flags&32)!==0,t.flags&=-33,e===null){if(ce){if(a?Jn(t):Fn(),(e=Oe)?(e=Wm(e,It),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Gn!==null?{id:dn,overflow:fn}:null,retryLane:536870912,hydrationErrors:null},n=cd(e),n.return=t,t.child=n,et=t,Oe=null)):e=null,e===null)throw Vn(t);return ws(e)?t.lanes=32:t.lanes=536870912,null}return i=l.children,l=l.fallback,a?(Fn(),a=t.mode,i=wo({mode:"hidden",children:i},a),l=Sl(l,a,n,null),i.return=t,l.return=t,i.sibling=l,t.child=i,l=t.child,l.memoizedState=wc(n),l.childLanes=Dc(e,u,n),t.memoizedState=Cc,ri(null,l)):(Jn(t),Ec(t,i))}var c=e.memoizedState;if(c!==null){var d=c.dehydrated;if(d!==null)return sg(e,t,i,u,l,d,c,n)}return a?(Fn(),a=l.fallback,i=t.mode,c=e.child,d=c.sibling,l=Cn(c,{mode:"hidden",children:l.children}),l.subtreeFlags=c.subtreeFlags&1206910976,d!==null?a=Cn(d,a):(a=Sl(a,i,n,null),a.flags|=2),a.return=t,l.return=t,l.sibling=a,t.child=l,ri(null,l),l=t.child,a=e.child.memoizedState,a===null?a=wc(n):(i=a.cachePool,i!==null?(c=Xe._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=xd(),a={baseLanes:a.baseLanes|n,cachePool:i}),l.memoizedState=a,l.childLanes=Dc(e,u,n),t.memoizedState=Cc,ri(e.child,l)):(Jn(t),n=e.child,e=n.sibling,n=Cn(n,{mode:"visible",children:l.children}),n.return=t,n.sibling=null,e!==null&&(u=t.deletions,u===null?(t.deletions=[e],t.flags|=16):u.push(e)),t.child=n,t.memoizedState=null,n)}function Ec(e,t){return t=wo({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function wo(e,t){return e=Tt(22,e,null,t),e.lanes=0,e}function Do(e,t,n){return El(t,e.child,null,n),e=Ec(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function sg(e,t,n,l,a,i,u,c){if(n)return t.flags&256?(Jn(t),t.flags&=-257,Do(e,t,c)):t.memoizedState!==null?(Fn(),t.child=e.child,t.flags|=128,null):(Fn(),i=a.fallback,u=t.mode,a=wo({mode:"visible",children:a.children},u),i=Sl(i,u,c,null),i.flags|=2,a.return=t,i.return=t,a.sibling=i,t.child=a,El(t,e.child,null,c),a=t.child,a.memoizedState=wc(c),a.childLanes=Dc(e,l,c),t.memoizedState=Cc,ri(null,a));if(Jn(t),ws(i)){if(l=i.nextSibling&&i.nextSibling.dataset,l)var d=l.dgst;return l=d,l!==""&&(a=Error(r(419)),a.stack="",a.digest=l,Wa({value:a,source:null,stack:null})),Do(e,t,c)}if(Ie||Tl(e,t,c,!1),l=(c&e.childLanes)!==0,Ie||l){if(Kn.current!==null)return Do(e,t,c);if(l=_e,l!==null&&(a=dr(l,c),a!==0&&a!==u.retryLane))throw u.retryLane=a,bl(e,a),wt(l,e,a),Mc;return Cs(i)||Zo(),Do(e,t,c)}return Cs(i)?(t.flags|=192,t.child=e.child,null):(e=u.treeContext,Oe=Jt(i.nextSibling),et=t,ce=!0,$n=null,It=!1,e!==null&&dd(t,e),t=Ec(t,a.children),t.flags|=134221824,t)}function Af(e,t,n){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),oo(e.return,t,n)}function _f(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&go(n)===null&&(t=e),e=e.sibling}return t}function Eo(e,t,n,l,a,i){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:n,tailMode:a,treeForkCount:i}:(u.isBackwards=t,u.rendering=null,u.renderingStartTime=0,u.last=l,u.tail=n,u.tailMode=a,u.treeForkCount=i)}function Ac(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function _c(e,t,n){var l=t.pendingProps,a=l.revealOrder,i=l.tail;l=l.children;var u=ut.current;if(t.flags&128)return oi(t,u),null;var c=(u&2)!==0;if(c?(u=u&1|2,t.flags|=128):u&=1,oi(t,u),a==="backwards"&&e!==null?(Ac(e),Je(e,t,l,n),Ac(e)):Je(e,t,l,n),l=ce?Fa:0,!c&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Af(e,n,t);else if(e.tag===19)Af(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":n=_f(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null,Ac(t)),Eo(t,!0,a,null,i,l);break;case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&go(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}Eo(t,!0,n,null,i,l);break;case"together":Eo(t,!1,null,null,void 0,l);break;case"independent":t.memoizedState=null;break;default:n=_f(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),Eo(t,!1,a,n,i,l)}return t.child}function Of(e,t,n){var l=t.pendingProps;return Yn(t,t.type,l.value),Je(e,t,l.children,n),t.child}function On(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),tl|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Tl(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(r(153));if(t.child!==null){for(e=t.child,n=Cn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Cn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Oc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&uo(e)))}function rg(e,t,n){switch(t.tag){case 3:ml(t,t.stateNode.containerInfo),Yn(t,Xe,e.memoizedState.cache),Nl();break;case 27:case 5:Fe(t);break;case 4:ml(t,t.stateNode.containerInfo);break;case 10:Yn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ac(t),null;break;case 13:var l=t.memoizedState;if(l!==null){if(l.dehydrated!==null)return Jn(t),t.flags|=128,null;l=Tl(e,t,n,!1);var a=t.child.childLanes;return l||(n&a)!==0?Ef(e,t,n):(Jn(t),e=On(e,t,n),e!==null?e.sibling:null)}Jn(t);break;case 19:if(t.flags&128)return _c(e,t,n);if(a=(e.flags&128)!==0,l=(n&t.childLanes)!==0,l||(Tl(e,t,n,!1),l=(n&t.childLanes)!==0),a){if(l)return _c(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),oi(t,ut.current),l)break;return null;case 22:return t.lanes=0,Tf(e,t,n,t.pendingProps);case 24:Yn(t,Xe,e.memoizedState.cache)}return On(e,t,n)}function Rf(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ie=!0;else{if(!Oc(e,n)&&(t.flags&128)===0)return Ie=!1,rg(e,t,n);Ie=(e.flags&131072)!==0}else Ie=!1,ce&&(t.flags&1048576)!==0&&rd(t,Fa,t.index);switch(t.lanes=0,t.tag){case 16:e:{var l=t.pendingProps;if(e=wl(t.elementType),t.type=e,typeof e=="function")qu(e)?(l=_l(e,l),t.tag=1,t=wf(null,t,e,l,n)):(t.tag=0,t=jc(null,t,e,l,n));else{if(e!=null){var a=e.$$typeof;if(a===R){t.tag=11,t=Sf(null,t,e,l,n);break e}else if(a===ve){t.tag=14,t=Nf(null,t,e,l,n);break e}else if(a===Ve){t.tag=10,t.type=e,t=Of(null,t,n);break e}}throw t=he(e)||e,Error(r(306,t,""))}}return t;case 0:return jc(e,t,t.type,t.pendingProps,n);case 1:return l=t.type,a=_l(l,t.pendingProps),wf(e,t,l,a,n);case 3:e:{if(ml(t,t.stateNode.containerInfo),e===null)throw Error(r(387));l=t.pendingProps;var i=t.memoizedState;a=i.element,Pu(e,t),ii(t,l,null,n);var u=t.memoizedState;if(l=u.cache,Yn(t,Xe,l),l!==i.cache&&Zu(t,[Xe],n,!0),ai(),l=u.element,i.isDehydrated)if(i={element:l,isDehydrated:!1,cache:u.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=Df(e,t,l,n);break e}else if(l!==a){a=Qt(Error(r(424)),t),Wa(a),t=Df(e,t,l,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Oe=Jt(e.firstChild),et=t,ce=!0,$n=null,It=!0,n=zd(t,null,l,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(Nl(),l===a){t=On(e,t,n);break e}Je(e,t,l,n)}t=t.child}return t;case 26:return sa(e,t),e===null?(n=i0(t.type,null,t.pendingProps,null))?t.memoizedState=n:ce||(t.stateNode=Hm(t.type,t.pendingProps,Wt.current,t)):t.memoizedState=i0(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Fe(t),e===null&&ce&&(l=t.stateNode=t0(t.type,t.pendingProps,Wt.current),et=t,It=!0,a=Oe,il(t.type)?(Ds=a,Oe=Jt(l.firstChild)):Oe=a),Je(e,t,t.pendingProps.children,n),sa(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ce&&((a=l=Oe)&&(l=ax(l,t.type,t.pendingProps,It),l!==null?(t.stateNode=l,et=t,Oe=Jt(l.firstChild),It=!1,a=!0):a=!1),a||Vn(t)),Fe(t),a=t.type,i=t.pendingProps,u=e!==null?e.memoizedProps:null,l=i.children,bs(a,i)?l=null:u!==null&&bs(a,u)&&(t.flags|=32),t.memoizedState!==null&&(a=uc(e,t,Pp,null,null,n),Ca._currentValue=a),sa(e,t),Je(e,t,l,n),t.child;case 6:return e===null&&ce&&((e=n=Oe)&&(n=ix(n,t.pendingProps,It),n!==null?(t.stateNode=n,et=t,Oe=null,e=!0):e=!1),e||Vn(t)),null;case 13:return Ef(e,t,n);case 4:return ml(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=El(t,null,l,n):Je(e,t,l,n),t.child;case 11:return Sf(e,t,t.type,t.pendingProps,n);case 7:return l=t.pendingProps,sa(e,t),Je(e,t,l,n),t.child;case 8:return Je(e,t,t.pendingProps.children,n),t.child;case 12:return Je(e,t,t.pendingProps.children,n),t.child;case 10:return Of(e,t,n);case 9:return a=t.type._context,l=t.pendingProps.children,Ml(t),a=it(a),l=l(a),t.flags|=1,Je(e,t,l,n),t.child;case 14:return Nf(e,t,t.type,t.pendingProps,n);case 15:return zf(e,t,t.type,t.pendingProps,n);case 19:return _c(e,t,n);case 31:return cg(e,t,n);case 22:return Tf(e,t,n,t.pendingProps);case 24:return Ml(t),l=it(Xe),e===null?(a=Ju(),a===null&&(a=_e,i=Iu(),a.pooledCache=i,i.refCount++,i!==null&&(a.pooledCacheLanes|=n),a=i),t.memoizedState={parent:l,cache:a},Wu(t),Yn(t,Xe,a)):((e.lanes&n)!==0&&(Pu(e,t),ii(t,null,null,n),ai()),a=e.memoizedState,i=t.memoizedState,a.parent!==l?(a={parent:l,cache:l},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Yn(t,Xe,l)):(l=i.cache,Yn(t,Xe,l),l!==a.cache&&Zu(t,[Xe],n,!0))),Je(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=t.pendingProps,l.name!=null&&l.name!=="auto"?t.flags|=e===null?18882560:18874368:ce&&ao(t),e!==null&&e.memoizedProps.name!==l.name?t.flags|=4194816:sa(e,t),Je(e,t,l.children,n),t.child;case 29:throw t.pendingProps}throw Error(r(156,t.tag))}function Rn(e){e.flags|=4}function Rc(e,t,n,l,a){var i;if((i=(e.mode&32)!==0)&&(i=n===null?s0(t,l):s0(t,l)&&(l.src!==n.src||l.srcSet!==n.srcSet)),i){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(pm())e.flags|=8192;else throw Dl=fo,Fu}else e.flags&=-16777217}function Bf(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!r0(t))if(pm())e.flags|=8192;else throw Dl=fo,Fu}function Ao(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?cr():536870912,e.lanes|=t,ha|=t)}function di(e,t){if(!ce)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,l=null;n!==null;)n.alternate!==null&&(l=n),n=n.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Re(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,l=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,l|=a.subtreeFlags&1206910976,l|=a.flags&1206910976,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,l|=a.subtreeFlags,l|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=l,e.childLanes=n,t}function dg(e,t,n){var l=t.pendingProps;switch(Vu(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Re(t),null;case 1:return Re(t),null;case 3:return n=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),En(Xe),Nt(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(na(t)?Rn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Qu())),Re(t),null;case 26:var a=t.type,i=t.memoizedState;return e===null?(Rn(t),i!==null?(Re(t),Bf(t,i)):(Re(t),Rc(t,a,null,l,n))):i?i!==e.memoizedState?(Rn(t),Re(t),Bf(t,i)):(Re(t),t.flags&=-16777217):(e=e.memoizedProps,e!==l&&Rn(t),Re(t),Rc(t,a,e,l,n)),null;case 27:if(Pt(t),n=Wt.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&Rn(t);else{if(!l){if(t.stateNode===null)throw Error(r(166));return Re(t),t.subtreeFlags&=-33554433,null}e=ze.current,na(t)?fd(t):(e=t0(a,l,n),t.stateNode=e,Rn(t))}return Re(t),t.subtreeFlags&=-33554433,null;case 5:if(Pt(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&Rn(t);else{if(!l){if(t.stateNode===null)throw Error(r(166));return Re(t),t.subtreeFlags&=-33554433,null}if(i=ze.current,na(t))fd(t);else{var u=Ni(Wt.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof l.is=="string"?u.createElement("select",{is:l.is}):u.createElement("select"),l.multiple?i.multiple=!0:l.size&&(i.size=l.size);break;default:i=typeof l.is=="string"?u.createElement(a,{is:l.is}):u.createElement(a)}}i[at]=t,i[zt]=l;e:for(u=t.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}t.stateNode=i;e:switch(st(i,a,l),a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&Rn(t)}}return Re(t),t.subtreeFlags&=-33554433,Rc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&Rn(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(r(166));if(e=Wt.current,na(t)){if(e=t.stateNode,n=t.memoizedProps,l=null,a=et,a!==null)switch(a.tag){case 27:case 5:l=a.memoizedProps}e[at]=t,e=!!(e.nodeValue===n||l!==null&&l.suppressHydrationWarning===!0||Rm(e.nodeValue,n)),e||Vn(t,!0)}else e=Ni(e).createTextNode(l),e[at]=t,t.stateNode=e}return Re(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(l=na(t),n!==null){if(e===null){if(!l)throw Error(r(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[at]=t}else Nl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Re(t),e=!1}else n=Qu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Ot(t),t):(Ot(t),null);if((t.flags&128)!==0)throw Error(r(558))}return Re(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=na(t),l!==null&&l.dehydrated!==null){if(e===null){if(!a)throw Error(r(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(r(317));a[at]=t}else Nl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Re(t),a=!1}else a=Qu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Ot(t),t):(Ot(t),null)}return Ot(t),(t.flags&128)!==0?(t.lanes=n,t):(n=l!==null,e=e!==null&&e.memoizedState!==null,n&&(l=t.child,a=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(a=l.alternate.memoizedState.cachePool.pool),i=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(i=l.memoizedState.cachePool.pool),i!==a&&(l.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Ao(t,t.updateQueue),Re(t),null);case 4:return Nt(),e===null&&ps(t.stateNode.containerInfo),t.flags|=67108864,Re(t),null;case 10:return En(t.type),Re(t),null;case 19:if(ic(t),l=t.memoizedState,l===null)return Re(t),null;if(a=(t.flags&128)!==0,i=l.rendering,i===null)if(a)di(l,!1);else{if(Le!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=go(e),i!==null){for(t.flags|=128,di(l,!1),e=i.updateQueue,t.updateQueue=e,Ao(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)ud(n,e),n=n.sibling;return oi(t,ut.current&1|2),ce&&wn(t,l.treeForkCount),t.child}e=e.sibling}l.tail!==null&&mt()>Vo&&(t.flags|=128,a=!0,di(l,!1),t.lanes=4194304)}else{if(!a)if(e=go(i),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Ao(t,e),di(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!i.alternate&&!ce)return Re(t),null}else 2*mt()-l.renderingStartTime>Vo&&n!==536870912&&(t.flags|=128,a=!0,di(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(e=l.last,e!==null?e.sibling=i:t.child=i,l.last=i)}if(l.tail!==null){e=l.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=mt(),e.sibling=null,i=ut.current,i=a?i&1|2:i&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!n||ce?oi(t,i):(n=i,Ee(ot,t),Ee(ut,n),ht===null&&(ht=t)),ce&&wn(t,l.treeForkCount),e}return Re(t),null;case 22:case 23:return Ot(t),lc(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(n&536870912)!==0&&(t.flags&128)===0&&(Re(t),t.subtreeFlags&6&&(t.flags|=8192)):Re(t),n=t.updateQueue,n!==null&&Ao(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==n&&(t.flags|=2048),e!==null&&Ye(Cl),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),En(Xe),Re(t),null;case 25:return null;case 30:return t.flags|=33554432,Re(t),null}throw Error(r(156,t.tag))}function fg(e,t){switch(Vu(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return En(Xe),Nt(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Pt(t),null;case 31:if(t.memoizedState!==null){if(Ot(t),t.alternate===null)throw Error(r(340));Nl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Ot(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(r(340));Nl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ic(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Nt(),null;case 10:return En(t.type),null;case 22:case 23:return Ot(t),lc(),e!==null&&Ye(Cl),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return En(Xe),null;case 25:return null;default:return null}}function Uf(e,t){switch(Vu(t),t.tag){case 3:En(Xe),Nt();break;case 26:case 27:case 5:Pt(t);break;case 4:Nt();break;case 31:t.memoizedState!==null&&Ot(t);break;case 13:Ot(t);break;case 19:ic(t);break;case 10:En(t.type);break;case 22:case 23:Ot(t),lc(),e!==null&&Ye(Cl);break;case 24:En(Xe)}}function fi(e,t){try{var n=t.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var a=l.next;n=a;do{if((n.tag&e)===e){l=void 0;var i=n.create,u=n.inst;l=i(),u.destroy=l}n=n.next}while(n!==a)}}catch(c){we(t,t.return,c)}}function Wn(e,t,n){try{var l=t.updateQueue,a=l!==null?l.lastEffect:null;if(a!==null){var i=a.next;l=i;do{if((l.tag&e)===e){var u=l.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,a=t;var d=n,y=c;try{y()}catch(N){we(a,d,N)}}}l=l.next}while(l!==i)}}catch(N){we(t,t.return,N)}}function kf(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Md(t,n)}catch(l){we(e,e.return,l)}}}function Hf(e,t,n){n.props=_l(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(l){we(e,t,l)}}function mn(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var a=e.stateNode,i=Mn(e.memoizedProps,a);(a.ref===null||a.ref.name!==i)&&(a.ref=Qm(i)),l=a.ref;break;case 7:if(e.stateNode===null){var u=new Ht(e);p(e.child,!1,nx,u,void 0,void 0),e.stateNode=u}l=e.stateNode;break;default:l=e.stateNode}typeof n=="function"?e.refCleanup=n(l):n.current=l}}catch(c){we(e,t,c)}}function ct(e,t){var n=e.ref,l=e.refCleanup;if(n!==null)if(typeof l=="function")try{l()}catch(a){we(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){we(e,t,a)}else n.current=null}function _o(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)Fm(e.stateNode,t[n])}function Lf(e){for(var t=e.return;t!==null&&(Uc(t)&&Fm(e.stateNode,t.stateNode),!Bc(t));)t=t.return}function mi(e){for(var t=e.return;t!==null&&(Uc(t)&&lx(e.stateNode,t.stateNode),!Bc(t));)t=t.return}function Bc(e){return e.tag===5||e.tag===3||e.tag===27}function Uc(e){return e&&e.tag===7&&e.stateNode!==null}function kc(e){var t=e.type,n=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&l.focus();break e;case"img":n.src?l.src=n.src:n.srcSet&&(l.srcset=n.srcSet)}}catch(a){we(e,e.return,a)}}function Hc(e,t,n){try{var l=e.stateNode;Hg(l,e.type,n,t),l[zt]=t}catch(a){we(e,e.return,a)}}function qf(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&il(e.type)||e.tag===4}function Lc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||qf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&il(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function qc(e,t,n,l){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(a),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=rn)),_o(e,l),Te=!0;else if(a!==4&&(a===27&&(_o(e,l),l=null,il(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(qc(e,t,n,l),e=e.sibling;e!==null;)qc(e,t,n,l),e=e.sibling}function Oo(e,t,n,l){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?n.insertBefore(a,t):n.appendChild(a),_o(e,l),Te=!0;else if(a!==4&&(a===27&&(_o(e,l),l=null,il(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Oo(e,t,n,l),e=e.sibling;e!==null;)Oo(e,t,n,l),e=e.sibling}function Gf(e){var t=e.stateNode,n=e.memoizedProps;try{for(var l=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);st(t,l,n),t[at]=e,t[zt]=n}catch(i){we(e,e.return,i)}}var Ro=!1,Rt=null;function $f(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Ro=!0)}var hn=null;function Vf(){var e=hn;return hn=null,e}var Mt=0;function ra(e,t,n,l,a){return Mt=0,Yf(e.child,t,n,l,a)}function Yf(e,t,n,l,a){for(var i=!1;e!==null;){if(e.tag===5){var u=e.stateNode;if(l!==null){var c=zs(u);l.push(c),c.view&&(i=!0)}else i||zs(u).view&&(i=!0);Ro=!0,Vm(u,Mt===0?t:t+"_"+Mt,n),Mt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||Yf(e.child,t,n,l,a)&&(i=!0));e=e.sibling}return i}function pn(e,t){for(;e!==null;)e.tag===5?Ym(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||pn(e.child,t)),e=e.sibling}function Bo(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Bo(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(r(544));var n=t.name;t=jn(t.default,t.share),t!=="none"&&(ra(e,n,t,null,!1)||pn(e.child,!1))}e=e.sibling}}function Gc(e,t){if(e.tag===30){var n=e.stateNode,l=e.memoizedProps,a=Mn(l,n),i=jn(l.default,n.paired?l.share:l.enter);i!=="none"?ra(e,a,i,null,!1)?(Bo(e),n.paired||t||ya(e,l.onEnter)):pn(e.child,!1):Bo(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Gc(e,t),e=e.sibling;else Bo(e)}function $c(e){if(Rt!==null&&Rt.size!==0){var t=Rt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,l=n.name;if(l!=null&&l!=="auto"){var a=t.get(l);if(a!==void 0){var i=jn(n.default,n.share);if(i!=="none"&&(ra(e,l,i,null,!1)?(i=e.stateNode,a.paired=i,i.paired=a,ya(e,n.onShare)):pn(e.child,!1)),t.delete(l),t.size===0)break}}}$c(e)}e=e.sibling}}}function Vc(e){if(e.tag===30){var t=e.memoizedProps,n=Mn(t,e.stateNode),l=Rt!==null?Rt.get(n):void 0,a=jn(t.default,l!==void 0?t.share:t.exit);a!=="none"&&(ra(e,n,a,null,!1)?l!==void 0?(a=e.stateNode,l.paired=a,a.paired=l,Rt.delete(n),ya(e,t.onShare)):ya(e,t.onExit):pn(e.child,!1)),Rt!==null&&$c(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Vc(e),e=e.sibling;else Rt!==null&&$c(e)}function Qf(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Mn(t,e.stateNode);t=jn(t.default,t.update),e.flags&=-5,t!=="none"&&ra(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Qf(e);e=e.sibling}}function Yc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,pn(e.child,!1))}Yc(e)}e=e.sibling}}function Uo(e){if(e.tag===30)e.stateNode.paired=null,pn(e.child,!1),Yc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Uo(e),e=e.sibling;else Yc(e)}function Xf(e){for(e=e.child;e!==null;)e.tag===30?pn(e.child,!1):(e.subtreeFlags&33554432)!==0&&Xf(e),e=e.sibling}function Qc(e,t,n,l,a,i,u){for(var c=!1;t!==null;){if(t.tag===5){var d=t.stateNode;if(i!==null&&Mt<i.length){var y=i[Mt],N=zs(d);(y.view||N.view)&&(c=!0);var M;if(M=(e.flags&4)===0)if(N.clip)M=!0;else{M=y.rect;var g=N.rect;M=M.y!==g.y||M.x!==g.x||M.height!==g.height||M.width!==g.width}M&&(e.flags|=4),N.abs?N=!y.abs:(y=y.rect,N=N.rect,N=y.height!==N.height||y.width!==N.width),N&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Vm(d,Mt===0?n:n+"_"+Mt,a),c&&(e.flags&4)!==0||(hn===null&&(hn=[]),hn.push(d,Mt===0?l:l+"_"+Mt,t.memoizedProps)),Mt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u?e.flags|=t.flags&32:Qc(e,t.child,n,l,a,i,u)&&(c=!0));t=t.sibling}return c}function Zf(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,l=e.stateNode,a=Mn(n,l),i=jn(n.default,n.update),u;u=e.memoizedState,e.memoizedState=null,l=e;var c=e.child;Mt=0,a=Qc(l,c,a,a,i,u,!1),(e.flags&4)!==0&&a&&ya(e,n.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Zf(e);e=e.sibling}}var tt=!1,je=!1,gn=!1,Xc=!1,If=typeof WeakSet=="function"?WeakSet:Set,nt=null,xn=!1,hi=!1,ko=!1,Zc=!1;function mg(e,t,n){if(e=e.containerInfo,ys=wa,e=Fr(e),Ou(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var a=l.getSelection&&l.getSelection();if(a&&a.rangeCount!==0){l=a.anchorNode;var i=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{l.nodeType,u.nodeType}catch{l=null;break e}var c=0,d=-1,y=-1,N=0,M=0,g=e,S=null;t:for(;;){for(var O;g!==l||i!==0&&g.nodeType!==3||(d=c+i),g!==u||a!==0&&g.nodeType!==3||(y=c+a),g.nodeType===3&&(c+=g.nodeValue.length),(O=g.firstChild)!==null;)S=g,g=O;for(;;){if(g===e)break t;if(S===l&&++N===i&&(d=c),S===u&&++M===a&&(y=c),(O=g.nextSibling)!==null)break;g=S,S=g.parentNode}g=O}l=d===-1||y===-1?null:{start:d,end:y}}else l=null}l=l||{start:0,end:0}}else l=null;for(vs={focusedElem:e,selectionRange:l},wa=!1,n=(n&335544064)===n,nt=t,t=n?9270:1024;nt!==null;){if(e=nt,n&&(l=e.deletions,l!==null))for(i=0;i<l.length;i++)n&&Vc(l[i]);if(e.alternate===null&&(e.flags&2)!==0)n&&$f(e),Ho(n);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&n&&Vc(l),Ho(n);continue}else if(l!==null&&l.memoizedState!==null){n&&$f(e),Ho(n);continue}}l=e.child,(e.subtreeFlags&t)!==0&&l!==null?(l.return=e,nt=l):(n&&Qf(e),Ho(n))}}Rt=null}function Ho(e){for(;nt!==null;){var t=nt,n=e,l=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((a&1024)!==0&&l!==null){n=void 0,a=l.memoizedProps,l=l.memoizedState;var i=t.stateNode;try{var u=_l(t.type,a);n=i.getSnapshotBeforeUpdate(u,l),i.__reactInternalSnapshotBeforeUpdate=n}catch(c){we(t,t.return,c)}}break;case 3:if((a&1024)!==0){if(l=t.stateNode.containerInfo,n=l.nodeType,n===9)js(l);else if(n===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":js(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&l!==null&&(n=Mn(l.memoizedProps,l.stateNode),a=t.memoizedProps,a=jn(a.default,a.update),a!=="none"&&ra(l,n,a,l.memoizedState=[],!0));break;default:if((a&1024)!==0)throw Error(r(163))}if(l=t.sibling,l!==null){l.return=t.return,nt=l;break}nt=t.return}}function Kf(e,t,n){var l=n.flags;switch(n.tag){case 0:case 11:case 15:yn(e,n),l&4&&fi(5,n);break;case 1:if(yn(e,n),l&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(u){we(n,n.return,u)}else{var a=_l(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(u){we(n,n.return,u)}}l&64&&kf(n),l&512&&mn(n,n.return);break;case 3:if(yn(e,n),l&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Md(e,t)}catch(u){we(n,n.return,u)}}break;case 27:t===null&&l&4&&Gf(n);case 26:case 5:yn(e,n),t===null&&l&4&&kc(n),l&512&&mn(n,n.return);break;case 12:yn(e,n);break;case 31:yn(e,n),l&4&&Pf(e,n);break;case 13:yn(e,n),l&4&&em(e,n),l&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Mg.bind(null,n),ox(e,n))));break;case 22:if(l=n.memoizedState!==null||tt,!l){var i=t!==null&&t.memoizedState!==null||je;t=tt,a=je,tt=l,(je=i)&&!a?(l=2,(n.subtreeFlags&8772)!==0&&(l|=1),an(e,n,l)):yn(e,n),tt=t,je=a}break;case 30:yn(e,n),l&512&&mn(n,n.return);break;case 7:l&512&&mn(n,n.return);default:yn(e,n)}}function Ic(e,t){for(e=e.child;e!==null;)Jf(e,t),e=e.sibling}function Jf(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var l=n.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var a=e.stateNode,i=e.memoizedProps.style,u=i!=null&&i.hasOwnProperty("display")?i.display:null;a.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(d){we(e,e.return,d)}Kc(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,Te=!0}catch(d){we(e,e.return,d)}break;case 18:try{var c=e.stateNode;t?$m(c,!0):$m(e.stateNode,!1)}catch(d){we(e,e.return,d)}break;case 22:case 23:e.memoizedState===null&&Ic(e,t);break;default:Ic(e,t)}}function Kc(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,l=t;switch(n.tag){case 4:Jf(n,l);break e;case 22:n.memoizedState===null&&Kc(n,l);break e;default:Kc(n,l)}}e=e.sibling}}function Ff(e){var t=e.alternate;t!==null&&(e.alternate=null,Ff(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&$i(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ue=null,jt=!1;function nn(e,t,n){for(n=n.child;n!==null;)Wf(e,t,n),n=n.sibling}function Wf(e,t,n){if(We&&typeof We.onCommitFiberUnmount=="function")try{We.onCommitFiberUnmount(sn,n)}catch{}switch(n.tag){case 26:je||ct(n,t),nn(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!je&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:je||ct(n,t),mi(n);var l=Ue,a=jt;il(n.type)&&(Ue=n.stateNode,jt=!1),nn(e,t,n),n0(n.stateNode,n.type,n.memoizedProps),Ue=l,jt=a;break;case 5:je||ct(n,t),mi(n);case 6:if(n.tag===6&&mi(n),l=Ue,a=jt,Ue=null,nn(e,t,n),Ue=l,jt=a,Ue!==null)if(jt)try{(Ue.nodeType===9?Ue.body:Ue.nodeName==="HTML"?Ue.ownerDocument.body:Ue).removeChild(n.stateNode),Te=!0}catch(i){we(n,t,i)}else try{Ue.removeChild(n.stateNode),Te=!0}catch(i){we(n,t,i)}break;case 18:Ue!==null&&(jt?(e=Ue,Gm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Da(e)):Gm(Ue,n.stateNode));break;case 4:l=Ue,a=jt,Ue=n.stateNode.containerInfo,jt=!0,nn(e,t,n),Ue=l,jt=a;break;case 0:case 11:case 14:case 15:Wn(2,n,t),je||Wn(4,n,t),nn(e,t,n);break;case 1:je||(ct(n,t),l=n.stateNode,typeof l.componentWillUnmount=="function"&&Hf(n,t,l)),nn(e,t,n);break;case 21:nn(e,t,n);break;case 22:je=(l=je)||n.memoizedState!==null,nn(e,t,n),je=l;break;case 30:ct(n,t),nn(e,t,n);break;case 7:je||ct(n,t),nn(e,t,n);break;default:nn(e,t,n)}}function Pf(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Da(e)}catch(n){we(t,t.return,n)}}}function em(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Da(e)}catch(n){we(t,t.return,n)}}function hg(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new If),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new If),t;default:throw Error(r(435,e.tag))}}function Lo(e,t){var n=hg(e);t.forEach(function(l){if(!n.has(l)){n.add(l);var a=jg.bind(null,e,l);l.then(a,a)}})}function vt(e,t,n){var l=t.deletions;if(l!==null)for(var a=0;a<l.length;a++){var i=l[a],u=e,c=t,d=c;e:for(;d!==null;){switch(d.tag){case 27:if(il(d.type)){Ue=d.stateNode,jt=!1;break e}break;case 5:Ue=d.stateNode,jt=!1;break e;case 3:case 4:Ue=d.stateNode.containerInfo,jt=!0;break e}d=d.return}if(Ue===null)throw Error(r(160));Wf(u,c,i),Ue=null,jt=!1,u=i.alternate,u!==null&&(u.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)tm(t,e,n),t=t.sibling}var ln=null;function tm(e,t,n){var l=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var i=0;i<l.length;i++){var u=l[i];u.ref.impl=u.nextImpl}vt(t,e,n),bt(e),a&4&&(Wn(3,e,e.return),fi(3,e),Wn(5,e,e.return));break;case 1:vt(t,e,n),bt(e),a&512&&(je||l===null||ct(l,l.return)),a&64&&tt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(i=ln,vt(t,e,n),bt(e),a&512&&(je||l===null||ct(l,l.return)),a&4)if(a=l!==null?l.memoizedState:null,n=e.memoizedState,l===null)if(n===null)if(e.stateNode===null)if(tt)e.stateNode=Hm(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=i.ownerDocument||i;t:switch(t){case"title":l=a.getElementsByTagName("title")[0],(!l||l[qa]||l[at]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=a.createElement(t),a.head.insertBefore(l,a.querySelector("head > title"))),st(l,t,n),l[at]=e,Pe(l),t=l;break e;case"link":if(i=c0("link","href",a).get(t+(n.href||""))){for(u=0;u<i.length;u++)if(l=i[u],l.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&l.getAttribute("rel")===(n.rel==null?null:n.rel)&&l.getAttribute("title")===(n.title==null?null:n.title)&&l.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){i.splice(u,1);break t}}l=a.createElement(t),st(l,t,n),a.head.appendChild(l);break;case"meta":if(i=c0("meta","content",a).get(t+(n.content||""))){for(u=0;u<i.length;u++)if(l=i[u],l.getAttribute("content")===(n.content==null?null:""+n.content)&&l.getAttribute("name")===(n.name==null?null:n.name)&&l.getAttribute("property")===(n.property==null?null:n.property)&&l.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&l.getAttribute("charset")===(n.charSet==null?null:n.charSet)){i.splice(u,1);break t}}l=a.createElement(t),st(l,t,n),a.head.appendChild(l);break;default:throw Error(r(468,t))}l[at]=e,Pe(l),t=l}e.stateNode=t}else tt||Os(i,e.type,e.stateNode);else e.stateNode=u0(i,n,e.memoizedProps);else a!==n?(a===null?(t=l.stateNode,t===null||je||t.parentNode.removeChild(t)):a.count--,n===null?tt||Os(i,e.type,e.stateNode):u0(i,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Hc(e,e.memoizedProps,l.memoizedProps);break;case 27:vt(t,e,n),bt(e),a&512&&(je||l===null||ct(l,l.return)),l!==null&&a&4&&Hc(e,e.memoizedProps,l.memoizedProps);break;case 5:if(i=gn,gn=!1,vt(t,e,n),gn=i,bt(e),a&512&&(je||l===null||ct(l,l.return)),e.flags&32){t=e.stateNode;try{Xl(t,""),Te=!0}catch(N){we(e,e.return,N)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Hc(e,t,l!==null?l.memoizedProps:t)),a&1024&&(Xc=!0);break;case 6:if(vt(t,e,n),bt(e),a&4){if(e.stateNode===null)throw Error(r(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,Te=!0}catch(N){we(e,e.return,N)}}break;case 3:if(Te=!1,eu=null,i=ln,ln=zi(t.containerInfo),vt(t,e,n),ln=i,bt(e),a&4&&l!==null&&l.memoizedState.isDehydrated)try{Da(t.containerInfo)}catch(N){we(e,e.return,N)}Xc&&(Xc=!1,nm(e)),Te=!1;break;case 4:a=gn,gn=tt,l=Sr(),i=ln,ln=zi(e.stateNode.containerInfo),vt(t,e,n),bt(e),ln=i,Te&&hi&&(ko=!0),Te=l,gn=a;break;case 12:vt(t,e,n),bt(e);break;case 31:vt(t,e,n),bt(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Lo(e,t)));break;case 13:vt(t,e,n),bt(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&($o=mt()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Lo(e,t)));break;case 22:i=e.memoizedState!==null,u=l!==null&&l.memoizedState!==null;var c=tt,d=je,y=gn;tt=c||i,gn=y||i,je=d||u,vt(t,e,n),je=d,gn=y,tt=c,bt(e),a&8192&&(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,!i||l===null||u||tt||je||(t=u||je,n=tt,l=je,tt=i||tt,je=t,Pn(e,2),tt=n,je=l),!i&&gn||Ic(e,i)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Lo(e,n))));break;case 19:vt(t,e,n),bt(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Lo(e,t)));break;case 30:a&512&&(je||l===null||ct(l,l.return)),a=Sr(),i=hi,u=(n&335544064)===n,c=e.memoizedProps,hi=u&&jn(c.default,c.update)!=="none",vt(t,e,n),bt(e),u&&l!==null&&Te&&(e.flags|=4),hi=i,Te=a;break;case 21:break;case 7:a&512&&(je||l===null||ct(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:vt(t,e,n),bt(e)}}function bt(e){var t=e.flags;if(t&2){try{for(var n,l=e.return;l!==null;){if(qf(l)){n=l;break}l=l.return}l=null;for(var a=e.return;a!==null;){if(Uc(a)){var i=a.stateNode;l===null?l=[i]:l.push(i)}if(Bc(a))break;a=a.return}var u=l;if(n==null)throw Error(r(160));switch(n.tag){case 27:var c=n.stateNode,d=Lc(e);Oo(e,d,c,u);break;case 5:var y=n.stateNode;n.flags&32&&(Xl(y,""),n.flags&=-33);var N=Lc(e);Oo(e,N,y,u);break;case 3:case 4:var M=n.stateNode.containerInfo,g=Lc(e);qc(e,g,M,u);break;default:throw Error(r(161))}}catch(S){we(e,e.return,S)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function nm(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;nm(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,wa=!0,t.reset(),wa=!1),e=e.sibling}}function da(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)lm(t,e),t=t.sibling;else Zf(t)}function lm(e,t){var n=e.alternate;if(n===null)Gc(e,!1);else switch(e.tag){case 3:if(Zc=xn=!1,Vf(),da(t,e),!xn&&!ko){if(e=hn,e!==null)for(var l=0;l<e.length;l+=3){n=e[l];var a=e[l+1];Ym(n,e[l+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Zc=!0}hn=null;break;case 5:da(t,e);break;case 4:l=xn,xn=!1,da(t,e),xn&&(ko=!0),xn=l;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Gc(e,!1):da(t,e));break;case 30:l=xn,a=Vf(),xn=!1,da(t,e),xn&&(e.flags|=4);var i=e.memoizedProps,u=e.stateNode;t=Mn(i,u),u=Mn(n.memoizedProps,u);var c=jn(i.default,i.update);c==="none"?t=!1:(i=n.memoizedState,n.memoizedState=null,n=e.child,Mt=0,t=Qc(e,n,t,u,c,i,!0),Mt!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(ya(e,e.memoizedProps.onUpdate),hn=a):a!==null&&(a.push.apply(a,hn),hn=a),xn=(e.flags&32)!==0?!0:l;break;default:da(t,e)}}function yn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Kf(e,t.alternate,t),t=t.sibling}function Pn(e,t){for(e=e.child;e!==null;){var n=e,l=t;switch(n.tag){case 0:case 11:case 14:case 15:Wn(4,n,n.return),Pn(n,l);break;case 1:ct(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&Hf(n,n.return,a),Pn(n,l);break;case 27:(l&2)!==0&&n0(n.stateNode,n.type,n.memoizedProps);case 5:ct(n,n.return),n.tag!==5&&n.tag!==27||mi(n),Pn(n,l);break;case 6:mi(n);break;case 26:ct(n,n.return),a=n.stateNode,n.memoizedState!==null||a===null||je||a.parentNode.removeChild(a),Pn(n,l);break;case 22:n.memoizedState===null&&Pn(n,l);break;case 30:ct(n,n.return),Pn(n,l);break;case 7:ct(n,n.return);default:Pn(n,l)}e=e.sibling}}function an(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var l=t.alternate,a=e,i=t,u=i.flags,c=(n&1)!==0;switch(i.tag){case 0:case 11:case 15:an(a,i,n),fi(4,i);break;case 1:if(an(a,i,n),l=i,a=l.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(N){we(l,l.return,N)}if(l=i,a=l.updateQueue,a!==null){var d=l.stateNode;try{var y=a.shared.hiddenCallbacks;if(y!==null)for(a.shared.hiddenCallbacks=null,a=0;a<y.length;a++)Td(y[a],d)}catch(N){we(l,l.return,N)}}c&&u&64&&kf(i),mn(i,i.return);break;case 27:(n&2)!==0&&Gf(i);case 5:i.tag!==5&&i.tag!==27||Lf(i),an(a,i,n),c&&l===null&&u&4&&kc(i),mn(i,i.return);break;case 6:Lf(i);break;case 26:d=i.stateNode,i.memoizedState!==null||d===null||tt||Os(zi(d.ownerDocument),i.type,d),an(a,i,n),c&&l===null&&u&4&&kc(i),mn(i,i.return);break;case 12:an(a,i,n);break;case 31:an(a,i,n),c&&u&4&&Pf(a,i);break;case 13:an(a,i,n),c&&u&4&&em(a,i);break;case 22:i.memoizedState===null&&an(a,i,n),mn(i,i.return);break;case 30:an(a,i,n),mn(i,i.return);break;case 7:mn(i,i.return);default:an(a,i,n)}t=t.sibling}}function Jc(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Pa(n))}function Fc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Pa(e))}function Kt(e,t,n,l){var a=(n&335544064)===n;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;t!==null;)am(e,t,n,l),t=t.sibling;else a&&Xf(t)}function am(e,t,n,l){var a=(n&335544064)===n;a&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Uo(t);var i=t.flags;switch(t.tag){case 0:case 11:case 15:Kt(e,t,n,l),i&2048&&fi(9,t);break;case 1:Kt(e,t,n,l);break;case 3:Kt(e,t,n,l),a&&Zc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,t.alternate!==null&&(i=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==i&&(t.refCount++,i!=null&&Pa(i)));break;case 12:if(i&2048){Kt(e,t,n,l),i=t.stateNode;try{var u=t.memoizedProps,c=u.id,d=u.onPostCommit;typeof d=="function"&&d(c,t.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(y){we(t,t.return,y)}}else Kt(e,t,n,l);break;case 31:Kt(e,t,n,l);break;case 13:Kt(e,t,n,l);break;case 23:break;case 22:u=t.stateNode,c=t.alternate,t.memoizedState!==null?(a&&c!==null&&c.memoizedState===null&&Uo(c),u._visibility&2?Kt(e,t,n,l):pi(e,t)):(a&&c!==null&&c.memoizedState!==null&&Uo(t),u._visibility&2?Kt(e,t,n,l):(u._visibility|=2,fa(e,t,n,l,(t.subtreeFlags&10256)!==0||!1))),i&2048&&Jc(c,t);break;case 24:Kt(e,t,n,l),i&2048&&Fc(t.alternate,t);break;case 30:a&&(i=t.alternate,i!==null&&(pn(i.child,!0),pn(t.child,!0))),Kt(e,t,n,l);break;default:Kt(e,t,n,l)}}function fa(e,t,n,l,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,u=t,c=n,d=l,y=u.flags;switch(u.tag){case 0:case 11:case 15:fa(i,u,c,d,a),fi(8,u);break;case 23:break;case 22:var N=u.stateNode;u.memoizedState!==null?N._visibility&2?fa(i,u,c,d,a):pi(i,u):(N._visibility|=2,fa(i,u,c,d,a)),a&&y&2048&&Jc(u.alternate,u);break;case 24:fa(i,u,c,d,a),a&&y&2048&&Fc(u.alternate,u);break;default:fa(i,u,c,d,a)}t=t.sibling}}function pi(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,l=t,a=l.flags;switch(l.tag){case 22:pi(n,l),a&2048&&Jc(l.alternate,l);break;case 24:pi(n,l),a&2048&&Fc(l.alternate,l);break;default:pi(n,l)}t=t.sibling}}var Ol=8192;function Rl(e,t,n){if(e.subtreeFlags&Ol)for(e=e.child;e!==null;)im(e,t,n),e=e.sibling}function im(e,t,n){switch(e.tag){case 26:Rl(e,t,n),e.flags&Ol&&(e.memoizedState!==null?bx(n,ln,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&f0(n,e)));break;case 5:Rl(e,t,n),e.flags&Ol&&(e=e.stateNode,(t&335544128)===t&&f0(n,e));break;case 3:case 4:var l=ln;ln=zi(e.stateNode.containerInfo),Rl(e,t,n),ln=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=Ol,Ol=16777216,Rl(e,t,n),Ol=l):Rl(e,t,n));break;case 30:if((e.flags&Ol)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var a=e.stateNode;a.paired=null,Rt===null&&(Rt=new Map),Rt.set(l,a)}Rl(e,t,n);break;default:Rl(e,t,n)}}function om(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function gi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var l=t[n];nt=l,cm(l,e)}om(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)um(e),e=e.sibling}function um(e){switch(e.tag){case 0:case 11:case 15:gi(e),e.flags&2048&&Wn(9,e,e.return);break;case 3:gi(e);break;case 12:gi(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,qo(e)):gi(e);break;default:gi(e)}}function qo(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var l=t[n];nt=l,cm(l,e)}om(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Wn(8,t,t.return),qo(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,qo(t));break;default:qo(t)}e=e.sibling}}function cm(e,t){for(;nt!==null;){var n=nt;switch(n.tag){case 0:case 11:case 15:Wn(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var l=n.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Pa(n.memoizedState.cache)}if(l=n.child,l!==null)l.return=n,nt=l;else e:for(n=e;nt!==null;){l=nt;var a=l.sibling,i=l.return;if(Ff(l),l===n){nt=null;break e}if(a!==null){a.return=i,nt=a;break e}nt=i}}}var pg={getCacheForType:function(e){var t=it(Xe),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return it(Xe).controller.signal}},gg=typeof WeakMap=="function"?WeakMap:Map,Me=0,_e=null,fe=null,pe=0,Ce=0,Bt=null,el=!1,ma=!1,Wc=!1,Bn=0,Le=0,tl=0,Bl=0,Go=0,Ut=0,ha=0,xi=null,Ct=null,Pc=!1,$o=0,sm=0,Vo=1/0,Yo=null,nl=null,ke=0,on=null,Ul=null,vn=0,es=0,ts=null,rm=null,pa=null,ga=null,xa=null,yi=0,Qo=null;function kt(){return(Me&2)!==0&&pe!==0?pe&-pe:V.T!==null?ds():fr()}function dm(){if(Ut===0)if((pe&536870912)===0||ce){var e=Hi;Hi<<=1,(Hi&3932160)===0&&(Hi=262144),Ut=e}else Ut=536870912;return e=ot.current,e!==null&&(e.flags|=32),Ut}function ya(e,t){if(t!=null){var n=e.stateNode,l=n.ref;l===null&&(l=n.ref=Qm(Mn(e.memoizedProps,n))),ga===null&&(ga=[]),ga.push(t.bind(null,l))}}function wt(e,t,n){(e===_e&&(Ce===2||Ce===9)||e.cancelPendingCommit!==null)&&(va(e,0),ll(e,pe,Ut,!1)),La(e,n),((Me&2)===0||e!==_e)&&(e===_e&&((Me&2)===0&&(Bl|=n),Le===4&&ll(e,pe,Ut,!1)),bn(e))}function fm(e,t,n){if((Me&6)!==0)throw Error(r(327));var l=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Ha(e,t),a=l?vg(e,t):ls(e,t,!0),i=l;do{if(a===0){ma&&!l&&ll(e,t,0,!1);break}else{if(n=e.current.alternate,i&&!xg(n)){a=ls(e,t,!1),i=!1;continue}if(a===2){if(i=t,e.errorRecoveryDisabledLanes&i)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){t=u;e:{var c=e;a=xi;var d=c.current.memoizedState.isDehydrated;if(d&&(va(c,u).flags|=256),u=ls(c,u,!1),u!==2&&u!==6){if(Wc&&!d){c.errorRecoveryDisabledLanes|=i,Bl|=i,a=4;break e}i=Ct,Ct=a,i!==null&&(Ct===null?Ct=i:Ct.push.apply(Ct,i))}a=u}if(i=!1,a!==2)continue}}if(a===1){va(e,0),ll(e,t,0,!0);break}e:{switch(l=e,i=a,i){case 0:case 1:throw Error(r(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:ll(l,t,Ut,!el);break e;case 2:Ct=null;break;case 3:case 5:break;default:throw Error(r(329))}if((t&62914560)===t&&(a=$o+300-mt(),10<a)){if(ll(l,t,Ut,!el),qi(l,0,!0)!==0)break e;vn=t,l.timeoutHandle=Ns(mm.bind(null,l,n,Ct,Yo,Pc,t,Ut,Bl,ha,el,i,"Throttled",-0,0),a);break e}mm(l,n,Ct,Yo,Pc,t,Ut,Bl,ha,el,i,null,-0,0)}}break}while(!0);bn(e)}function mm(e,t,n,l,a,i,u,c,d,y,N,M,g,S){e.timeoutHandle=-1;var O=t.subtreeFlags,q=(i&335544064)===i;if(M=null,(q||O&8192||(O&16785408)===16785408)&&(M={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:rn},Rt=null,im(t,i,M),q&&(O=M,q=e.containerInfo,q=(q.nodeType===9?q:q.ownerDocument).__reactViewTransition,q!=null&&(O.count++,O.waitingForViewTransition=!0,O=ji.bind(O),q.finished.then(O,O))),O=(i&62914560)===i?$o-mt():(i&4194048)===i?sm-mt():0,O=Sx(M,O),O!==null)){vn=i,e.cancelPendingCommit=O(Sm.bind(null,e,t,i,n,l,a,u,c,d,y,N,M,null,g,S)),ll(e,i,u,!y);return}Sm(e,t,i,n,l,a,u,c,d,y,N,M)}function xg(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var l=0;l<n.length;l++){var a=n[l],i=a.getSnapshot;a=a.value;try{if(!_t(i(),a))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ll(e,t,n,l){t=ur(e,t),t&=~Go,t&=~Bl,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var a=t;0<a;){var i=31-Et(a),u=1<<i;l[i]=-1,a&=~u}n!==0&&sr(e,n,t)}function Xo(){return(Me&6)===0?(vi(0),!1):!0}function ns(){if(fe!==null){if(Ce===0)var e=fe.return;else e=fe,Dn=zl=null,rc(e),ia=null,ni=0,e=fe;for(;e!==null;)Uf(e.alternate,e),e=e.return;fe=null}}function va(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,Gg(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),vn=0,ns(),_e=e,fe=n=Cn(e.current,null),pe=t,Ce=0,Bt=null,el=!1,ma=Ha(e,t),Wc=!1,ha=Ut=Go=Bl=tl=Le=0,Ct=xi=null,Pc=!1,Bn=ur(e,t),Pi(),n}function hm(e,t){ie=null,V.H=Mo,t===aa||t===ro?(t=bd(),Ce=3):t===Fu?(t=bd(),Ce=4):Ce=t===Mc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Bt=t,fe===null&&(Le=1,jo(e,Qt(t,e.current)))}function pm(){var e=ot.current;return e===null?!0:(pe&4194048)===pe?ht===null:(pe&62914560)===pe||(pe&536870912)!==0?e===ht:!1}function gm(){var e=V.H;return V.H=Mo,e===null?Mo:e}function xm(){var e=V.A;return V.A=pg,e}function Zo(){Le=4,el||(pe&4194048)!==pe&&ot.current!==null||(ma=!0),(tl&134217727)===0&&(Bl&134217727)===0||_e===null||ll(_e,pe,Ut,!1)}function ls(e,t,n){var l=Me;Me|=2;var a=gm(),i=xm();(_e!==e||pe!==t)&&(Yo=null,va(e,t)),t=!1;var u=Le;e:do try{if(Ce!==0&&fe!==null){var c=fe,d=Bt;switch(Ce){case 8:ns(),u=6;break e;case 3:case 2:case 9:case 6:ot.current===null&&(t=!0);var y=Ce;if(Ce=0,Bt=null,ba(e,c,d,y),n&&ma){u=0;break e}break;default:y=Ce,Ce=0,Bt=null,ba(e,c,d,y)}}yg(),u=Le;break}catch(N){hm(e,N)}while(!0);return t&&e.shellSuspendCounter++,Dn=zl=null,Me=l,V.H=a,V.A=i,fe===null&&(_e=null,pe=0,Pi()),u}function yg(){for(;fe!==null;)ym(fe)}function vg(e,t){var n=Me;Me|=2;var l=gm(),a=xm();_e!==e||pe!==t?(Yo=null,Vo=mt()+500,va(e,t)):ma=Ha(e,t);e:do try{if(Ce!==0&&fe!==null){t=fe;var i=Bt;t:switch(Ce){case 1:Ce=0,Bt=null,ba(e,t,i,1);break;case 2:case 9:if(yd(i)){Ce=0,Bt=null,vm(t);break}t=function(){Ce!==2&&Ce!==9||_e!==e||(Ce=7),bn(e)},i.then(t,t);break e;case 3:Ce=7;break e;case 4:Ce=5;break e;case 7:yd(i)?(Ce=0,Bt=null,vm(t)):(Ce=0,Bt=null,ba(e,t,i,7));break;case 5:var u=null;switch(fe.tag){case 26:u=fe.memoizedState;case 5:case 27:var c=fe;if(u?r0(u):c.stateNode.complete){Ce=0,Bt=null;var d=c.sibling;if(d!==null)fe=d;else{var y=c.return;y!==null?(fe=y,Io(y)):fe=null}break t}}Ce=0,Bt=null,ba(e,t,i,5);break;case 6:Ce=0,Bt=null,ba(e,t,i,6);break;case 8:ns(),Le=6;break e;default:throw Error(r(462))}}bg();break}catch(N){hm(e,N)}while(!0);return Dn=zl=null,V.H=l,V.A=a,Me=n,fe!==null?0:(_e=null,pe=0,Pi(),Le)}function bg(){for(;fe!==null&&!Ui();)ym(fe)}function ym(e){var t=Rf(e.alternate,e,Bn);e.memoizedProps=e.pendingProps,t===null?Io(e):fe=t}function vm(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Cf(n,t,t.pendingProps,t.type,void 0,pe);break;case 11:t=Cf(n,t,t.pendingProps,t.type.render,t.ref,pe);break;case 5:rc(t);var l=t;l===et&&(ce?(io(l),l.tag===5&&l.stateNode!=null&&(Oe=l.stateNode)):(io(l),ce=!0));default:Uf(n,t),t=fe=ud(t,Bn),t=Rf(n,t,Bn)}e.memoizedProps=e.pendingProps,t===null?Io(e):fe=t}function ba(e,t,n,l){Dn=zl=null,rc(t),ia=null,ni=0;var a=t.return;try{if(ug(e,a,t,n,pe)){Le=1,jo(e,Qt(n,e.current)),fe=null;return}}catch(i){if(a!==null)throw fe=a,i;Le=1,jo(e,Qt(n,e.current)),fe=null;return}t.flags&32768?(ce||l===1?e=!0:ma||(pe&536870912)!==0?e=!1:(el=e=!0,(l===2||l===9||l===3||l===6)&&(l=ot.current,l!==null&&l.tag===13&&(l.flags|=16384))),bm(t,e)):Io(t)}function Io(e){var t=e;do{if((t.flags&32768)!==0){bm(t,el);return}e=t.return;var n=dg(t.alternate,t,Bn);if(n!==null){fe=n;return}if(t=t.sibling,t!==null){fe=t;return}fe=t=e}while(t!==null);Le===0&&(Le=5)}function bm(e,t){do{var n=fg(e.alternate,e);if(n!==null){n.flags&=32767,fe=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){fe=e;return}fe=e=n}while(e!==null);Le=6,fe=null}function Sm(e,t,n,l,a,i,u,c,d,y,N,M){e.cancelPendingCommit=null;do Ko();while(ke!==0);if((Me&6)!==0)throw Error(r(327));if(t!==null){if(t===e.current)throw Error(r(177));e===_e&&(fe=_e=null,pe=0),Ul=t,on=e,vn=n,ts=a,rm=l,Sg(e,t,n,u,c,d,M)}}function Sg(e,t,n,l,a,i,u){var c=t.lanes|t.childLanes;if(es=c,c|=Hu,Zh(e,n,c,l,a,i),ga=null,(n&335544064)===n?(xa=Kp(e),l=10262):(xa=null,l=10256),(t.subtreeFlags&l)!==0||(t.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,Cg(xe,function(){return us(),null})):(e.callbackNode=null,e.callbackPriority=0),Ro=!1,l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=V.T,V.T=null,a=ne.p,ne.p=2,i=Me,Me|=4;try{mg(e,t,n)}finally{Me=i,ne.p=a,V.T=l}}ke=1,Ro?pa=Zg(u,e.containerInfo,xa,as,is,zg,os,us,Ng):(as(),is(),os())}function Ng(e){if(ke!==0){var t=on.onRecoverableError;t(e,{componentStack:null})}}function zg(){ke===3&&(ke=0,lm(Ul,on),ke=4)}function as(){if(ke===1){ke=0;var e=on,t=Ul,n=vn,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=V.T,V.T=null;var a=ne.p;ne.p=2;var i=Me;Me|=4;try{hi=ko=!1,tm(t,e,n),n=vs;var u=Fr(e.containerInfo),c=n.focusedElem,d=n.selectionRange;if(u!==c&&c&&c.ownerDocument&&Jr(c.ownerDocument.documentElement,c)){if(d!==null&&Ou(c)){var y=d.start,N=d.end;if(N===void 0&&(N=y),"selectionStart"in c)c.selectionStart=y,c.selectionEnd=Math.min(N,c.value.length);else{var M=c.ownerDocument||document,g=M&&M.defaultView||window;if(g.getSelection){var S=g.getSelection(),O=c.textContent.length,q=Math.min(d.start,O),oe=d.end===void 0?q:Math.min(d.end,O);!S.extend&&q>oe&&(u=oe,oe=q,q=u);var x=Kr(c,q),m=Kr(c,oe);if(x&&m&&(S.rangeCount!==1||S.anchorNode!==x.node||S.anchorOffset!==x.offset||S.focusNode!==m.node||S.focusOffset!==m.offset)){var v=M.createRange();v.setStart(x.node,x.offset),S.removeAllRanges(),q>oe?(S.addRange(v),S.extend(m.node,m.offset)):(v.setEnd(m.node,m.offset),S.addRange(v))}}}}for(M=[],S=c;S=S.parentNode;)S.nodeType===1&&M.push({element:S,left:S.scrollLeft,top:S.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<M.length;c++){var T=M[c];T.element.scrollLeft=T.left,T.element.scrollTop=T.top}}wa=!!ys,vs=ys=null}finally{Me=i,ne.p=a,V.T=l}}e.current=t,ke=2}}function is(){if(ke===2){ke=0;var e=on,t=Ul,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=V.T,V.T=null;var l=ne.p;ne.p=2;var a=Me;Me|=4;try{Kf(e,t.alternate,t)}finally{Me=a,ne.p=l,V.T=n}}ke=3}}function os(){if(ke===4||ke===3){ke=0;var e=pa;pa=null,fu();var t=on,n=Ul,l=vn,a=rm,i=(l&335544064)===l?10262:10256;if((n.subtreeFlags&i)!==0||(n.flags&i)!==0?ke=5:(ke=0,Ul=on=null,Nm(t,t.pendingLanes)),i=t.pendingLanes,i===0&&(nl=null),pu(l),n=n.stateNode,We&&typeof We.onCommitFiberRoot=="function")try{We.onCommitFiberRoot(sn,n,void 0,(n.current.flags&128)===128)}catch{}if(a!==null){n=V.T,i=ne.p,ne.p=2,V.T=null;try{for(var u=t.onRecoverableError,c=0;c<a.length;c++){var d=a[c];u(d.value,{componentStack:d.stack})}}finally{V.T=n,ne.p=i}}if(a=ga,u=xa,xa=null,a!==null&&(ga=null,u===null&&(u=[]),e!==null))for(d=0;d<a.length;d++)n=(0,a[d])(u),n!==void 0&&e.finished.finally(n);(vn&3)!==0&&Ko(),bn(t),i=t.pendingLanes,(l&261930)!==0&&(i&42)!==0?t===Qo?yi++:(yi=0,Qo=t):(yi=0,Qo=null),vi(0)}}function Nm(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Pa(t)))}function Ko(){return pa!==null&&(pa.skipTransition(),pa=null),as(),is(),os(),us()}function us(){if(ke!==5)return!1;var e=on,t=es;es=0;var n=pu(vn),l=V.T,a=ne.p;try{ne.p=32>n?32:n,V.T=null,n=ts,ts=null;var i=on,u=vn;if(ke=0,Ul=on=null,vn=0,(Me&6)!==0)throw Error(r(331));var c=Me;if(Me|=4,um(i.current),am(i,i.current,u,n),Me=c,vi(0,!1),We&&typeof We.onPostCommitFiberRoot=="function")try{We.onPostCommitFiberRoot(sn,i)}catch{}return!0}finally{ne.p=a,V.T=l,Nm(e,t)}}function zm(e,t,n){t=Qt(n,t),t=Tc(e.stateNode,t,2),e=In(e,t,2),e!==null&&(La(e,2),bn(e))}function we(e,t,n){if(e.tag===3)zm(e,e,n);else for(;t!==null;){if(t.tag===3){zm(t,e,n);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(nl===null||!nl.has(l))){e=Qt(n,e),n=vf(2),l=In(t,n,2),l!==null&&(bf(n,l,t,e),La(l,2),bn(l));break}}t=t.return}}function cs(e,t,n){var l=e.pingCache;if(l===null){l=e.pingCache=new gg;var a=new Set;l.set(t,a)}else a=l.get(t),a===void 0&&(a=new Set,l.set(t,a));a.has(n)||(Wc=!0,a.add(n),e=Tg.bind(null,e,t,n),t.then(e,e))}function Tg(e,t,n){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,_e===e&&(pe&n)===n&&((Le===4||Le===3&&(pe&62914560)===pe&&300>mt()-$o)&&(Me&2)===0?va(e,0):Go|=n,ha===pe&&(ha=0)),bn(e)}function Tm(e,t){t===0&&(t=cr()),e=bl(e,t),e!==null&&(La(e,t),bn(e))}function Mg(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Tm(e,n)}function jg(e,t){var n=0;switch(e.tag){case 31:case 13:var l=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(r(314))}l!==null&&l.delete(t),Tm(e,n)}function Cg(e,t){return Ba(e,t)}var Sa=null,Na=null,ss=!1,Jo=!1,rs=!1,al=0;function bn(e){e!==Na&&e.next===null&&(Na===null?Sa=Na=e:Na=Na.next=e),Jo=!0,ss||(ss=!0,Dg())}function vi(e,t){if(!rs&&Jo){rs=!0;do for(var n=!1,l=Sa;l!==null;){if(e!==0){var a=l.pendingLanes;if(a===0)var i=0;else{var u=l.suspendedLanes,c=l.pingedLanes;i=(1<<31-Et(42|e)+1)-1,i&=a&~(u&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,wm(l,i))}else i=pe,i=qi(l,l===_e?i:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(i&3)===0||Ha(l,i)||(n=!0,wm(l,i));l=l.next}while(n);rs=!1}}function wg(){Mm()}function Mm(){Jo=ss=!1;var e=0;al!==0&&qg()&&(e=al);for(var t=mt(),n=null,l=Sa;l!==null;){var a=l.next,i=jm(l,t);i===0?(l.next=null,n===null?Sa=a:n.next=a,a===null&&(Na=n)):(n=l,(e!==0||(i&3)!==0)&&(Jo=!0)),l=a}ke!==0&&ke!==5||vi(e),al!==0&&(al=0)}function jm(e,t){for(var n=e.suspendedLanes,l=e.pingedLanes,a=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var u=31-Et(i),c=1<<u,d=a[u];d===-1?((c&n)===0||(c&l)!==0)&&(a[u]=Xh(c,t)):d<=t&&(e.expiredLanes|=c),i&=~c}if(t=_e,n=pe,n=qi(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,n===0||e===t&&(Ce===2||Ce===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Ua(l),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Ha(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(l!==null&&Ua(l),pu(n)){case 2:case 8:n=Q;break;case 32:n=xe;break;case 268435456:n=$t;break;default:n=xe}return l=Cm.bind(null,e),n=Ba(n,l),e.callbackPriority=t,e.callbackNode=n,t}return l!==null&&l!==null&&Ua(l),e.callbackPriority=2,e.callbackNode=null,2}function Cm(e,t){if(ke!==0&&ke!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Ko()&&e.callbackNode!==n)return null;var l=pe;return l=qi(e,e===_e?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(fm(e,l,t),jm(e,mt()),e.callbackNode!=null&&e.callbackNode===n?Cm.bind(null,e):null)}function wm(e,t){if(Ko())return null;fm(e,t,!0)}function Dg(){$g(function(){(Me&6)!==0?Ba(B,wg):Mm()})}function ds(){if(al===0){var e=jl;e===0&&(e=ki,ki<<=1,(ki&261888)===0&&(ki=256)),al=e}return al}function Dm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Qi(e)}function Eg(e,t,n,l,a){if(t==="submit"&&n&&n.stateNode===a){var i=Dm((a[zt]||null).action),u=l.submitter;u&&(t=(t=u[zt]||null)?Dm(t.formAction):u.getAttribute("formAction"),t!==null&&(i=t,u=null));var c=new Ki("action","action",null,l,a);e.push({event:c,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(al!==0){var d=new FormData(a,u);vc(n,{pending:!0,data:d,method:a.method,action:i},null,d)}}else typeof i=="function"&&(c.preventDefault(),d=new FormData(a,u),vc(n,{pending:!0,data:d,method:a.method,action:i},i,d))},currentTarget:a}]})}}for(var fs=0;fs<ku.length;fs++){var ms=ku[fs],Ag=ms.toLowerCase(),_g=ms[0].toUpperCase()+ms.slice(1);tn(Ag,"on"+_g)}tn(ed,"onAnimationEnd"),tn(td,"onAnimationIteration"),tn(nd,"onAnimationStart"),tn("dblclick","onDoubleClick"),tn("focusin","onFocus"),tn("focusout","onBlur"),tn(Gp,"onTransitionRun"),tn($p,"onTransitionStart"),tn(Vp,"onTransitionCancel"),tn(ld,"onTransitionEnd"),Yl("onMouseEnter",["mouseout","mouseover"]),Yl("onMouseLeave",["mouseout","mouseover"]),Yl("onPointerEnter",["pointerout","pointerover"]),Yl("onPointerLeave",["pointerout","pointerover"]),xl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),xl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),xl("onBeforeInput",["compositionend","keypress","textInput","paste"]),xl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),xl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),xl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Og=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(bi));function Em(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var l=e[n],a=l.event;l=l.listeners;e:{var i=void 0;if(t)for(var u=l.length-1;0<=u;u--){var c=l[u],d=c.instance,y=c.currentTarget;if(c=c.listener,d!==i&&a.isPropagationStopped())break e;i=c,a.currentTarget=y;try{i(a)}catch(N){Wi(N)}a.currentTarget=null,i=d}else for(u=0;u<l.length;u++){if(c=l[u],d=c.instance,y=c.currentTarget,c=c.listener,d!==i&&a.isPropagationStopped())break e;i=c,a.currentTarget=y;try{i(a)}catch(N){Wi(N)}a.currentTarget=null,i=d}}}}function me(e,t){var n=t[hr];n===void 0&&(n=t[hr]=new Set);var l=e+"__bubble";n.has(l)||(Am(t,e,2,!1),n.add(l))}function hs(e,t,n){var l=0;t&&(l|=4),Am(n,e,l,t)}var Fo="_reactListening"+Math.random().toString(36).slice(2);function ps(e){if(!e[Fo]){e[Fo]=!0,xr.forEach(function(n){n!=="selectionchange"&&(Og.has(n)||hs(n,!1,e),hs(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Fo]||(t[Fo]=!0,hs("selectionchange",!1,t))}}function Am(e,t,n,l){switch(b0(t)){case 2:var a=Mx;break;case 8:a=jx;break;default:a=Bs}n=a.bind(null,t,n,e),a=void 0,!zu||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),l?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function gs(e,t,n,l,a){var i=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var u=l.tag;if(u===3||u===4){var c=l.stateNode.containerInfo;if(c===a)break;if(u===4)for(u=l.return;u!==null;){var d=u.tag;if((d===3||d===4)&&u.stateNode.containerInfo===a)return;u=u.return}for(;c!==null;){if(u=gl(c),u===null)return;if(d=u.tag,d===5||d===6||d===26||d===27){l=i=u;continue e}c=c.parentNode}}l=l.return}Er(function(){var y=i,N=Su(n),M=[];e:{var g=ad.get(e);if(g!==void 0){var S=Ki,O=e;switch(e){case"keypress":if(Zi(n)===0)break e;case"keydown":case"keyup":S=xp;break;case"focusin":O="focus",S=Cu;break;case"focusout":O="blur",S=Cu;break;case"beforeblur":case"afterblur":S=Cu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":S=Or;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":S=ip;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":S=Np;break;case ed:case td:case nd:S=cp;break;case ld:S=Tp;break;case"scroll":case"scrollend":S=lp;break;case"wheel":S=jp;break;case"copy":case"cut":case"paste":S=rp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":S=Br;break;case"submit":S=bp;break;case"toggle":case"beforetoggle":S=wp}var q=(t&4)!==0,oe=!q&&(e==="scroll"||e==="scrollend"),x=q?g!==null?g+"Capture":null:g;q=[];for(var m=y,v;m!==null;){var T=m;if(v=T.stateNode,T=T.tag,T!==5&&T!==26&&T!==27||v===null||x===null||(T=$a(m,x),T!=null&&q.push(Si(m,T,v))),oe)break;m=m.return}0<q.length&&(g=new S(g,O,null,n,N),M.push({event:g,listeners:q}))}}if((t&7)===0){e:{if(S=e==="mouseover"||e==="pointerover",g=e==="mouseout"||e==="pointerout",S&&n!==bu&&(O=n.relatedTarget||n.fromElement)&&(gl(O)||O[Gl]))break e;(g||S)&&(O=N.window===N?N:(S=N.ownerDocument)?S.defaultView||S.parentWindow:window,g?(S=n.relatedTarget||n.toElement,g=y,S=S?gl(S):null,S!==null&&(oe=D(S),q=S.tag,S!==oe||q!==5&&q!==27&&q!==6)&&(S=null)):(g=null,S=y),g!==S&&(q=Or,T="onMouseLeave",x="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(q=Br,T="onPointerLeave",x="onPointerEnter",m="pointer"),oe=g==null?O:Ga(g),v=S==null?O:Ga(S),O=new q(T,m+"leave",g,n,N),O.target=oe,O.relatedTarget=v,T=null,gl(N)===y&&(q=new q(x,m+"enter",S,n,N),q.target=v,q.relatedTarget=oe,T=q),oe=T,q=g&&S?lt(g,S,Rg):null,g!==null&&_m(M,O,g,q,!1),S!==null&&oe!==null&&_m(M,oe,S,q,!0)))}e:{if(g=y?Ga(y):window,S=g.nodeName&&g.nodeName.toLowerCase(),S==="select"||S==="input"&&g.type==="file")var H=Vr;else if(Gr(g))if(Yr)H=Hp;else{H=Up;var ge=Bp}else S=g.nodeName,!S||S.toLowerCase()!=="input"||g.type!=="checkbox"&&g.type!=="radio"?y&&vu(y.elementType)&&(H=Vr):H=kp;if(H&&(H=H(e,y))){$r(M,H,n,N);break e}ge&&ge(e,g,y)}switch(ge=y?Ga(y):window,e){case"focusin":(Gr(ge)||ge.contentEditable==="true")&&(Jl=ge,Ru=y,Ja=null);break;case"focusout":Ja=Ru=Jl=null;break;case"mousedown":Bu=!0;break;case"contextmenu":case"mouseup":case"dragend":Bu=!1,Wr(M,n,N);break;case"selectionchange":if(qp)break;case"keydown":case"keyup":Wr(M,n,N)}var Z;if(Du)e:{switch(e){case"compositionstart":var ee="onCompositionStart";break e;case"compositionend":ee="onCompositionEnd";break e;case"compositionupdate":ee="onCompositionUpdate";break e}ee=void 0}else Kl?Lr(e,n)&&(ee="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(ee="onCompositionStart");ee&&(Ur&&n.locale!=="ko"&&(Kl||ee!=="onCompositionStart"?ee==="onCompositionEnd"&&Kl&&(Z=Ar()):(Ln=N,Tu="value"in Ln?Ln.value:Ln.textContent,Kl=!0)),ge=Wo(y,ee),0<ge.length&&(ee=new Rr(ee,e,null,n,N),M.push({event:ee,listeners:ge}),Z?ee.data=Z:(Z=qr(n),Z!==null&&(ee.data=Z)))),(Z=Ep?Ap(e,n):_p(e,n))&&(ee=Wo(y,"onBeforeInput"),0<ee.length&&(ge=new Rr("onBeforeInput","beforeinput",null,n,N),M.push({event:ge,listeners:ee}),ge.data=Z)),Eg(M,e,y,n,N)}Em(M,t)})}function Si(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Wo(e,t){for(var n=t+"Capture",l=[];e!==null;){var a=e,i=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||i===null||(a=$a(e,n),a!=null&&l.unshift(Si(e,a,i)),a=$a(e,t),a!=null&&l.push(Si(e,a,i))),e.tag===3)return l;e=e.return}return[]}function Rg(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function _m(e,t,n,l,a){for(var i=t._reactName,u=[];n!==null&&n!==l;){var c=n,d=c.alternate,y=c.stateNode;if(c=c.tag,d!==null&&d===l)break;c!==5&&c!==26&&c!==27||y===null||(d=y,a?(y=$a(n,i),y!=null&&u.unshift(Si(n,y,d))):a||(y=$a(n,i),y!=null&&u.push(Si(n,y,d)))),n=n.return}u.length!==0&&e.push({event:t,listeners:u})}var Bg=/\r\n?/g,Ug=/\u0000|\uFFFD/g;function Om(e){return(typeof e=="string"?e:""+e).replace(Bg,`
`).replace(Ug,"")}function Rm(e,t){return t=Om(t),Om(e)===t}function De(e,t,n,l,a,i){switch(n){case"children":if(typeof l=="string")t==="body"||t==="textarea"&&l===""||Xl(e,l);else if(typeof l=="number"||typeof l=="bigint")t!=="body"&&Xl(e,""+l);else return;break;case"className":Yi(e,"class",l);break;case"tabIndex":Yi(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Yi(e,n,l);break;case"style":wr(e,l,i);return;case"data":if(t!=="object"){Yi(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(n);break}l=Qi(l),e.setAttribute(n,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(n==="formAction"?(t!=="input"&&De(e,t,"name",a.name,a,null),De(e,t,"formEncType",a.formEncType,a,null),De(e,t,"formMethod",a.formMethod,a,null),De(e,t,"formTarget",a.formTarget,a,null)):(De(e,t,"encType",a.encType,a,null),De(e,t,"method",a.method,a,null),De(e,t,"target",a.target,a,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(n);break}l=Qi(l),e.setAttribute(n,l);break;case"onClick":l!=null&&(e.onclick=rn);return;case"onScroll":l!=null&&me("scroll",e);return;case"onScrollEnd":l!=null&&me("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(r(61));if(n=l.__html,n!=null){if(a.children!=null)throw Error(r(60));(i!=null?i.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}n=Qi(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,l):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":l===!0?e.setAttribute(n,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,l):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(n,l):e.removeAttribute(n);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(n):e.setAttribute(n,l);break;case"popover":me("beforetoggle",e),me("toggle",e),Vi(e,"popover",l);break;case"xlinkActuate":zn(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":zn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":zn(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":zn(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":zn(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":zn(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":zn(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":zn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":zn(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Vi(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=tp.get(n)||n,Vi(e,n,l);else return}Te=!0}function xs(e,t,n,l,a,i){switch(n){case"style":wr(e,l,i);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(r(61));if(n=l.__html,n!=null){if(a.children!=null)throw Error(r(60));(i!=null?i.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"children":if(typeof l=="string")Xl(e,l);else if(typeof l=="number"||typeof l=="bigint")Xl(e,""+l);else return;break;case"onScroll":l!=null&&me("scroll",e);return;case"onScrollEnd":l!=null&&me("scrollend",e);return;case"onClick":l!=null&&(e.onclick=rn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!yr.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),i=n.slice(2,a?n.length-7:void 0),t=e[zt]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(i,t,a),typeof l=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(i,l,a);break e}Te=!0,n in e?e[n]=l:l===!0?e.setAttribute(n,""):Vi(e,n,l)}return}Te=!0}function st(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":me("error",e),me("load",e);var l=!1,a=!1,i;for(i in n)if(n.hasOwnProperty(i)){var u=n[i];if(u!=null)switch(i){case"src":l=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,t));default:De(e,t,i,u,n,null)}}a&&De(e,t,"srcSet",n.srcSet,n,null),l&&De(e,t,"src",n.src,n,null);return;case"input":me("invalid",e);var c=i=u=a=null,d=null,y=null;for(l in n)if(n.hasOwnProperty(l)){var N=n[l];if(N!=null)switch(l){case"name":a=N;break;case"type":u=N;break;case"checked":d=N;break;case"defaultChecked":y=N;break;case"value":i=N;break;case"defaultValue":c=N;break;case"children":case"dangerouslySetInnerHTML":if(N!=null)throw Error(r(137,t));break;default:De(e,t,l,N,n,null)}}Tr(e,i,c,d,y,u,a,!1);return;case"select":me("invalid",e),l=u=i=null;for(a in n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case"value":i=c;break;case"defaultValue":u=c;break;case"multiple":l=c;default:De(e,t,a,c,n,null)}t=i,n=u,e.multiple=!!l,t!=null?Ql(e,!!l,t,!1):n!=null&&Ql(e,!!l,n,!0);return;case"textarea":me("invalid",e),i=a=l=null;for(u in n)if(n.hasOwnProperty(u)&&(c=n[u],c!=null))switch(u){case"value":l=c;break;case"defaultValue":a=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(r(91));break;default:De(e,t,u,c,n,null)}jr(e,l,a,i);return;case"option":for(d in n)if(n.hasOwnProperty(d)&&(l=n[d],l!=null))switch(d){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:De(e,t,d,l,n,null)}return;case"dialog":me("beforetoggle",e),me("toggle",e),me("cancel",e),me("close",e);break;case"iframe":case"object":me("load",e);break;case"video":case"audio":for(l=0;l<bi.length;l++)me(bi[l],e);break;case"image":me("error",e),me("load",e);break;case"details":me("toggle",e);break;case"embed":case"source":case"link":me("error",e),me("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(y in n)if(n.hasOwnProperty(y)&&(l=n[y],l!=null))switch(y){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,t));default:De(e,t,y,l,n,null)}return;default:if(vu(t)){for(N in n)n.hasOwnProperty(N)&&(l=n[N],l!==void 0&&xs(e,t,N,l,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(l=n[c],l!=null&&De(e,t,c,l,n,null))}var kg={};function Hg(e,t,n,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,i=null,u=null,c=null,d=null,y=null,N=null;for(S in n){var M=n[S];if(n.hasOwnProperty(S)&&M!=null)switch(S){case"checked":break;case"value":break;case"defaultValue":d=M;default:l.hasOwnProperty(S)||De(e,t,S,null,l,M)}}for(var g in l){var S=l[g];if(M=n[g],l.hasOwnProperty(g)&&(S!=null||M!=null))switch(g){case"type":S!==M&&(Te=!0),i=S;break;case"name":S!==M&&(Te=!0),a=S;break;case"checked":S!==M&&(Te=!0),y=S;break;case"defaultChecked":S!==M&&(Te=!0),N=S;break;case"value":S!==M&&(Te=!0),u=S;break;case"defaultValue":S!==M&&(Te=!0),c=S;break;case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(r(137,t));break;default:S!==M&&De(e,t,g,S,l,M)}}xu(e,u,c,d,y,N,i,a);return;case"select":S=u=c=g=null;for(i in n)if(d=n[i],n.hasOwnProperty(i)&&d!=null)switch(i){case"value":break;case"multiple":S=d;default:l.hasOwnProperty(i)||De(e,t,i,null,l,d)}for(a in l)if(i=l[a],d=n[a],l.hasOwnProperty(a)&&(i!=null||d!=null))switch(a){case"value":i!==d&&(Te=!0),g=i;break;case"defaultValue":i!==d&&(Te=!0),c=i;break;case"multiple":i!==d&&(Te=!0),u=i;default:i!==d&&De(e,t,a,i,l,d)}t=c,n=u,l=S,g!=null?Ql(e,!!n,g,!1):!!l!=!!n&&(t!=null?Ql(e,!!n,t,!0):Ql(e,!!n,n?[]:"",!1));return;case"textarea":S=g=null;for(c in n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!l.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:De(e,t,c,null,l,a)}for(u in l)if(a=l[u],i=n[u],l.hasOwnProperty(u)&&(a!=null||i!=null))switch(u){case"value":a!==i&&(Te=!0),g=a;break;case"defaultValue":a!==i&&(Te=!0),S=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(r(91));break;default:a!==i&&De(e,t,u,a,l,i)}Mr(e,g,S);return;case"option":for(var O in n)if(g=n[O],n.hasOwnProperty(O)&&g!=null&&!l.hasOwnProperty(O))switch(O){case"selected":e.selected=!1;break;default:De(e,t,O,null,l,g)}for(d in l)if(g=l[d],S=n[d],l.hasOwnProperty(d)&&g!==S&&(g!=null||S!=null))switch(d){case"selected":g!==S&&(Te=!0),e.selected=g&&typeof g!="function"&&typeof g!="symbol";break;default:De(e,t,d,g,l,S)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var q in n)g=n[q],n.hasOwnProperty(q)&&g!=null&&!l.hasOwnProperty(q)&&De(e,t,q,null,l,g);for(y in l)if(g=l[y],S=n[y],l.hasOwnProperty(y)&&g!==S&&(g!=null||S!=null))switch(y){case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(r(137,t));break;default:De(e,t,y,g,l,S)}return;default:if(vu(t)){for(var oe in n)g=n[oe],n.hasOwnProperty(oe)&&g!==void 0&&!l.hasOwnProperty(oe)&&xs(e,t,oe,void 0,l,g);for(N in l)g=l[N],S=n[N],!l.hasOwnProperty(N)||g===S||g===void 0&&S===void 0||xs(e,t,N,g,l,S);return}}for(var x in n)g=n[x],n.hasOwnProperty(x)&&g!=null&&!l.hasOwnProperty(x)&&De(e,t,x,null,l,g);for(M in l)g=l[M],S=n[M],!l.hasOwnProperty(M)||g===S||g==null&&S==null||De(e,t,M,g,l,S)}function Bm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Lg(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),l=0;l<n.length;l++){var a=n[l],i=a.transferSize,u=a.initiatorType,c=a.duration;if(i&&c&&Bm(u)){for(u=0,c=a.responseEnd,l+=1;l<n.length;l++){var d=n[l],y=d.startTime;if(y>c)break;var N=d.transferSize,M=d.initiatorType;N&&Bm(M)&&(d=d.responseEnd,u+=N*(d<c?1:(c-y)/(d-y)))}if(--l,t+=8*(i+u)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var ys=null,vs=null;function Ni(e){return e.nodeType===9?e:e.ownerDocument}function Um(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function km(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Hm(e,t,n,l){return n=Ni(n).createElement(e),n[at]=l,n[zt]=t,st(n,e,t),Pe(n),n}function bs(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ss=null;function qg(){var e=window.event;return e&&e.type==="popstate"?e===Ss?!1:(Ss=e,!0):(Ss=null,!1)}var Ns=typeof setTimeout=="function"?setTimeout:void 0,Gg=typeof clearTimeout=="function"?clearTimeout:void 0,Lm=typeof Promise=="function"?Promise:void 0,qm=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ns,$g=typeof queueMicrotask=="function"?queueMicrotask:typeof Lm<"u"?function(e){return Lm.resolve(null).then(e).catch(Vg)}:Ns;function Vg(e){setTimeout(function(){throw e})}function il(e){return e==="head"}function Gm(e,t){var n=t,l=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(l===0){e.removeChild(a),Da(t);return}l--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")l++;else if(n==="html")Es(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Es(n);for(var i=n.firstChild;i;){var u=i.nextSibling,c=i.nodeName;i[qa]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||n.removeChild(i),i=u}}else n==="body"&&Es(e.ownerDocument.body);n=a}while(n);Da(t)}function $m(e,t){var n=e;e=0;do{var l=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=l}while(n)}function Vm(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var l=1;else for(var a=l=0;a<t.length;a++){var i=t[a];0<i.width&&0<i.height&&l++}l===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function Ym(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Yg(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function zs(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return Yg(t,n,e)}function Qg(e){return e.documentElement.clientHeight}function Xg(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Zg(e,t,n,l,a,i,u,c,d){var y=t.nodeType===9?t:t.ownerDocument;try{var N=y.startViewTransition({update:function(){var g=y.defaultView,S=g.navigation&&g.navigation.transition,O=y.fonts.status;l();var q=[];if(O==="loaded"&&(Qg(y),y.fonts.status==="loading"&&q.push(y.fonts.ready)),O=q.length,e!==null)for(var oe=e.suspenseyImages,x=0,m=0;m<oe.length;m++){var v=oe[m];if(!v.complete){var T=v.getBoundingClientRect();if(0<T.bottom&&0<T.right&&T.top<g.innerHeight&&T.left<g.innerWidth){if(x+=d0(v),x>tu){q.length=O;break}v=new Promise(Xg.bind(v)),q.push(v)}}}if(0<q.length)return g=Promise.race([Promise.all(q),new Promise(function(H){return setTimeout(H,500)})]).then(a,a),(S?Promise.allSettled([S.finished,g]):g).then(i,i);if(a(),S)return S.finished.then(i,i);i()},types:n});y.__reactViewTransition=N;var M=[];return N.ready.then(function(){for(var g=y.documentElement.getAnimations({subtree:!0}),S=0;S<g.length;S++){var O=g[S],q=O.effect,oe=q.pseudoElement;if(oe!=null&&oe.startsWith("::view-transition")){M.push(O),O=q.getKeyframes();for(var x=oe=void 0,m=!0,v=0;v<O.length;v++){var T=O[v],H=T.width;if(oe===void 0)oe=H;else if(oe!==H){m=!1;break}if(H=T.height,x===void 0)x=H;else if(x!==H){m=!1;break}delete T.width,delete T.height,T.transform==="none"&&delete T.transform}m&&oe!==void 0&&x!==void 0&&(q.setKeyframes(O),m=getComputedStyle(q.target,q.pseudoElement),m.width!==oe||m.height!==x)&&(m=O[0],m.width=oe,m.height=x,m=O[O.length-1],m.width=oe,m.height=x,q.setKeyframes(O))}}u()},function(g){y.__reactViewTransition===N&&(y.__reactViewTransition=null);try{if(typeof g=="object"&&g!==null)switch(g.name){case"InvalidStateError":(g.message==="View transition was skipped because document visibility state is hidden."||g.message==="Skipping view transition because document visibility state has become hidden."||g.message==="Skipping view transition because viewport size changed."||g.message==="Transition was aborted because of invalid state")&&(g=null)}g!==null&&d(g)}finally{l(),a(),u()}}),N.finished.finally(function(){for(var g=0;g<M.length;g++)M[g].cancel();y.__reactViewTransition===N&&(y.__reactViewTransition=null),c()}),N}catch{return l(),a(),u(),null}}function kl(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}kl.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:W({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},kl.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),l=[],a=0;a<n.length;a++){var i=n[a].effect;i!==null&&i.target===e&&i.pseudoElement===t&&l.push(n[a])}return l},kl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Qm(e){return{name:e,group:new kl("group",e),imagePair:new kl("image-pair",e),old:new kl("old",e),new:new kl("new",e)}}function Ht(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ht.prototype.addEventListener=function(e,t,n){var l=null,a=null;if(!(n!=null&&typeof n!="boolean"&&(l=n.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(Zm(i,e,t,n)===-1){var u=this,c=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(c=function(d){u.removeEventListener(e,t,n),typeof t=="function"?t.call(this,d):t.handleEvent(d)}),l!==null&&(a=u.removeEventListener.bind(u,e,t,n),l.addEventListener("abort",a,{once:!0}),a=l.removeEventListener.bind(l,"abort",a)),l=za(n),i.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:c,cleanup:a}),p(this._fragmentFiber.child,!1,Ig,e,c,l)}this._eventListeners=i}};function Ig(e,t,n,l){return k(e).addEventListener(t,n,l),!1}Ht.prototype.removeEventListener=function(e,t,n){var l=this._eventListeners;if(l!==null&&(t=Zm(l,e,t,n),t!==-1)){var a=l[t];n=a.attachedListener;var i=a.cleanup;a=za(a.optionsOrUseCapture),p(this._fragmentFiber.child,!1,Kg,e,n,a),l.splice(t,1),i!==null&&i()}};function Kg(e,t,n,l){return k(e).removeEventListener(t,n,l),!1}function za(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Xm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Zm(e,t,n,l){if(e.length===0)return-1;l=Xm(l);for(var a=0;a<e.length;a++){var i=e[a];if(i.type===t&&i.listener===n&&Xm(i.optionsOrUseCapture)===l)return a}return-1}Ht.prototype.dispatchEvent=function(e){var t=A(this._fragmentFiber);if(t===null)return!0;t=k(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var l=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var a=0;a<n.length;a++){var i=n[a];l.addEventListener(i.type,i.attachedListener,za(i.optionsOrUseCapture))}if(t.appendChild(l),e=l.dispatchEvent(e),n)for(a=0;a<n.length;a++)i=n[a],l.removeEventListener(i.type,i.attachedListener,za(i.optionsOrUseCapture));return t.removeChild(l),e}return t.dispatchEvent(e)},Ht.prototype.focus=function(e){p(this._fragmentFiber.child,!0,Im,e,void 0,void 0)};function Im(e,t){return e.tag===6?!1:(e=k(e),ux(e,t))}Ht.prototype.focusLast=function(e){var t=[];p(this._fragmentFiber.child,!0,Ts,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Im(t[n],e);n--);};function Ts(e,t){return t.push(e),!1}Ht.prototype.blur=function(){var e=A(this._fragmentFiber);e!==null&&(e=k(e),e=Ni(e).activeElement,e!==null&&p(this._fragmentFiber.child,!1,Jg,e,void 0,void 0))};function Jg(e,t){return e.tag===6?!1:(e=k(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Ht.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),p(this._fragmentFiber.child,!1,Fg,e,void 0,void 0)};function Fg(e,t){return e.tag===6||(e=k(e),t.observe(e)),!1}Ht.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),p(this._fragmentFiber.child,!1,Wg,e,void 0,void 0);for(var n=t=0;n<un.length;n++){var l=un[n];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):un[t++]=l}un.length=t}};function Wg(e,t){return e.tag===6||(e=k(e),t.unobserve(e)),!1}var un=[],Ms=!1;function Pg(e,t,n){un.push({fragmentInstance:e,observer:t,instance:n}),Ms||(Ms=!0,cx(function(){Ms=!1;var l=un;un=[];for(var a=0;a<l.length;a++){var i=l[a];i.observer.unobserve(i.instance)}}))}Ht.prototype.getClientRects=function(){var e=[];return p(this._fragmentFiber.child,!1,ex,e,void 0,void 0),e};function ex(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=k(e),t.push.apply(t,e.getClientRects());return!1}Ht.prototype.getRootNode=function(e){var t=A(this._fragmentFiber);return t===null?this:k(t).getRootNode(e)},Ht.prototype.compareDocumentPosition=function(e){var t=A(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];p(this._fragmentFiber.child,!1,Ts,n,void 0,void 0);var l=k(t);if(n.length===0){if(n=l,J(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var a=l=n.compareDocumentPosition(e);return n===e?a=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=I(t)[1],n===null?a=Node.DOCUMENT_POSITION_PRECEDING:(e=k(n).compareDocumentPosition(e),a=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=k(n[0]),a=k(n[n.length-1]);var i=J(this._fragmentFiber)?t.parentElement:l;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=i.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=t.compareDocumentPosition(e),c=a.compareDocumentPosition(e),d=u&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=l&&i&&u&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,t=l&&t===e||i&&a===e||d||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&t===e||!i&&a===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||tx(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function tx(e,t,n,l,a){var i=gl(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===t||i.alternate===t)){n=!0;break e}i=i.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=a.ownerDocument,a===i||a===i.documentElement||a===i.body;e:{for(i=t,t=A(t);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==t&&i.alternate!==t)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!i)&&!(t=i===n)&&(t=lt(n,i,Be),t===null?t=!1:(p(t,!0,E,i,n),i=w,w=null,t=i!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!i)&&!(t=i===l)&&(t=lt(l,i,Be),t===null?t=!1:(p(t,!0,re,i,l),i=w,L=w=null,t=i!==null)),t):!1}function Km(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ht.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(r(566));var t=[];p(this._fragmentFiber.child,!1,Ts,t,void 0,void 0);var n=e!==!1;if(t.length===0){var l=I(this._fragmentFiber);if(l=n?l[1]||l[0]||A(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=k(l),Km(e,n);return}if(l=k(l),l.nodeType!==9){if(l.nodeType===11){n="host"in l?l.host:null,n!==null&&n.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=n?t.length-1:0;l!==(n?-1:t.length);){var a=t[l];a.tag===6?(a=k(a),Km(a,n)):k(a).scrollIntoView(e),l+=n?-1:1}};function nx(e,t){return e=k(e),Jm(e,t),!1}function Jm(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Fm(e,t){var n=t._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];e.addEventListener(a.type,a.attachedListener,za(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(i){for(var u=0,c=0;c<un.length;c++){var d=un[c];(d.fragmentInstance!==t||d.observer!==i||d.instance!==e)&&(un[u++]=d)}un.length=u,i.observe(e)}),Jm(e,t))}function lx(e,t){var n=t._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];e.removeEventListener(a.type,a.attachedListener,za(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(i){typeof i.rootMargin=="string"?Pg(t,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function js(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":js(n),$i(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function ax(e,t,n,l){for(;e.nodeType===1;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[qa])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Jt(e.nextSibling),e===null)break}return null}function ix(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Jt(e.nextSibling),e===null))return null;return e}function Wm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Jt(e.nextSibling),e===null))return null;return e}function Cs(e){return e.data==="$?"||e.data==="$~"}function ws(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function ox(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var l=function(){t(),n.removeEventListener("DOMContentLoaded",l)};n.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Jt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Ds=null;function Pm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Jt(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function e0(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function ux(e,t){function n(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return l}function cx(e){qm(function(){qm(function(t){return e(t)})})}function t0(e,t,n){switch(t=Ni(n),e){case"html":if(e=t.documentElement,!e)throw Error(r(452));return e;case"head":if(e=t.head,!e)throw Error(r(453));return e;case"body":if(e=t.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function n0(e,t,n){for(var l in n){var a=n[l];n.hasOwnProperty(l)&&a!=null&&De(e,t,l,null,kg,a)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===rn&&(e.onclick=null),$i(e)}function Es(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);$i(e)}var Ft=new Map,l0=new Set;function zi(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Un=ne.d;ne.d={f:sx,r:rx,D:dx,C:fx,L:mx,m:hx,X:gx,S:px,M:xx};function sx(){var e=Un.f(),t=Xo();return e||t}function rx(e){var t=$l(e);t!==null&&t.tag===5&&t.type==="form"?af(t):Un.r(e)}var Ta=typeof document>"u"?null:document;function a0(e,t,n){var l=Ta;if(l&&typeof t=="string"&&t){var a=Vt(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),l0.has(a)||(l0.add(a),e={rel:e,crossOrigin:n,href:t},l.querySelector(a)===null&&(t=l.createElement("link"),st(t,"link",e),Pe(t),l.head.appendChild(t)))}}function dx(e){Un.D(e),a0("dns-prefetch",e,null)}function fx(e,t){Un.C(e,t),a0("preconnect",e,t)}function mx(e,t,n){Un.L(e,t,n);var l=Ta;if(l&&e&&t){var a='link[rel="preload"][as="'+Vt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+Vt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+Vt(n.imageSizes)+'"]')):a+='[href="'+Vt(e)+'"]';var i=a;switch(t){case"style":i=Ma(e);break;case"script":i=ja(e)}if(!(Ft.has(i)||(e=W({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Ft.set(i,e),l.querySelector(a)!==null||t==="style"&&l.querySelector(Ti(i))||t==="script"&&l.querySelector(Mi(i))))){var u=l.createElement("link");st(u,"link",e),t==="style"&&(u[Gi]=!0,u.onload=u.onerror=function(){gr(u)}),Pe(u),l.head.appendChild(u)}}}function hx(e,t){Un.m(e,t);var n=Ta;if(n&&e){var l=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+Vt(l)+'"][href="'+Vt(e)+'"]',i=a;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=ja(e)}if(!Ft.has(i)&&(e=W({rel:"modulepreload",href:e},t),Ft.set(i,e),n.querySelector(a)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Mi(i)))return}l=n.createElement("link"),st(l,"link",e),Pe(l),n.head.appendChild(l)}}}function px(e,t,n){Un.S(e,t,n);var l=Ta;if(l&&e){var a=Vl(l).hoistableStyles,i=Ma(e);t=t||"default";var u=a.get(i);if(!u){var c={loading:0,preload:null};if(u=l.querySelector(Ti(i)))c.loading=5;else{e=W({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Ft.get(i))&&As(e,n);var d=u=l.createElement("link");Pe(d),st(d,"link",e),d._p=new Promise(function(y,N){d.onload=y,d.onerror=N}),d.addEventListener("load",function(){c.loading|=1}),d.addEventListener("error",function(){c.loading|=2}),c.loading|=4,Po(u,t,l)}u={type:"stylesheet",instance:u,count:1,state:c},a.set(i,u)}}}function gx(e,t){Un.X(e,t);var n=Ta;if(n&&e){var l=Vl(n).hoistableScripts,a=ja(e),i=l.get(a);i||(i=n.querySelector(Mi(a)),i||(e=W({src:e,async:!0},t),(t=Ft.get(a))&&_s(e,t),i=n.createElement("script"),Pe(i),st(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(a,i))}}function xx(e,t){Un.M(e,t);var n=Ta;if(n&&e){var l=Vl(n).hoistableScripts,a=ja(e),i=l.get(a);i||(i=n.querySelector(Mi(a)),i||(e=W({src:e,async:!0,type:"module"},t),(t=Ft.get(a))&&_s(e,t),i=n.createElement("script"),Pe(i),st(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(a,i))}}function i0(e,t,n,l){var a=(a=Wt.current)?zi(a):null;if(!a)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Ma(n.href),t=Vl(a).hoistableStyles,l=t.get(n),l||(l={type:"style",instance:null,count:0,state:null},t.set(n,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Ma(n.href);var i=Vl(a).hoistableStyles,u=i.get(e);if(u||(a=a.ownerDocument||a,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,u),(i=a.querySelector(Ti(e)))?i._p||(u.instance=i,u.state.loading=5):(i=Ft.get(e),i||(i={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ft.set(e,i)),yx(a,e,i,u.state))),t&&l===null)throw Error(r(528,""));return u}if(t&&l!==null)throw Error(r(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=ja(n),t=Vl(a).hoistableScripts,l=t.get(n),l||(l={type:"script",instance:null,count:0,state:null},t.set(n,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function Ma(e){return'href="'+Vt(e)+'"'}function Ti(e){return'link[rel="stylesheet"]['+e+"]"}function o0(e){return W({},e,{"data-precedence":e.precedence,precedence:null})}function yx(e,t,n,l){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Gi]!==!0){l.loading=1;return}}else t=e.createElement("link"),t[Gi]=!0,t.onload=t.onerror=gr.bind(null,t),st(t,"link",n),Pe(t),e.head.appendChild(t);l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2})}function ja(e){return'[src="'+Vt(e)+'"]'}function Mi(e){return"script[async]"+e}function u0(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+Vt(n.href)+'"]');if(l)return t.instance=l,Pe(l),l;var a=W({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),Pe(l),st(l,"style",a),Po(l,n.precedence,e),t.instance=l;case"stylesheet":a=Ma(n.href);var i=e.querySelector(Ti(a));if(i)return t.state.loading|=4,t.instance=i,Pe(i),i;l=o0(n),(a=Ft.get(a))&&As(l,a),i=(e.ownerDocument||e).createElement("link"),Pe(i);var u=i;return u._p=new Promise(function(c,d){u.onload=c,u.onerror=d}),st(i,"link",l),t.state.loading|=4,Po(i,n.precedence,e),t.instance=i;case"script":return i=ja(n.src),(a=e.querySelector(Mi(i)))?(t.instance=a,Pe(a),a):(l=n,(a=Ft.get(i))&&(l=W({},n),_s(l,a)),e=e.ownerDocument||e,a=e.createElement("script"),Pe(a),st(a,"link",l),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(r(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,Po(l,n.precedence,e));return t.instance}function Po(e,t,n){for(var l=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=l.length?l[l.length-1]:null,i=a,u=0;u<l.length;u++){var c=l[u];if(c.dataset.precedence===t)i=c;else if(i!==a)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function As(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function _s(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var eu=null;function c0(e,t,n){if(eu===null){var l=new Map,a=eu=new Map;a.set(n,l)}else a=eu,l=a.get(n),l||(l=new Map,a.set(n,l));if(l.has(e))return l;for(l.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var i=n[a];if(!(i[qa]||i[at]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(t)||"";u=e+u;var c=l.get(u);c?c.push(i):l.set(u,[i])}}return l}function Os(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function vx(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function s0(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function r0(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function d0(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function f0(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=d0(t),e.suspenseyImages.push(t)),e=Nx.bind(e),t.decode().then(e,e))}function bx(e,t,n,l){if(n.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var a=Ma(l.href),i=t.querySelector(Ti(a));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=ji.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=i,Pe(i);return}i=t.ownerDocument||t,l=o0(l),(a=Ft.get(a))&&As(l,a),i=i.createElement("link"),Pe(i);var u=i;u._p=new Promise(function(c,d){u.onload=c,u.onerror=d}),st(i,"link",l),n.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=ji.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var tu=0;function Sx(e,t){return e.stylesheets&&e.count===0&&lu(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var l=setTimeout(function(){if(e.stylesheets&&lu(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&tu===0&&(tu=62500*Lg());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&lu(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>tu?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(a)}}:null}function m0(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)lu(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function ji(){this.count--,m0(this)}function Nx(){this.imgCount--,m0(this)}var nu=null;function lu(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,nu=new Map,t.forEach(zx,e),nu=null,ji.call(e))}function zx(e,t){if(!(t.state.loading&4)){var n=nu.get(e);if(n)var l=n.get(null);else{n=new Map,nu.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<a.length;i++){var u=a[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(n.set(u.dataset.precedence,u),l=u)}l&&n.set(null,l)}a=t.instance,u=a.getAttribute("data-precedence"),i=n.get(u)||l,i===l&&n.set(null,a),n.set(u,a),this.count++,l=ji.bind(this),a.addEventListener("load",l),a.addEventListener("error",l),i?i.parentNode.insertBefore(a,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var Ca={$$typeof:Ve,Provider:null,Consumer:null,_currentValue:Dt,_currentValue2:Dt,_threadCount:0};function Tx(e,t,n,l,a,i,u,c,d){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=mu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=mu(0),this.hiddenUpdates=mu(null),this.identifierPrefix=l,this.onUncaughtError=a,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=d,this.transitionTypes=null,this.incompleteTransitions=new Map}function h0(e,t,n,l,a,i,u,c,d,y,N,M){return e=new Tx(e,t,n,u,d,y,N,M,c),t=1,i===!0&&(t|=24),i=Tt(3,null,null,t),e.current=i,i.stateNode=e,t=Iu(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:l,isDehydrated:n,cache:t},Wu(i),e}function p0(e){return e?(e=Pl,e):Pl}function g0(e,t,n,l,a,i){a=p0(a),l.context===null?l.context=a:l.pendingContext=a,l=Zn(t),l.payload={element:n},i=i===void 0?null:i,i!==null&&(l.callback=i),n=In(e,l,t),n!==null&&(wt(n,e,t),li(n,e,t))}function x0(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Rs(e,t){x0(e,t),(e=e.alternate)&&x0(e,t)}function y0(e){if(e.tag===13||e.tag===31){var t=bl(e,67108864);t!==null&&wt(t,e,67108864),Rs(e,67108864)}}function v0(e){if(e.tag===13||e.tag===31){var t=kt();t=hu(t);var n=bl(e,t);n!==null&&wt(n,e,t),Rs(e,t)}}var wa=!0;function Mx(e,t,n,l){var a=V.T;V.T=null;var i=ne.p;try{ne.p=2,Bs(e,t,n,l)}finally{ne.p=i,V.T=a}}function jx(e,t,n,l){var a=V.T;V.T=null;var i=ne.p;try{ne.p=8,Bs(e,t,n,l)}finally{ne.p=i,V.T=a}}function Bs(e,t,n,l){if(wa){var a=Us(l);if(a===null)gs(e,t,l,au,n),S0(e,l);else if(wx(a,e,t,n,l))l.stopPropagation();else if(S0(e,l),t&4&&-1<Cx.indexOf(e)){for(;a!==null;){var i=$l(a);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=pl(i.pendingLanes);if(u!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var d=1<<31-Et(u);c.entanglements[1]|=d,u&=~d}bn(i),(Me&6)===0&&(Vo=mt()+500,vi(0))}}break;case 31:case 13:c=bl(i,2),c!==null&&wt(c,i,2),Xo(),Rs(i,2)}if(i=Us(l),i===null&&gs(e,t,l,au,n),i===a)break;a=i}a!==null&&l.stopPropagation()}else gs(e,t,l,null,n)}}function Us(e){return e=Su(e),ks(e)}var au=null;function ks(e){if(au=null,e=gl(e),e!==null){var t=D(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=K(t),e!==null)return e;e=null}else if(n===31){if(e=te(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return au=e,null}function b0(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(z()){case B:return 2;case Q:return 8;case xe:case Ge:return 32;case $t:return 268435456;default:return 32}default:return 32}}var Hs=!1,ol=null,ul=null,cl=null,Ci=new Map,wi=new Map,sl=[],Cx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function S0(e,t){switch(e){case"focusin":case"focusout":ol=null;break;case"dragenter":case"dragleave":ul=null;break;case"mouseover":case"mouseout":cl=null;break;case"pointerover":case"pointerout":Ci.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":wi.delete(t.pointerId)}}function Di(e,t,n,l,a,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:l,nativeEvent:i,targetContainers:[a]},t!==null&&(t=$l(t),t!==null&&y0(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function wx(e,t,n,l,a){switch(t){case"focusin":return ol=Di(ol,e,t,n,l,a),!0;case"dragenter":return ul=Di(ul,e,t,n,l,a),!0;case"mouseover":return cl=Di(cl,e,t,n,l,a),!0;case"pointerover":var i=a.pointerId;return Ci.set(i,Di(Ci.get(i)||null,e,t,n,l,a)),!0;case"gotpointercapture":return i=a.pointerId,wi.set(i,Di(wi.get(i)||null,e,t,n,l,a)),!0}return!1}function N0(e){var t=gl(e.target);if(t!==null){var n=D(t);if(n!==null){if(t=n.tag,t===13){if(t=K(n),t!==null){e.blockedOn=t,mr(e.priority,function(){v0(n)});return}}else if(t===31){if(t=te(n),t!==null){e.blockedOn=t,mr(e.priority,function(){v0(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function iu(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Us(e.nativeEvent);if(n===null){n=e.nativeEvent;var l=new n.constructor(n.type,n);bu=l,n.target.dispatchEvent(l),bu=null}else return t=$l(n),t!==null&&y0(t),e.blockedOn=n,!1;t.shift()}return!0}function z0(e,t,n){iu(e)&&n.delete(t)}function Dx(){Hs=!1,ol!==null&&iu(ol)&&(ol=null),ul!==null&&iu(ul)&&(ul=null),cl!==null&&iu(cl)&&(cl=null),Ci.forEach(z0),wi.forEach(z0)}function ou(e,t){e.blockedOn===t&&(e.blockedOn=null,Hs||(Hs=!0,f.unstable_scheduleCallback(f.unstable_NormalPriority,Dx)))}var uu=null;function T0(e){uu!==e&&(uu=e,f.unstable_scheduleCallback(f.unstable_NormalPriority,function(){uu===e&&(uu=null);for(var t=0;t<e.length;t+=3){var n=e[t],l=e[t+1],a=e[t+2];if(typeof l!="function"){if(ks(l||n)===null)continue;break}var i=$l(n);i!==null&&(e.splice(t,3),t-=3,vc(i,{pending:!0,data:a,method:n.method,action:l},l,a))}}))}function Da(e){function t(d){return ou(d,e)}ol!==null&&ou(ol,e),ul!==null&&ou(ul,e),cl!==null&&ou(cl,e),Ci.forEach(t),wi.forEach(t);for(var n=0;n<sl.length;n++){var l=sl[n];l.blockedOn===e&&(l.blockedOn=null)}for(;0<sl.length&&(n=sl[0],n.blockedOn===null);)N0(n),n.blockedOn===null&&sl.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(l=0;l<n.length;l+=3){var a=n[l],i=n[l+1],u=a[zt]||null;if(typeof i=="function")u||T0(n);else if(u){var c=null;if(i&&i.hasAttribute("formAction")){if(a=i,u=i[zt]||null)c=u.formAction;else if(ks(a)!==null)continue}else c=u.action;typeof c=="function"?n[l+1]=c:(n.splice(l,3),l-=3),T0(n)}}}function M0(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return a=u})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),l||setTimeout(n,20)}function n(){if(!l&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function Ls(e){this._internalRoot=e}cu.prototype.render=Ls.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(r(409));var n=t.current,l=kt();g0(n,l,e,t,null,null)},cu.prototype.unmount=Ls.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;g0(e.current,2,null,e,null,null),Xo(),t[Gl]=null}};function cu(e){this._internalRoot=e}cu.prototype.unstable_scheduleHydration=function(e){if(e){var t=fr();e={blockedOn:null,target:e,priority:t};for(var n=0;n<sl.length&&t!==0&&t<sl[n].priority;n++);sl.splice(n,0,e),n===0&&N0(e)}};var j0=b.version;if(j0!=="19.3.1")throw Error(r(527,j0,"19.3.1"));ne.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=$(t),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var Ex={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:V,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var su=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!su.isDisabled&&su.supportsFiber)try{sn=su.inject(Ex),We=su}catch{}}return Ai.createRoot=function(e,t){if(!j(e))throw Error(r(299));var n=!1,l="",a=pf,i=gf,u=xf;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),t=h0(e,1,!1,null,null,n,l,null,a,i,u,M0),e[Gl]=t.current,ps(e),new Ls(t)},Ai.hydrateRoot=function(e,t,n){if(!j(e))throw Error(r(299));var l=!1,a="",i=pf,u=gf,c=xf,d=null;return n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(i=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(c=n.onRecoverableError),n.formState!==void 0&&(d=n.formState)),t=h0(e,1,!0,t,n??null,l,a,d,i,u,c,M0),t.context=p0(null),n=t.current,l=kt(),l=hu(l),a=Zn(l),a.callback=null,In(n,a,l),n=l,t.current.lanes=n,La(t,n),bn(t),e[Gl]=t.current,ps(e),new cu(t)},Ai.version="19.3.1",Ai}var U0;function qx(){if(U0)return $s.exports;U0=1;function f(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f)}catch(b){console.error(b)}}return f(),$s.exports=Lx(),$s.exports}var Gx=qx();const $x=f=>(f.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function Vx(f,b,s=[]){if(b==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:$x(f),size:24,node:b,...s.length>0?{aliases:s}:{}}}const Yx=f=>{let b="",s=!1;for(const r of f){if(r==="-"||r==="_"||r<=" "){s=b.length>0;continue}b.length===0?b+=r.toLowerCase():b+=s?r.toUpperCase():r,s=!1}return b},Qx=f=>{const b=Yx(f);return b.charAt(0).toUpperCase()+b.slice(1)},Js=(...f)=>{const b=new Set;for(const s of f)if(typeof s=="string")for(const r of s.split(/\s+/))r&&b.add(r);return[...b].join(" ")},Ea={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function Xs(f){return f!=null}function Xx(f,b={}){var A,J;const s=b.attributeNames??{},r=I=>s[I]??I,j=f.size??f.width??Ea.width,D=f.size??f.height??Ea.height,K=((A=f.aliases)==null?void 0:A.filter(I=>typeof I=="string"&&I.trim()!=="").map(I=>`lucide-${I}`))??[],te=[...f.name?[`lucide-${f.name}`]:[],...K],G=((J=b.className)==null?void 0:J.split(" ").filter(Boolean))??[],$=b.includeDefaultClasses===!1?Js(...G):Js("lucide",...te,...G);let _=b.strokeWidth??Ea["stroke-width"];if(b.absoluteStrokeWidth){const I=Number(_)*Number(f.size??f.width??Ea.width)/Number(b.size??b.width??Ea.width);Number.isFinite(I)&&(_=I)}return["svg",{...Object.entries(Ea).reduce((I,[se,k])=>(I[r(se)]=k,I),{}),..."color"in b&&b.color&&{[r("stroke")]:b.color},..."size"in b&&Xs(b.size)&&{[r("width")]:b.size,[r("height")]:b.size},..."width"in b&&Xs(b.width)&&{[r("width")]:b.width},..."height"in b&&Xs(b.height)&&{[r("height")]:b.height},[r("stroke-width")]:_,...$&&{[r("class")]:$},[r("viewBox")]:`0 0 ${j} ${D}`,...b.hasA11yProp===!1?{[r("aria-hidden")]:"true"}:{},..."attributes"in b&&b.attributes},f.node.map(I=>{const[se,k,w]=I,L=b.nonScalingStroke?{[r("vector-effect")]:"non-scaling-stroke",...k}:k;return w?[se,L,w]:[se,L]})]}function Zx(f,b={}){return Xx(f,{...b,attributeNames:{...b.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const Ix=f=>{if(f==null||typeof f!="object")return!1;for(const b in f)if(Object.prototype.hasOwnProperty.call(f,b)&&(b.startsWith("aria-")||b==="role"||b==="title")&&f[b]!=null)return!0;return!1},Kx=U.createContext({}),Jx=()=>U.useContext(Kx),Fx=U.forwardRef(({color:f,size:b,width:s,height:r,strokeWidth:j,absoluteStrokeWidth:D,nonScalingStroke:K,className:te="",children:G,iconNode:$=[],icon:_={node:$,aliases:[],size:24},...p},A)=>{const{size:J=24,strokeWidth:I=2,absoluteStrokeWidth:se=!1,nonScalingStroke:k=!1,color:w="currentColor",className:L=""}=Jx()??{},E=!!G||Ix(p),[re,Be,lt=[]]=Zx(_,{color:f??w,width:s??b??J,height:r??b??J,strokeWidth:j??I,absoluteStrokeWidth:D??se,nonScalingStroke:K??k,className:Js(L,te),hasA11yProp:E,attributes:p});return U.createElement(re,{ref:A,...Be},[...lt.map(([W,ue])=>U.createElement(W,ue)),...Array.isArray(G)?G:[G]])});function le(f,b=[],s=[]){const r=typeof f=="string"?Vx(f,b,s):f,j=U.forwardRef(({className:D,...K},te)=>U.createElement(Fx,{ref:te,icon:r,className:D,...K}));return r.name&&(j.displayName=Qx(r.name)),j}const $0={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};$0.node;const Wx=le($0),V0={name:"bell",size:24,node:[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]]};V0.node;const Px=le(V0),Y0={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};Y0.node;const Aa=le(Y0),Q0={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};Q0.node;const e1=le(Q0),X0={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};X0.node;const t1=le(X0),Z0={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};Z0.node;const ru=le(Z0),I0={name:"circle-check",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16 9-5.5 5.5L8 12",key:"xofnsj"}]],aliases:["check-circle-2"]};I0.node;const n1=le(I0),K0={name:"cloud-upload",size:24,node:[["path",{d:"M12 13v8",key:"1l5pq0"}],["path",{d:"M5 16.75A7 7 0 1115.71 9h1.79a4.5 4.5 0 011.5 8.742",key:"3yx0o9"}],["path",{d:"m9 16 3-3 3 3",key:"1idcnm"}]],aliases:["upload-cloud"]};K0.node;const l1=le(K0),J0={name:"code-xml",size:24,node:[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],aliases:["code-2"]};J0.node;const a1=le(J0),F0={name:"contrast",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 18a6 6 0 0 0 0-12v12z",key:"j4l70d"}]]};F0.node;const i1=le(F0),W0={name:"copy",size:24,node:[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]};W0.node;const Oi=le(W0),P0={name:"cpu",size:24,node:[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]]};P0.node;const o1=le(P0),eh={name:"eye-off",size:24,node:[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]};eh.node;const u1=le(eh),th={name:"eye",size:24,node:[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};th.node;const nh=le(th),lh={name:"file-text",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]};lh.node;const Zs=le(lh),ah={name:"folder-open",size:24,node:[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]};ah.node;const k0=le(ah),ih={name:"folder-plus",size:24,node:[["path",{d:"M12 10v6",key:"1bos4e"}],["path",{d:"M9 13h6",key:"1uhe8q"}],["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]]};ih.node;const c1=le(ih),oh={name:"folder",size:24,node:[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]]};oh.node;const s1=le(oh),uh={name:"grid-3x3",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]],aliases:["grid","grid-3-x-3"]};uh.node;const r1=le(uh),ch={name:"image",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]};ch.node;const Is=le(ch),sh={name:"key-round",size:24,node:[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]]};sh.node;const rh=le(sh),dh={name:"layers",size:24,node:[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],aliases:["layers-3"]};dh.node;const d1=le(dh),fh={name:"list",size:24,node:[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]]};fh.node;const f1=le(fh),mh={name:"lock",size:24,node:[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]};mh.node;const m1=le(mh),hh={name:"mail",size:24,node:[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]]};hh.node;const h1=le(hh),ph={name:"maximize-2",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]]};ph.node;const p1=le(ph),gh={name:"monitor",size:24,node:[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]};gh.node;const er=le(gh),xh={name:"moon",size:24,node:[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]]};xh.node;const tr=le(xh),yh={name:"panel-right-close",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M15 3v18",key:"14nvp0"}],["path",{d:"m8 9 3 3-3 3",key:"12hl5m"}]]};yh.node;const g1=le(yh),vh={name:"panel-right-open",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M15 3v18",key:"14nvp0"}],["path",{d:"m10 15-3-3 3-3",key:"1pgupc"}]]};vh.node;const x1=le(vh),bh={name:"pen-line",size:24,node:[["path",{d:"M13 21h8",key:"1jsn5i"}],["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}]],aliases:["edit-3"]};bh.node;const y1=le(bh),Sh={name:"refresh-cw",size:24,node:[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]};Sh.node;const nr=le(Sh),Nh={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};Nh.node;const v1=le(Nh),zh={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]]};zh.node;const lr=le(zh),Th={name:"send",size:24,node:[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]};Th.node;const b1=le(Th),Mh={name:"shield-check",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]};Mh.node;const S1=le(Mh),jh={name:"shopping-cart",size:24,node:[["path",{d:"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18",key:"uebgi3"}],["path",{d:"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25",key:"1j7c9p"}],["circle",{cx:"18",cy:"20",r:"2",key:"t9985n"}],["circle",{cx:"8",cy:"20",r:"2",key:"ckkr5m"}]]};jh.node;const N1=le(jh),Ch={name:"sliders-horizontal",size:24,node:[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]]};Ch.node;const z1=le(Ch),wh={name:"smartphone",size:24,node:[["rect",{x:"6",y:"2",width:"12",height:"20",rx:"2",ry:"2",key:"681lq1"}],["path",{d:"M12 18h.01",key:"mhygvu"}]]};wh.node;const ar=le(wh),Dh={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};Dh.node;const ir=le(Dh),Eh={name:"star",size:24,node:[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]};Eh.node;const T1=le(Eh),Ah={name:"sun",size:24,node:[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]};Ah.node;const or=le(Ah),_h={name:"tablet",size:24,node:[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",ry:"2",key:"76otgf"}],["line",{x1:"12",x2:"12.01",y1:"18",y2:"18",key:"1dp563"}]]};_h.node;const Oh=le(_h),Rh={name:"trash",size:24,node:[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],aliases:["trash-2"]};Rh.node;const H0=le(Rh),Bh={name:"trending-up",size:24,node:[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]]};Bh.node;const M1=le(Bh),Uh={name:"upload",size:24,node:[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]]};Uh.node;const j1=le(Uh),kh={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};kh.node;const Hh=le(kh),Lh={name:"zap",size:24,node:[["path",{d:"M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z",key:"1v7up4"}]]};Lh.node;const C1=le(Lh),qh=[{id:"inputs",name:"Inputs & Forms",count:240,batchStart:1,batchEnd:12,description:"Accessible inputs, OTP fields, Aurax media pickers, dropzones, and multi-step controls.",iconName:"FormInput",archetypes:["Floating Label Input","OTP Verification Field","Command Search Bar","File Dropzone Upload","Dual Range Slider","Multi-Tag Chip Input","Currency & Crypto Swap Input","Date Range Picker","Color Swatch Picker","Credit Card Checkout Input","Phone Country Input","Password Strength Meter","Inline Editable Field","Rich Text Mini-Toolbar","Mention Autocomplete Input","Schedule Time Slot Picker","Toggle Switch Card","Segmented Radio Pill","Stepper Quantity Counter","API Key Masked Input","Aurax MediaGallery Picker","Dimension-Locked Dropzone","Multi-File Upload Queue","Markdown Live Editor"]},{id:"buttons",name:"Buttons & Actions",count:200,batchStart:13,batchEnd:22,description:"Micro-interaction buttons, split dropdown triggers, async loaders, and floating action bars.",iconName:"MousePointerClick",archetypes:["Primary CTA Button","Split Action Dropdown","Async Loading Button","Copy to Clipboard Pill","Floating Action Trigger","Social OAuth Button","Keyboard Shortcut Button","Magnetic Shine Button","Destructive Hold Button","Toggle Bookmark Button","Icon Morph Action","Multi-Action Button Group","Voice Record Trigger","Download Progress Button","Theme Switcher Pill","Gradient Border Button","3D Tactile Push Button","Badge Counter Action","Slide-to-Confirm Button","Command Launcher Button"]},{id:"navigation",name:"Navigation & Menus",count:200,batchStart:23,batchEnd:32,description:"Responsive top navbars, collapsible sidebars, mobile bottom docks, and command palettes.",iconName:"Compass",archetypes:["Responsive Top Navbar","Collapsible App Sidebar","Mobile Bottom Tab Bar","Breadcrumb Trail","Mega Menu Popover","Cursor Pagination Bar","Command Palette (⌘K)","Multi-Step Wizard Header","Vertical Settings Tabs","Floating MacOS Dock","Contextual Action Bar","Workspace Switcher Menu","Notification Bell Menu","Anchor Table of Contents","Filter Pill Sub-Navbar","Split Dual-Tier Header","Collapsible Tree Sidebar","Quick Jump Floating Pill","Keyboard Tab Switcher","Mobile Drawer Menu"]},{id:"cards",name:"Cards & Containers",count:200,batchStart:33,batchEnd:42,description:"Bento grid cells, SaaS pricing cards, user profile headers, and interactive media containers.",iconName:"LayoutGrid",archetypes:["Bento Feature Cell","SaaS Tier Pricing Card","Developer Profile Card","Article Preview Card","Customer Testimonial Card","Remote Job Listing Card","Live Event Ticket Card","KPI Metric Summary Card","Interactive Audio/Video Card","Project Milestone Card","Integration App Card","Changelog Release Card","Team Member Bio Card","Digital Asset Vault Card","Collapsible Accordion Card","Tour Package Media Card","Hover Reveal Case Card","Split Comparison Card","Downloadable Resource Card","Status Incident Card"]},{id:"data-display",name:"Data Display & Tables",count:200,batchStart:43,batchEnd:52,description:"Sortable data tables, kanban lanes, VS Code tree explorers, activity timelines, and code diffs.",iconName:"Table2",archetypes:["Sortable Enterprise Table","Kanban Task Column","Git Commit Timeline","Key-Value Description List","VS Code File Tree Explorer","Feature Comparison Matrix","Real-Time Audit Log","Syntax Code Block","Interactive JSON Inspector","Monthly Schedule Grid","Leaderboard Ranking List","API Endpoint Reference","Diff Viewer Block","Environment Variable Table","Webhook Delivery Log","Expandable Row Data Grid","Virtual Log Streamer","Tag Matrix Directory","Permission Role Matrix","Database Schema Card"]},{id:"charts",name:"Charts & Micro-Viz",count:160,batchStart:53,batchEnd:60,description:"SVG sparklines, radial gauges, contribution heatmaps, usage quotas, and funnel metrics.",iconName:"BarChart3",archetypes:["Revenue Area Sparkline","KPI Delta Stat Card","Circular Quota Ring","Stacked Bar Breakdown","Latency Gauge Meter","Contribution Heatmap Grid","Conversion Funnel Bar","Storage Usage Bar","Live Ticker Tape","Multi-Axis Radar Widget","Uptime Status Strip","Cohort Retention Matrix","Real-Time RPS Histogram","Donut Allocation Card","Goal Milestone Progress","Cpu & Memory Spark Strip"]},{id:"overlays",name:"Overlays & Modals",count:160,batchStart:61,batchEnd:68,description:"Confirmation dialogs, slide-over drawers, stacked toasts, context menus, and mobile sheets.",iconName:"Layers",archetypes:["Glass Modal Dialog","Slide-Over Detail Drawer","Stacked Toast Notification","Rich Profile Popover","Keyboard Shortcut Tooltip","System Announcement Banner","Destructive Confirm Modal","Right-Click Context Menu","Mobile Pull Bottom Sheet","Feature Spotlight Tour","Cookie Consent Floating Bar","Share Link Dialog","Feedback Emoji Popover","Aurax Fullscreen Media Dialog","Command Action Sheet","Inline Rename Popover"]},{id:"marketing",name:"Hero & Marketing",count:200,batchStart:69,batchEnd:78,description:"High-converting SaaS heroes, bento grids, social proof clouds, FAQs, and newsletter footers.",iconName:"Sparkles",archetypes:["SaaS Split Hero Section","3-Column Feature Grid","Bento Product Showcase","Trusted Logo Cloud","Interactive FAQ Accordion","Gradient CTA Banner","Newsletter Capture Box","Multi-Column Mega Footer","Plan Comparison Section","Founder Quote Spotlight","Stats Counter Banner","Video Demo Showcase","Integration Ecosystem Ring","Customer Story Carousel","Launch Countdown Hero","Interactive ROI Calculator","Developer CLI Hero","Open-Source GitHub Banner","Case Study Metric Strip","Sticky Announcement Bar"]},{id:"auth",name:"Auth & Onboarding",count:120,batchStart:79,batchEnd:84,description:"Passkey logins, split sign-up screens, 2FA TOTP prompts, and workspace onboarding checklists.",iconName:"ShieldCheck",archetypes:["Passkey & OAuth Login","Split Screen Sign-Up","2FA Authenticator Prompt","Magic Link Sent View","Workspace Organization Picker","Onboarding Progress Checklist","Role & Permission Selector","Invite Team Members Modal","Session Device Manager","API Token Generator Card","Password Reset Flow","SSO Domain Discovery"]},{id:"ecommerce",name:"E-Commerce UI",count:120,batchStart:85,batchEnd:90,description:"Slide-out shopping carts, variant swatches, order tracking timelines, and verified review cards.",iconName:"ShoppingBag",archetypes:["Slide-Over Shopping Cart","Product Quick-View Card","Color & Size Swatch Picker","Order Summary Checkout","Shipment Tracking Timeline","Verified Review Breakdown","Flash Promo Countdown Bar","Saved Wishlist Grid","Bundle Discount Card","Tour Booking Date & Guest Box","Currency Selector Pill","One-Click Upsell Card"]},{id:"ai-chat",name:"AI & Chat Interfaces",count:120,batchStart:91,batchEnd:96,description:"Multimodal prompt composers, streaming markdown bubbles, model switchers, and reasoning traces.",iconName:"Bot",archetypes:["Multimodal Prompt Composer","Streaming Response Bubble","LLM Model Switcher Pill","Source Citation Chip List","Token & Cost Meter","Chain-of-Thought Accordion","Voice Waveform Visualizer","Agent Tool Call Card","Diff Patch Apply Card","Prompt Template Gallery","Context Window Usage Bar","AI Artifact Split Preview"]},{id:"feedback-states",name:"Empty & Skeleton States",count:80,batchStart:97,batchEnd:100,description:"Zero-data illustrations, shimmer loading skeletons, 404 recovery blocks, and permission locks.",iconName:"Loader",archetypes:["Zero-Data Empty State","Shimmer Card Skeleton","404 Diagnostic Recovery","Scheduled Maintenance Card","RBAC Permission Locked View","Offline Reconnect Banner","Rate Limit Quota Exceeded","First-Run Setup Guide"]}],Gh=[{id:"v1",label:"Obsidian Glass",badge:"Glassmorphism",styleTone:"glass"},{id:"v2",label:"Minimal Studio",badge:"Ultra Clean",styleTone:"minimal"},{id:"v3",label:"Precision Border",badge:"1px Hairline",styleTone:"bordered"},{id:"v4",label:"Soft Elevated",badge:"Layered Shadow",styleTone:"elevated"},{id:"v5",label:"Aurora Mesh",badge:"Gradient Accent",styleTone:"gradient"},{id:"v6",label:"Neo-Brutalist",badge:"High Contrast",styleTone:"brutalist"},{id:"v7",label:"Tactile Matte",badge:"Soft Surface",styleTone:"soft"},{id:"v8",label:"Cyber Pulse",badge:"Glow Ring",styleTone:"neon"},{id:"v9",label:"Dual Split",badge:"Two-Tone Layout",styleTone:"split"},{id:"v10",label:"Micro-Interactive",badge:"Stateful Motion",styleTone:"interactive"}],Fs=(()=>{const f=[];let b=1;for(const s of qh)s.archetypes.forEach((r,j)=>{Gh.forEach((D,K)=>{const te=String(b).padStart(4,"0"),G=Math.ceil(b/20),$=(b-1)%20+1,_=`${s.id}-${r.toLowerCase().replace(/[^a-z0-9]+/g,"-")}-${D.id}`;f.push({id:_,codeId:`NV-${te}`,numericId:b,batchNumber:G,batchSlot:$,name:`${r} — ${D.label}`,category:s.id,categoryName:s.name,archetype:r,archetypeIndex:j,variant:D,variantIndex:K,description:`Batch #${G} (${$}/20) • Production-ready ${r.toLowerCase()} with ${D.label} (${D.badge}) styling, dark/light mode, and responsive container breakpoints.`,tags:[`batch-${G}`,s.name.split(" ")[0].toLowerCase(),D.styleTone,D.badge.toLowerCase(),"responsive","dark-mode"],responsiveFeatures:["Stacks vertically under 420px mobile container","Touch-friendly 44px hit targets on mobile","Adaptive typography & horizontal overflow protection"],a11yNotes:"WAI-ARIA compliant roles, keyboard focus-visible rings, and AA/AAA contrast ratios."}),b++})});return f})(),w1=Array.from({length:100},(f,b)=>{const s=b+1,r=(s-1)*20+1,j=s*20,D=Fs[r-1],K=Fs[j-1];return{batchNumber:s,codeRange:`NV-${String(r).padStart(4,"0")} – NV-${String(j).padStart(4,"0")}`,title:`Batch ${String(s).padStart(3,"0")}: ${(D==null?void 0:D.archetype)??""} & ${(K==null?void 0:K.archetype)??""}`,category:(D==null?void 0:D.category)??"inputs",categoryName:(D==null?void 0:D.categoryName)??"Inputs & Forms",handcraftedReady:s===1}}),D1=({component:f,settings:b})=>{const s=du(f,b),r=f.batchSlot,[j,D]=U.useState(""),[K,te]=U.useState(!1),[G,$]=U.useState(!1),[_,p]=U.useState(["4","8","2","9","",""]),[A,J]=U.useState(4),[I,se]=U.useState(!1),k=(w,L)=>{const E=L.replace(/[^0-9A-Za-z]/g,"").slice(-1).toUpperCase(),re=[..._];re[w]=E,p(re),E&&w<5&&J(w+1)};switch(r){case 1:return o.jsxs("div",{className:"w-full space-y-2",children:[o.jsxs("div",{className:"relative",children:[o.jsx("input",{type:"email",value:j,onFocus:()=>te(!0),onBlur:()=>te(!1),onChange:w=>D(w.target.value),placeholder:" ",className:`peer w-full px-3.5 pt-5 pb-2 text-xs border ${s.inputBg} ${s.buttonRadius} focus:outline-none focus:ring-2 ${s.accentRing}`}),o.jsx("label",{className:`absolute left-3.5 transition-all pointer-events-none ${K||j?`top-1.5 text-[10px] font-semibold ${s.accentText}`:`top-3 text-xs ${s.textMuted}`}`,children:"Work Email Address"}),o.jsx(h1,{className:`w-4 h-4 absolute right-3.5 top-3.5 ${K?s.accentText:s.textMuted}`})]}),o.jsxs("div",{className:"flex justify-between text-[10px]",children:[o.jsx("span",{className:s.textMuted,children:"NV-0001 • Glass Floating Label"}),o.jsx("span",{className:j.includes("@")?"text-emerald-400":s.textMuted,children:j.includes("@")?"✓ Valid domain":"Enter @company.com"})]})]});case 2:return o.jsxs("div",{className:"w-full space-y-2",children:[o.jsxs("div",{className:"relative border-b-2 border-zinc-700 focus-within:border-indigo-500 transition-colors pt-3 pb-1",children:[o.jsx("span",{className:`block text-[10px] uppercase tracking-wider font-semibold ${s.accentText}`,children:"Full Legal Name"}),o.jsx("input",{type:"text",value:j,onChange:w=>D(w.target.value),placeholder:"Nimuthu Sipsara",className:`w-full bg-transparent text-xs py-1 focus:outline-none ${s.textPrimary}`})]}),o.jsx("p",{className:`text-[10px] ${s.textMuted}`,children:"NV-0002 • Minimal Bottom-Border Studio Input"})]});case 3:return o.jsx("div",{className:"w-full space-y-2 pt-1",children:o.jsxs("div",{className:"relative",children:[o.jsx("span",{className:`absolute -top-2 left-3 px-1.5 text-[10px] font-medium ${s.cardBg} ${s.accentText} border ${s.surfaceSubtle} rounded`,children:"Project Slug"}),o.jsxs("div",{className:`flex items-center border ${s.inputBg} ${s.buttonRadius} overflow-hidden`,children:[o.jsx("span",{className:`px-2.5 py-2 text-xs font-mono border-r ${s.surfaceSubtle} ${s.textMuted}`,children:"nvault.dev/"}),o.jsx("input",{type:"text",value:j,onChange:w=>D(w.target.value.toLowerCase().replace(/[^a-z0-9-]/g,"")),placeholder:"my-design-system",className:"flex-1 px-2.5 py-2 text-xs font-mono bg-transparent focus:outline-none"})]})]})});case 4:return o.jsxs("div",{className:"w-full space-y-2",children:[o.jsxs("div",{className:"relative",children:[o.jsx(m1,{className:`w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 ${s.textMuted}`}),o.jsx("input",{type:G?"text":"password",value:j||"NvAULT#2026!",onChange:w=>D(w.target.value),className:`w-full pl-9 pr-9 py-2.5 text-xs border shadow-inner ${s.inputBg} ${s.buttonRadius} focus:outline-none`}),o.jsx("button",{type:"button",onClick:()=>$(!G),className:`absolute right-3 top-1/2 -translate-y-1/2 ${s.textMuted} hover:${s.textPrimary} cursor-pointer`,children:G?o.jsx(u1,{className:"w-3.5 h-3.5"}):o.jsx(nh,{className:"w-3.5 h-3.5"})})]}),o.jsxs("div",{className:"flex items-center gap-1",children:[[1,2,3,4].map(w=>o.jsx("div",{className:`h-1 flex-1 rounded-full ${w<=3?s.accentBg:"bg-zinc-700"}`},w)),o.jsx("span",{className:"text-[10px] font-mono text-emerald-400 ml-1",children:"Strong"})]})]});case 5:return o.jsx("div",{className:"w-full space-y-2",children:o.jsx("div",{className:"p-[1.5px] rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400",children:o.jsxs("div",{className:`flex items-center justify-between px-3 py-2 rounded-[10px] ${s.cardBg}`,children:[o.jsxs("div",{className:"flex-1",children:[o.jsx("div",{className:"text-[10px] font-semibold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent",children:"AI Prompt Seed"}),o.jsx("input",{type:"text",value:j,onChange:w=>D(w.target.value),placeholder:"Generate glassmorphic dashboard...",className:`w-full text-xs bg-transparent focus:outline-none ${s.textPrimary}`})]}),o.jsx(ir,{className:"w-4 h-4 text-cyan-400 shrink-0"})]})})});case 6:return o.jsxs("div",{className:"w-full space-y-1.5",children:[o.jsx("label",{className:`block text-[11px] font-black uppercase tracking-wider ${s.textPrimary}`,children:"06 // Brutalist Handle"}),o.jsxs("div",{className:"flex border-2 border-zinc-100 shadow-[3px_3px_0px_0px_#6366f1]",children:[o.jsx("span",{className:"px-2.5 py-2 bg-indigo-600 text-white font-mono font-bold text-xs",children:"@"}),o.jsx("input",{type:"text",value:j,onChange:w=>D(w.target.value),placeholder:"NIMUTHU_DEV",className:"w-full px-3 py-2 text-xs font-mono font-bold bg-zinc-950 text-white focus:outline-none"})]})]});case 7:return o.jsx("div",{className:"w-full space-y-2",children:o.jsxs("div",{className:`flex items-center gap-2 px-4 py-2 rounded-full border ${s.surfaceSubtle} shadow-inner`,children:[o.jsx("span",{className:`text-[11px] font-semibold shrink-0 ${s.textSecondary}`,children:" Tag:"}),o.jsx("input",{type:"text",value:j,onChange:w=>D(w.target.value),placeholder:"react-19-tailwind-v4",className:`w-full text-xs bg-transparent focus:outline-none ${s.textPrimary}`}),j&&o.jsx("button",{onClick:()=>D(""),className:"text-zinc-400 hover:text-white cursor-pointer",children:o.jsx(Hh,{className:"w-3.5 h-3.5"})})]})});case 8:return o.jsx("div",{className:"w-full space-y-1.5",children:o.jsxs("div",{className:`flex items-center justify-between px-3 py-2 border ${s.accentBorder} ${s.buttonRadius} bg-zinc-950/90 shadow-md`,children:[o.jsxs("div",{children:[o.jsx("div",{className:`text-[10px] font-mono ${s.accentText}`,children:"WEBHOOK_ENDPOINT_URL"}),o.jsx("input",{type:"url",value:j||"https://api.nvault.dev/v1/hooks",onChange:w=>D(w.target.value),className:"w-full text-xs font-mono text-zinc-100 bg-transparent focus:outline-none"})]}),o.jsx("span",{className:"px-2 py-0.5 text-[10px] font-mono rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",children:"200 OK"})]})});case 9:return o.jsxs("div",{className:"w-full space-y-1.5",children:[o.jsx("label",{className:`block text-[11px] font-medium ${s.textSecondary}`,children:"SMS Recovery Number"}),o.jsxs("div",{className:`flex items-stretch border ${s.inputBg} ${s.buttonRadius} overflow-hidden`,children:[o.jsxs("select",{"aria-label":"Country code",className:`px-2.5 text-xs font-mono border-r ${s.surfaceSubtle} bg-transparent focus:outline-none`,children:[o.jsx("option",{children:"🇱🇰 +94"}),o.jsx("option",{children:"🇺🇸 +1"}),o.jsx("option",{children:"🇬🇧 +44"})]}),o.jsx("input",{type:"tel",value:j,onChange:w=>D(w.target.value),placeholder:"77 123 4567",className:"flex-1 px-3 py-2 text-xs font-mono bg-transparent focus:outline-none"})]})]});case 10:return o.jsxs("div",{className:"w-full space-y-1.5",children:[o.jsxs("div",{className:"flex justify-between text-[11px]",children:[o.jsx("span",{className:`font-medium ${s.textPrimary}`,children:"Bio Headline"}),o.jsxs("span",{className:"font-mono text-[10px] text-indigo-400",children:[j.length,"/40"]})]}),o.jsxs("div",{className:"relative flex items-center",children:[o.jsx("input",{type:"text",maxLength:40,value:j,onChange:w=>D(w.target.value),placeholder:"Staff UI Engineer building NvAULT...",className:`w-full pl-3 pr-16 py-2 text-xs border ${s.inputBg} ${s.buttonRadius} focus:outline-none`}),o.jsx("button",{type:"button",onClick:()=>se(!I),className:`absolute right-1.5 px-2.5 py-1 text-[10px] font-semibold text-white ${s.accentBg} ${s.buttonRadius} cursor-pointer`,children:I?"Saved ✓":"Save"})]})]});case 11:return o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:"flex items-center justify-between text-xs",children:[o.jsx("span",{className:`font-semibold ${s.textPrimary}`,children:"6-Digit Authenticator"}),o.jsx("span",{className:`font-mono text-[11px] ${s.accentText}`,children:"00:29s"})]}),o.jsx("div",{className:"grid grid-cols-6 gap-1.5",children:_.map((w,L)=>o.jsx("input",{type:"text",maxLength:1,value:w,onFocus:()=>J(L),onChange:E=>k(L,E.target.value),"aria-label":`OTP digit ${L+1}`,className:`h-9 text-center font-mono text-sm font-bold border ${A===L?`${s.accentBorder} ring-2 ${s.accentRing}`:s.inputBg} ${s.buttonRadius} focus:outline-none`},L))})]});case 12:return o.jsxs("div",{className:"w-full space-y-2",children:[o.jsx("div",{className:"text-[11px] text-center font-medium opacity-80",children:"Enter 3-3 Security Code sent to your email"}),o.jsxs("div",{className:"flex items-center justify-center gap-1.5",children:[_.slice(0,3).map((w,L)=>o.jsx("input",{type:"text",maxLength:1,value:w,onChange:E=>k(L,E.target.value),"aria-label":`First group digit ${L+1}`,className:`w-8 h-9 text-center font-mono text-xs font-bold border-b-2 bg-transparent ${s.textPrimary} border-zinc-600 focus:border-indigo-500 focus:outline-none`},L)),o.jsx("span",{className:"px-1 font-mono text-zinc-500",children:"—"}),_.slice(3,6).map((w,L)=>o.jsx("input",{type:"text",maxLength:1,value:w,onChange:E=>k(L+3,E.target.value),"aria-label":`Second group digit ${L+1}`,className:`w-8 h-9 text-center font-mono text-xs font-bold border-b-2 bg-transparent ${s.textPrimary} border-zinc-600 focus:border-indigo-500 focus:outline-none`},L+3))]})]});case 13:return o.jsxs("div",{className:"w-full space-y-2",children:[o.jsxs("div",{className:"flex items-center justify-between text-xs",children:[o.jsxs("span",{className:"flex items-center gap-1.5 font-semibold",children:[o.jsx(rh,{className:`w-3.5 h-3.5 ${s.accentText}`})," Vault PIN"]}),o.jsx("button",{type:"button",onClick:()=>$(!G),className:"text-[11px] text-indigo-400 hover:underline cursor-pointer",children:G?"Mask PIN":"Show PIN"})]}),o.jsx("div",{className:"grid grid-cols-4 gap-2",children:_.slice(0,4).map((w,L)=>o.jsx("div",{onClick:()=>k(L,String((Number(w)+1)%10)),className:`h-10 flex items-center justify-center font-mono text-sm font-bold border ${s.inputBg} ${s.buttonRadius} cursor-pointer`,children:G?w||"0":"•"},L))})]});case 14:return o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("span",{className:"text-xs font-semibold",children:"Auto-Verify TOTP"}),o.jsxs("span",{className:"px-2 py-0.5 text-[10px] rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1",children:[o.jsx(Aa,{className:"w-3 h-3"})," Verified"]})]}),o.jsx("div",{className:"grid grid-cols-6 gap-1",children:["4","8","2","9","1","7"].map((w,L)=>o.jsx("div",{className:`h-8 flex items-center justify-center font-mono text-xs font-bold border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 ${s.buttonRadius}`,children:w},L))})]});case 15:return o.jsxs("div",{className:"w-full space-y-2",children:[o.jsx("div",{className:"text-[11px] font-semibold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent",children:"Hardware YubiKey / Backup Code"}),o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsx("input",{type:"text",value:j||"NVLT-9482-X79B",onChange:w=>D(w.target.value.toUpperCase()),className:`flex-1 px-3 py-2 text-xs font-mono tracking-widest border ${s.inputBg} ${s.buttonRadius}`}),o.jsx("button",{type:"button",onClick:()=>se(!I),className:`px-3 py-2 text-xs font-semibold text-white ${s.accentBg} ${s.buttonRadius} cursor-pointer`,children:I?"OK":"Verify"})]})]});case 16:return o.jsxs("div",{className:"w-full space-y-2",children:[o.jsx("div",{className:"text-[10px] font-mono font-black uppercase",children:"16 // ENTER ACCESS TOKEN"}),o.jsx("div",{className:"grid grid-cols-5 gap-1.5",children:["N","V","7","7","X"].map((w,L)=>o.jsx("div",{className:"h-9 flex items-center justify-center font-mono text-xs font-black bg-zinc-950 text-white border-2 border-white shadow-[2px_2px_0px_0px_#6366f1]",children:w},L))})]});case 17:return o.jsxs("div",{className:"w-full space-y-2",children:[o.jsx("div",{className:"grid grid-cols-6 gap-1.5",children:_.map((w,L)=>o.jsx("input",{type:"text",maxLength:1,value:w,onChange:E=>k(L,E.target.value),"aria-label":`SMS code digit ${L+1}`,className:`h-8 text-center font-mono text-xs border ${s.surfaceSubtle} ${s.buttonRadius}`},L))}),o.jsxs("div",{className:"flex items-center justify-between text-[11px]",children:[o.jsx("span",{className:s.textMuted,children:"Didn't receive SMS?"}),o.jsxs("button",{type:"button",onClick:()=>p(["5","1","9","0","3","8"]),className:`font-semibold flex items-center gap-1 ${s.accentText} cursor-pointer`,children:[o.jsx(nr,{className:"w-3 h-3"})," Auto-Fill Demo Code"]})]})]});case 18:return o.jsxs("div",{className:"w-full flex items-center gap-3",children:[o.jsx("div",{className:"w-12 h-12 rounded-lg border border-indigo-500/40 bg-zinc-950 p-1.5 grid grid-cols-3 gap-0.5 shrink-0",children:[1,0,1,0,1,0,1,1,1].map((w,L)=>o.jsx("div",{className:w?"bg-indigo-400 rounded-[1px]":"bg-transparent"},L))}),o.jsxs("div",{className:"flex-1 space-y-1.5",children:[o.jsx("div",{className:"text-[11px] font-semibold",children:"Scan QR or enter 6-digit token"}),o.jsx("input",{type:"text",maxLength:6,value:j||"482910",onChange:w=>D(w.target.value),className:`w-full px-2.5 py-1 text-xs font-mono tracking-[0.35em] border ${s.inputBg} ${s.buttonRadius}`})]})]});case 19:return o.jsxs("div",{className:"w-full space-y-2",children:[o.jsxs("div",{className:"flex items-center justify-between text-[11px]",children:[o.jsx("span",{className:s.textSecondary,children:"nimuthu@nvault.dev"}),o.jsx("span",{className:"text-emerald-400 font-mono",children:"Code Sent ✓"})]}),o.jsxs("div",{className:"flex items-center gap-1.5",children:[_.slice(0,4).map((w,L)=>o.jsx("input",{type:"text",maxLength:1,value:w,onChange:E=>k(L,E.target.value),"aria-label":`Inline code digit ${L+1}`,className:`w-9 h-9 text-center font-mono text-xs font-bold border ${s.inputBg} ${s.buttonRadius}`},L)),o.jsx("button",{type:"button",onClick:()=>se(!I),className:`flex-1 h-9 text-xs font-semibold text-white ${s.accentBg} ${s.buttonRadius} cursor-pointer`,children:I?"Unlocked ✓":"Unlock"})]})]});case 20:default:return o.jsxs("div",{className:"w-full space-y-2",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("span",{className:"text-xs font-semibold",children:"One-Click Clipboard OTP"}),o.jsxs("button",{type:"button",onClick:()=>{p(["9","2","4","7","3","1"]),se(!0)},className:`px-2 py-0.5 text-[10px] font-mono border ${s.accentSoft} ${s.buttonRadius} flex items-center gap-1 cursor-pointer`,children:[o.jsx(Oi,{className:"w-2.5 h-2.5"})," Paste 924731"]})]}),o.jsx("div",{className:"grid grid-cols-6 gap-1.5",children:_.map((w,L)=>o.jsx("div",{className:`h-8 flex items-center justify-center font-mono text-xs font-bold border ${I?"border-emerald-500/50 text-emerald-300":s.inputBg} ${s.buttonRadius}`,children:w||"–"},L))})]})}};function E1(f,b,s){const r=du(f,b),j=`Nv${f.codeId.replace("-","")}_${f.archetype.replace(/[^a-zA-Z0-9]/g,"")}`,D=s==="tsx";return f.batchSlot<=10?`import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Sparkles, Check } from 'lucide-react';

/**
 * ${f.codeId} — ${f.name} (Batch #001, Slot ${f.batchSlot}/20)
 * Theme: ${b.theme} | Viewport: ${b.viewport} | Accent: ${b.accent}
 */
export function ${j}() {
  const [value, setValue] = useState${D?"<string>":""}('');
  const [focused, setFocused] = useState${D?"<boolean>":""}(false);

  return (
    <div className="${r.stageBg} p-4">
      <div className="${r.cardBg} ${r.cardBorder} ${r.radiusClass} ${r.padClass} space-y-2">
        <div className="relative">
          <input
            type="text"
            value={value}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onChange={(e) => setValue(e.target.value)}
            placeholder=" "
            className="peer w-full px-3.5 pt-5 pb-2 text-xs border ${r.inputBg} ${r.buttonRadius} focus:outline-none focus:ring-2 ${r.accentRing}"
          />
          <label
            className={\`absolute left-3.5 transition-all pointer-events-none \${
              focused || value
                ? 'top-1.5 text-[10px] font-semibold ${r.accentText}'
                : 'top-3 text-xs ${r.textMuted}'
            }\`}
          >
            ${f.name}
          </label>
        </div>
        <div className="flex justify-between text-[10px] ${r.textMuted}">
          <span>${f.codeId} • ${f.variant.badge}</span>
          <span>{value.length} chars</span>
        </div>
      </div>
    </div>
  );
}
`:`import React, { useState } from 'react';
import { ShieldCheck, RefreshCw, Check } from 'lucide-react';

/**
 * ${f.codeId} — ${f.name} (Batch #001, Slot ${f.batchSlot}/20)
 * Handcrafted 6-Digit OTP Verification Component
 */
export function ${j}() {
  const [otp, setOtp] = useState${D?"<string[]>":""}(['4', '8', '2', '9', '', '']);
  const [activeIdx, setActiveIdx] = useState${D?"<number>":""}(4);

  const handleChange = (index${D?": number":""}, raw${D?": string":""}) => {
    const digit = raw.replace(/[^0-9A-Za-z]/g, '').slice(-1).toUpperCase();
    const next = [...otp];
    next[index] = digit;
    setOtp(next);
    if (digit && index < 5) setActiveIdx(index + 1);
  };

  return (
    <div className="${r.stageBg} p-4">
      <div className="${r.cardBg} ${r.cardBorder} ${r.radiusClass} ${r.padClass} space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold ${r.textPrimary}">${f.name}</span>
          <span className="font-mono text-[11px] ${r.accentText}">00:30s</span>
        </div>
        <div className="grid grid-cols-6 gap-1.5">
          {otp.map((digit, i) => (
            <input
              key={i}
              type="text"
              maxLength={1}
              value={digit}
              onFocus={() => setActiveIdx(i)}
              onChange={(e) => handleChange(i, e.target.value)}
              className={\`h-9 text-center font-mono text-sm font-bold border \${
                activeIdx === i ? '${r.accentBorder} ring-2 ${r.accentRing}' : '${r.inputBg}'
              } ${r.buttonRadius} focus:outline-none\`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
`}const A1={indigo:{bg:"bg-indigo-600",hover:"hover:bg-indigo-500",text:"text-indigo-500",softDark:"bg-indigo-500/15 text-indigo-300 border-indigo-500/30",softLight:"bg-indigo-50 text-indigo-700 border-indigo-200",ring:"focus:ring-indigo-500/30",border:"border-indigo-500"},emerald:{bg:"bg-emerald-600",hover:"hover:bg-emerald-500",text:"text-emerald-500",softDark:"bg-emerald-500/15 text-emerald-300 border-emerald-500/30",softLight:"bg-emerald-50 text-emerald-700 border-emerald-200",ring:"focus:ring-emerald-500/30",border:"border-emerald-500"},rose:{bg:"bg-rose-600",hover:"hover:bg-rose-500",text:"text-rose-500",softDark:"bg-rose-500/15 text-rose-300 border-rose-500/30",softLight:"bg-rose-50 text-rose-700 border-rose-200",ring:"focus:ring-rose-500/30",border:"border-rose-500"},amber:{bg:"bg-amber-600",hover:"hover:bg-amber-500",text:"text-amber-500",softDark:"bg-amber-500/15 text-amber-300 border-amber-500/30",softLight:"bg-amber-50 text-amber-800 border-amber-200",ring:"focus:ring-amber-500/30",border:"border-amber-500"},violet:{bg:"bg-violet-600",hover:"hover:bg-violet-500",text:"text-violet-500",softDark:"bg-violet-500/15 text-violet-300 border-violet-500/30",softLight:"bg-violet-50 text-violet-700 border-violet-200",ring:"focus:ring-violet-500/30",border:"border-violet-500"},cyan:{bg:"bg-cyan-600",hover:"hover:bg-cyan-500",text:"text-cyan-500",softDark:"bg-cyan-500/15 text-cyan-300 border-cyan-500/30",softLight:"bg-cyan-50 text-cyan-700 border-cyan-200",ring:"focus:ring-cyan-500/30",border:"border-cyan-500"}},_1={none:{card:"rounded-none",btn:"rounded-none"},md:{card:"rounded-lg",btn:"rounded-md"},xl:{card:"rounded-2xl",btn:"rounded-xl"},full:{card:"rounded-3xl",btn:"rounded-full"}},O1={compact:{pad:"p-3.5",gap:"gap-2.5"},default:{pad:"p-5",gap:"gap-4"},spacious:{pad:"p-7",gap:"gap-6"}};function du(f,b){const s=b.theme==="light",r=b.theme==="contrast",j=A1[b.accent],D=_1[b.radius],K=O1[b.density],te=f.variant.styleTone;let G=s?"bg-white":r?"bg-black":"bg-zinc-900/90",$=s?"border border-zinc-200/90":r?"border-2 border-white":"border border-zinc-800";return te==="glass"?(G=s?"bg-white/80 backdrop-blur-md shadow-sm":"bg-zinc-900/65 backdrop-blur-md",$=s?"border border-zinc-200/70":"border border-white/10"):te==="elevated"?G=s?"bg-white shadow-xl shadow-zinc-200/70":"bg-zinc-900 shadow-2xl shadow-black/70":te==="brutalist"?$=s?"border-2 border-zinc-900 shadow-[4px_4px_0px_0px_#18181b]":"border-2 border-zinc-100 shadow-[4px_4px_0px_0px_#f4f4f5]":te==="neon"?$=`border ${j.border} shadow-lg`:te==="minimal"&&($=s?"border border-transparent":"border border-zinc-800/40"),{stageBg:s?"nv-preview-light bg-zinc-100/90 text-zinc-900":r?"nv-preview-contrast bg-black text-white":"nv-preview-dark bg-zinc-950 text-zinc-100",cardBg:G,cardBorder:$,textPrimary:s?"text-zinc-900":"text-zinc-100",textSecondary:s?"text-zinc-600":"text-zinc-300",textMuted:s?"text-zinc-400":"text-zinc-500",surfaceSubtle:s?"bg-zinc-100/80 border-zinc-200/80":"bg-zinc-800/60 border-zinc-700/60",inputBg:s?"bg-white border-zinc-300 text-zinc-900 placeholder:text-zinc-400":"bg-zinc-950/90 border-zinc-800 text-zinc-100 placeholder:text-zinc-500",accentBg:j.bg,accentHover:j.hover,accentText:j.text,accentSoft:s?j.softLight:j.softDark,accentRing:j.ring,accentBorder:j.border,radiusClass:D.card,buttonRadius:D.btn,padClass:K.pad,gapClass:K.gap}}function Ws(f,b,s){if(f.batchNumber===1)return E1(f,b,s);const r=du(f,b),j=f.name.replace(/[^a-zA-Z0-9]/g,""),D=s==="tsx",K=D?"({ className = '' }: { className?: string })":"({ className = '' })";return`import React, { useState } from 'react';

/**
 * NvAULT Component: ${f.codeId} — ${f.name}
 * Category: ${f.categoryName} | Variant: ${f.variant.badge}
 * Pre-configured Settings:
 * - Theme: ${b.theme}
 * - Responsive: Mobile-first + Container Query ready (@container)
 * - Accent: ${b.accent} | Radius: ${b.radius} | Density: ${b.density}
 */
export function ${j}${K} {
  const [active, setActive] = useState${D?"<boolean>":""}(false);

  return (
    <div className={\`@container w-full ${r.stageBg} p-4 \${className}\`}>
      <div className="mx-auto w-full max-w-xl ${r.cardBg} ${r.cardBorder} ${r.radiusClass} ${r.padClass} transition-all duration-200">
        <div className="flex flex-col @sm:flex-row @sm:items-center justify-between ${r.gapClass}">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium border ${r.accentSoft} ${r.buttonRadius}">
              <span>${f.codeId}</span>
              <span>•</span>
              <span>${f.variant.badge}</span>
            </div>
            <h3 className="text-base font-semibold tracking-tight ${r.textPrimary}">
              ${f.archetype}
            </h3>
            <p className="text-xs ${r.textSecondary}">
              ${f.description}
            </p>
          </div>

          <div className="flex items-center gap-2 pt-2 @sm:pt-0 shrink-0">
            <button
              type="button"
              onClick={() => setActive(!active)}
              className="px-3.5 py-2 text-xs font-medium text-white ${r.accentBg} ${r.accentHover} ${r.buttonRadius} transition-transform active:scale-95 cursor-pointer"
            >
              {active ? 'Active State' : 'Trigger Action'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
`}const $h=({component:f,settings:b})=>{const s=du(f,b),[r,j]=U.useState(!1),[D,K]=U.useState(42),[te,G]=U.useState(""),[$,_]=U.useState(0),[p,A]=U.useState(68),J=b.viewport==="mobile",I=f.archetypeIndex%5,se=()=>{if(f.batchNumber===1)return o.jsx(D1,{component:f,settings:b});switch(f.category){case"inputs":return I===0?o.jsxs("div",{className:"w-full space-y-3",children:[o.jsx("label",{className:`block text-xs font-medium ${s.textSecondary}`,children:f.archetype}),o.jsxs("div",{className:"relative flex items-center",children:[o.jsx(lr,{className:`w-4 h-4 absolute left-3 ${s.textMuted}`}),o.jsx("input",{type:"text",value:te,onChange:k=>G(k.target.value),placeholder:`Type to test ${f.variant.label.toLowerCase()}...`,className:`w-full pl-9 pr-16 py-2 text-xs border ${s.inputBg} ${s.buttonRadius} focus:outline-none focus:ring-2 ${s.accentRing}`}),o.jsx("span",{className:`absolute right-2.5 px-1.5 py-0.5 text-[10px] font-mono border ${s.surfaceSubtle} ${s.textMuted} rounded`,children:"⌘K"})]}),o.jsxs("div",{className:"flex items-center justify-between text-[11px]",children:[o.jsxs("span",{className:s.textMuted,children:["Variant: ",f.variant.badge]}),o.jsxs("span",{className:s.accentText,children:[te.length,"/64 chars"]})]})]}):I===1?o.jsxs("div",{className:"w-full space-y-3",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("span",{className:`text-xs font-medium ${s.textPrimary}`,children:"6-Digit Security Code"}),o.jsx("span",{className:`text-[11px] ${s.accentText}`,children:"00:45s"})]}),o.jsx("div",{className:"grid grid-cols-6 gap-1.5",children:["4","8","2","9","•",""].map((k,w)=>o.jsx("div",{className:`h-9 flex items-center justify-center font-mono text-sm font-semibold border ${w===4?`${s.accentBorder} ring-2 ${s.accentRing}`:s.inputBg} ${s.buttonRadius}`,children:k},w))})]}):I===2?o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:"flex justify-between text-xs",children:[o.jsx("span",{className:s.textSecondary,children:f.archetype}),o.jsxs("span",{className:`font-mono font-semibold ${s.accentText}`,children:[p,"%"]})]}),o.jsx("input",{type:"range",min:0,max:100,value:p,onChange:k=>A(Number(k.target.value)),className:"w-full accent-indigo-500 cursor-pointer"}),o.jsxs("div",{className:"flex justify-between text-[10px] font-mono opacity-60",children:[o.jsx("span",{children:"0%"}),o.jsx("span",{children:"50%"}),o.jsx("span",{children:"100%"})]})]}):I===3?o.jsxs("div",{onClick:()=>j(!r),className:`w-full border-2 border-dashed ${s.surfaceSubtle} ${s.radiusClass} p-4 text-center cursor-pointer transition hover:opacity-90`,children:[o.jsx(l1,{className:`w-6 h-6 mx-auto mb-1.5 ${s.accentText}`}),o.jsx("p",{className:`text-xs font-medium ${s.textPrimary}`,children:r?"nvault-schema.json staged (14 KB)":"Drop React files or click to browse"}),o.jsx("p",{className:`text-[11px] ${s.textMuted}`,children:"SVG, PNG, JSON up to 25MB"})]}):o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("span",{className:`text-xs font-medium ${s.textPrimary}`,children:f.archetype}),o.jsx("button",{type:"button",onClick:()=>j(!r),className:`w-10 h-5 flex items-center rounded-full p-0.5 transition-colors cursor-pointer ${r?s.accentBg:"bg-zinc-600/50"}`,children:o.jsx("div",{className:`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${r?"translate-x-5":"translate-x-0"}`})})]}),o.jsx("div",{className:"flex flex-wrap gap-1.5",children:["React 19","Tailwind v4","A11y"].map(k=>o.jsx("span",{className:`px-2 py-0.5 text-[11px] font-medium border ${s.accentSoft} ${s.buttonRadius}`,children:k},k))})]});case"buttons":return o.jsxs("div",{className:"w-full flex flex-wrap items-center justify-between gap-2.5",children:[o.jsxs("button",{type:"button",onClick:()=>{j(!r),K(k=>k+1)},className:`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white ${s.accentBg} ${s.accentHover} ${s.buttonRadius} shadow-sm transition-all active:scale-95 cursor-pointer`,children:[o.jsx(C1,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:r?"Executed":f.archetype}),o.jsx("span",{className:"px-1.5 py-0.2 bg-black/25 rounded text-[10px] font-mono",children:D})]}),o.jsx("div",{className:"inline-flex items-center",children:o.jsxs("button",{type:"button",onClick:()=>j(!r),className:`px-3 py-2 text-xs font-medium border ${s.surfaceSubtle} ${s.textPrimary} ${s.buttonRadius} hover:opacity-80 cursor-pointer flex items-center gap-1.5`,children:[r?o.jsx(Aa,{className:"w-3.5 h-3.5 text-emerald-400"}):o.jsx(Oi,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:r?"Copied":"Trigger"})]})})]});case"navigation":{const k=J?["Home","Vault","Config"]:["Overview","Components","Tokens","Deploy"];return o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:`flex items-center justify-between p-1.5 border ${s.surfaceSubtle} ${s.buttonRadius}`,children:[o.jsx("div",{className:"flex items-center gap-1 overflow-x-auto",children:k.map((w,L)=>o.jsx("button",{type:"button",onClick:()=>_(L),className:`px-2.5 py-1 text-xs font-medium transition cursor-pointer ${s.buttonRadius} ${$===L?`${s.accentBg} text-white shadow-xs`:`${s.textSecondary} hover:opacity-80`}`,children:w},w))}),o.jsx("span",{className:`hidden sm:inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 ${s.accentSoft} border ${s.buttonRadius}`,children:"v4.2"})]}),o.jsxs("div",{className:`flex items-center gap-1.5 text-[11px] ${s.textMuted}`,children:[o.jsx("span",{children:"NvAULT"}),o.jsx(ru,{className:"w-3 h-3"}),o.jsx("span",{children:f.categoryName}),o.jsx(ru,{className:"w-3 h-3"}),o.jsx("span",{className:s.textPrimary,children:k[$]})]})]})}case"cards":return o.jsxs("div",{className:"w-full space-y-3",children:[o.jsxs("div",{className:"flex items-start justify-between gap-2",children:[o.jsxs("div",{className:"flex items-center gap-2.5",children:[o.jsx("div",{className:`w-9 h-9 flex items-center justify-center ${s.accentBg} text-white ${s.buttonRadius} font-bold text-xs shrink-0`,children:"NV"}),o.jsxs("div",{children:[o.jsx("h4",{className:`text-xs font-semibold ${s.textPrimary}`,children:f.archetype}),o.jsxs("p",{className:`text-[11px] ${s.textMuted}`,children:[f.variant.label," Edition"]})]})]}),o.jsx("span",{className:`px-2 py-0.5 text-[10px] font-medium border ${s.accentSoft} ${s.buttonRadius}`,children:f.variant.badge})]}),o.jsx("p",{className:`text-xs leading-relaxed ${s.textSecondary}`,children:"Adaptive layout card responds seamlessly to mobile (375px), tablet, and desktop containers."}),o.jsxs("div",{className:"flex items-center justify-between pt-1 border-t border-zinc-500/15 text-[11px]",children:[o.jsx("span",{className:s.textMuted,children:"Updated 2m ago"}),o.jsxs("button",{type:"button",onClick:()=>j(!r),className:`font-medium inline-flex items-center gap-1 ${s.accentText} cursor-pointer`,children:[o.jsx("span",{children:r?"Bookmarked ★":"Inspect"}),o.jsx(Wx,{className:"w-3 h-3"})]})]})]});case"data-display":{const k=[{id:"NV-01",metric:"Bundle Size",val:"1.8 kB",status:"Optimal"},{id:"NV-02",metric:"A11y Score",val:"100%",status:"Verified"}];return o.jsxs("div",{className:"w-full overflow-hidden",children:[o.jsxs("div",{className:"flex items-center justify-between mb-2",children:[o.jsx("span",{className:`text-xs font-semibold ${s.textPrimary}`,children:f.archetype}),o.jsx("span",{className:`text-[10px] font-mono ${s.textMuted}`,children:"2 of 1,500 rows"})]}),o.jsx("div",{className:`border ${s.surfaceSubtle} ${s.buttonRadius} divide-y divide-zinc-500/15 text-xs`,children:k.map(w=>o.jsxs("div",{className:"flex items-center justify-between px-3 py-2",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:`font-mono text-[10px] ${s.textMuted}`,children:w.id}),o.jsx("span",{className:`font-medium ${s.textPrimary}`,children:w.metric})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"font-mono text-[11px]",children:w.val}),o.jsx("span",{className:`px-1.5 py-0.5 text-[10px] border ${s.accentSoft} rounded`,children:w.status})]})]},w.id))})]})}case"charts":{const k=[42,68,55,89,74,96,82];return o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:"flex items-baseline justify-between",children:[o.jsxs("div",{children:[o.jsx("span",{className:`text-[11px] ${s.textMuted}`,children:f.archetype}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:`text-lg font-bold tracking-tight ${s.textPrimary}`,children:"98.4%"}),o.jsxs("span",{className:"text-[11px] font-medium text-emerald-400 flex items-center",children:[o.jsx(M1,{className:"w-3 h-3 mr-0.5"})," +14.2%"]})]})]}),o.jsx("span",{className:`text-[10px] font-mono px-2 py-0.5 border ${s.accentSoft} ${s.buttonRadius}`,children:"LIVE"})]}),o.jsx("div",{className:"h-14 flex items-end gap-1.5 pt-2",children:k.map((w,L)=>o.jsx("div",{onClick:()=>_(L),style:{height:`${w}%`},className:`flex-1 ${s.buttonRadius} transition-all cursor-pointer ${L===$||L===k.length-2?s.accentBg:"bg-zinc-500/25 hover:bg-zinc-500/40"}`},L))})]})}case"overlays":return o.jsx("div",{className:"w-full space-y-2.5",children:o.jsxs("div",{className:`flex items-start justify-between gap-3 p-3 border ${s.surfaceSubtle} ${s.buttonRadius}`,children:[o.jsxs("div",{className:"flex items-start gap-2.5",children:[o.jsx(Px,{className:`w-4 h-4 mt-0.5 shrink-0 ${s.accentText}`}),o.jsxs("div",{children:[o.jsx("h5",{className:`text-xs font-semibold ${s.textPrimary}`,children:f.archetype}),o.jsx("p",{className:`text-[11px] ${s.textSecondary}`,children:"Instant theme & viewport synchronization enabled."})]})]}),o.jsx("button",{type:"button",onClick:()=>j(!r),className:`px-2.5 py-1 text-[11px] font-semibold text-white ${s.accentBg} ${s.buttonRadius} shrink-0 cursor-pointer`,children:r?"Dismissed":"Confirm"})]})});case"marketing":return o.jsxs("div",{className:"w-full text-center space-y-2.5 py-1",children:[o.jsxs("span",{className:`inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-semibold border ${s.accentSoft} rounded-full`,children:[o.jsx(ir,{className:"w-3 h-3"})," ",f.variant.badge]}),o.jsx("h4",{className:`text-sm font-bold tracking-tight ${s.textPrimary}`,children:f.archetype}),o.jsx("p",{className:`text-[11px] max-w-xs mx-auto ${s.textSecondary}`,children:"Ship accessible React components 10× faster with zero lock-in."}),o.jsxs("div",{className:`flex ${J?"flex-col":"flex-row"} items-center justify-center gap-2 pt-1`,children:[o.jsx("button",{type:"button",onClick:()=>j(!r),className:`w-full sm:w-auto px-3.5 py-1.5 text-xs font-semibold text-white ${s.accentBg} ${s.buttonRadius} cursor-pointer`,children:"Get Started Free"}),o.jsx("button",{type:"button",className:`w-full sm:w-auto px-3 py-1.5 text-xs font-medium border ${s.surfaceSubtle} ${s.buttonRadius}`,children:"Live Demo"})]})]});case"auth":return o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx(S1,{className:`w-4 h-4 ${s.accentText}`}),o.jsx("span",{className:`text-xs font-semibold ${s.textPrimary}`,children:f.archetype})]}),o.jsx("span",{className:`text-[10px] font-mono ${s.textMuted}`,children:"SSO / Passkey"})]}),o.jsx("input",{type:"email",placeholder:"developer@nvault.dev",className:`w-full px-3 py-1.5 text-xs border ${s.inputBg} ${s.buttonRadius}`}),o.jsxs("button",{type:"button",onClick:()=>j(!r),className:`w-full py-1.5 text-xs font-semibold text-white ${s.accentBg} ${s.buttonRadius} flex items-center justify-center gap-1.5 cursor-pointer`,children:[o.jsx(rh,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:r?"Authenticated ✓":"Continue with Passkey"})]})]});case"ecommerce":return o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsxs("div",{children:[o.jsx("span",{className:`text-[10px] uppercase tracking-wider font-semibold ${s.accentText}`,children:"In Stock"}),o.jsx("h4",{className:`text-xs font-bold ${s.textPrimary}`,children:f.archetype})]}),o.jsx("span",{className:`text-sm font-extrabold font-mono ${s.textPrimary}`,children:"$49.00"})]}),o.jsxs("div",{className:"flex items-center justify-between gap-2 pt-1",children:[o.jsx("div",{className:"flex items-center gap-1.5",children:["bg-indigo-500","bg-emerald-500","bg-rose-500"].map((k,w)=>o.jsx("button",{type:"button",onClick:()=>_(w),className:`w-4 h-4 rounded-full ${k} ${$===w?"ring-2 ring-offset-1 ring-white":"opacity-60"} cursor-pointer`},k))}),o.jsxs("button",{type:"button",onClick:()=>j(!r),className:`px-3 py-1.5 text-xs font-semibold text-white ${s.accentBg} ${s.buttonRadius} inline-flex items-center gap-1.5 cursor-pointer`,children:[o.jsx(N1,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:r?"Added":"Add to Bag"})]})]})]});case"ai-chat":return o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:`p-2.5 border ${s.surfaceSubtle} ${s.buttonRadius} text-xs space-y-1`,children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsxs("span",{className:`text-[10px] font-semibold ${s.accentText} flex items-center gap-1`,children:[o.jsx(o1,{className:"w-3 h-3"})," NvAULT AI Agent"]}),o.jsx("span",{className:`text-[10px] font-mono ${s.textMuted}`,children:"142 tok/s"})]}),o.jsxs("p",{className:`text-[11px] ${s.textSecondary}`,children:["Generated responsive ",f.archetype.toLowerCase()," with dark/light tokens."]})]}),o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsx("input",{type:"text",placeholder:"Ask AI to refine variant...",className:`flex-1 px-2.5 py-1.5 text-xs border ${s.inputBg} ${s.buttonRadius}`}),o.jsx("button",{type:"button",onClick:()=>j(!r),className:`p-1.5 text-white ${s.accentBg} ${s.buttonRadius} cursor-pointer`,children:o.jsx(b1,{className:"w-3.5 h-3.5"})})]})]});case"feedback-states":default:return o.jsxs("div",{className:"w-full text-center py-2 space-y-2",children:[o.jsx("div",{className:`w-8 h-8 mx-auto flex items-center justify-center border ${s.accentSoft} ${s.buttonRadius}`,children:o.jsx(d1,{className:"w-4 h-4"})}),o.jsxs("div",{children:[o.jsx("h5",{className:`text-xs font-semibold ${s.textPrimary}`,children:f.archetype}),o.jsx("p",{className:`text-[11px] ${s.textMuted}`,children:"Ready for zero-data or skeleton fallback"})]}),o.jsxs("button",{type:"button",onClick:()=>j(!r),className:`px-3 py-1 text-[11px] font-medium border ${s.surfaceSubtle} ${s.buttonRadius} inline-flex items-center gap-1 cursor-pointer`,children:[o.jsx(nr,{className:`w-3 h-3 ${r?"animate-spin":""}`}),o.jsx("span",{children:r?"Reloading...":"Retry Action"})]})]})}};return o.jsx("div",{className:`w-full ${s.stageBg} p-3.5 transition-colors duration-200 flex items-center justify-center min-h-[190px]`,children:o.jsx("div",{className:`w-full transition-all duration-300 ${b.viewport==="mobile"?"max-w-[320px]":b.viewport==="tablet"?"max-w-[520px]":"max-w-full"}`,children:o.jsx("div",{className:`w-full ${s.cardBg} ${s.cardBorder} ${s.radiusClass} ${s.padClass} transition-all`,children:se()})})})},R1=({component:f,globalSettings:b,onInspect:s})=>{const[r,j]=U.useState(null),[D,K]=U.useState(null),[te,G]=U.useState(!1),[$,_]=U.useState(!1),p={...b,theme:r??b.theme,viewport:D??b.viewport},A=p.theme==="light",J=p.viewport==="mobile",I=()=>{const se=Ws(f,p,"tsx");navigator.clipboard.writeText(se),_(!0),setTimeout(()=>_(!1),1500)};return o.jsxs("div",{className:"group flex flex-col rounded-xl border border-zinc-800/70 bg-zinc-900/40 hover:border-zinc-700 transition-colors overflow-hidden",children:[o.jsxs("div",{className:"flex items-center justify-between gap-2 px-3.5 py-2 border-b border-zinc-800/60",children:[o.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[o.jsx("span",{className:"text-[11px] font-mono text-zinc-500 shrink-0",children:f.codeId}),o.jsx("h3",{className:"text-xs font-medium text-zinc-200 truncate",title:f.name,children:f.archetype})]}),o.jsxs("div",{className:"flex items-center gap-1 shrink-0",children:[o.jsx("button",{type:"button",onClick:()=>j(A?"dark":"light"),title:A?"Switch card to Dark":"Switch card to Light",className:"p-1.5 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/80 transition cursor-pointer",children:A?o.jsx(or,{className:"w-3.5 h-3.5 text-amber-400"}):o.jsx(tr,{className:"w-3.5 h-3.5"})}),o.jsx("button",{type:"button",onClick:()=>K(J?"desktop":"mobile"),title:J?"Switch to Desktop width":"Switch to Mobile (375px)",className:`p-1.5 rounded-md transition cursor-pointer ${J?"text-indigo-400 bg-indigo-500/10":"text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/80"}`,children:J?o.jsx(ar,{className:"w-3.5 h-3.5"}):o.jsx(er,{className:"w-3.5 h-3.5"})}),o.jsx("button",{type:"button",onClick:()=>G(!te),title:te?"Show Preview":"View React Code",className:`p-1.5 rounded-md transition cursor-pointer ${te?"text-indigo-400 bg-indigo-500/10":"text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/80"}`,children:te?o.jsx(nh,{className:"w-3.5 h-3.5"}):o.jsx(a1,{className:"w-3.5 h-3.5"})}),o.jsxs("button",{type:"button",onClick:I,title:"Copy TSX Code",className:"px-2 py-1 rounded-md text-[11px] font-medium text-zinc-300 hover:text-white hover:bg-zinc-800 flex items-center gap-1 transition cursor-pointer",children:[$?o.jsx(Aa,{className:"w-3 h-3 text-emerald-400"}):o.jsx(Oi,{className:"w-3 h-3"}),o.jsx("span",{children:$?"Copied":"Copy"})]}),o.jsx("button",{type:"button",onClick:()=>s(f,p),title:"Customize in Workbench",className:"p-1.5 rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800/80 transition cursor-pointer",children:o.jsx(p1,{className:"w-3 h-3"})})]})]}),o.jsx("div",{className:"relative flex-1 flex flex-col justify-center overflow-hidden",children:te?o.jsx("div",{className:"bg-zinc-950 p-3.5 h-[190px] overflow-auto text-[11px] font-mono text-zinc-300 leading-relaxed",children:o.jsx("pre",{className:"whitespace-pre-wrap",children:Ws(f,p,"tsx")})}):o.jsx($h,{component:f,settings:p})})]})},B1=["indigo","emerald","rose","amber","violet","cyan"],U1=["none","md","xl","full"],k1=["compact","default","spacious"],H1=({component:f,initialSettings:b,onClose:s})=>{if(!f)return null;const[r,j]=U.useState(b),[D,K]=U.useState("tsx"),[te,G]=U.useState(!1),$=Ws(f,r,D),_=()=>{navigator.clipboard.writeText($),G(!0),setTimeout(()=>G(!1),1800)};return o.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto",children:o.jsxs("div",{className:"relative w-full max-w-5xl rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl overflow-hidden my-8",children:[o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-zinc-800 bg-zinc-900/50",children:[o.jsxs("div",{className:"flex items-center gap-3",children:[o.jsx("span",{className:"px-2.5 py-1 text-xs font-mono font-bold rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",children:f.codeId}),o.jsxs("div",{children:[o.jsx("h2",{className:"text-base font-bold text-white",children:f.name}),o.jsxs("p",{className:"text-xs text-zinc-400",children:[f.categoryName," • ",f.variant.badge," Preset"]})]})]}),o.jsx("button",{type:"button",onClick:s,className:"p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 cursor-pointer",children:o.jsx(Hh,{className:"w-5 h-5"})})]}),o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 px-6 py-3 border-b border-zinc-800 bg-zinc-900/30 text-xs",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"text-zinc-400 font-medium",children:"Mode:"}),o.jsx("div",{className:"flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5",children:["light","dark","contrast"].map(p=>o.jsxs("button",{type:"button",onClick:()=>j({...r,theme:p}),className:`px-2.5 py-1 rounded-md capitalize font-medium flex items-center gap-1 cursor-pointer ${r.theme===p?"bg-indigo-600 text-white":"text-zinc-400 hover:text-zinc-200"}`,children:[p==="light"&&o.jsx(or,{className:"w-3 h-3"}),p==="dark"&&o.jsx(tr,{className:"w-3 h-3"}),p==="contrast"&&o.jsx(i1,{className:"w-3 h-3"}),p]},p))})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"text-zinc-400 font-medium",children:"Viewport:"}),o.jsx("div",{className:"flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5",children:[{id:"mobile",label:"Mobile (375px)",icon:ar},{id:"tablet",label:"Tablet (768px)",icon:Oh},{id:"desktop",label:"Desktop (100%)",icon:er}].map(p=>{const A=p.icon;return o.jsxs("button",{type:"button",onClick:()=>j({...r,viewport:p.id}),className:`px-2.5 py-1 rounded-md font-medium flex items-center gap-1 cursor-pointer ${r.viewport===p.id?"bg-indigo-600 text-white":"text-zinc-400 hover:text-zinc-200"}`,children:[o.jsx(A,{className:"w-3 h-3"}),o.jsx("span",{children:p.label})]},p.id)})})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"text-zinc-400 font-medium",children:"Accent:"}),o.jsx("div",{className:"flex items-center gap-1.5",children:B1.map(p=>o.jsx("button",{type:"button",onClick:()=>j({...r,accent:p}),title:p,className:`w-4 h-4 rounded-full capitalize cursor-pointer transition-transform ${p==="indigo"?"bg-indigo-500":p==="emerald"?"bg-emerald-500":p==="rose"?"bg-rose-500":p==="amber"?"bg-amber-500":p==="violet"?"bg-violet-500":"bg-cyan-500"} ${r.accent===p?"ring-2 ring-white scale-110":"opacity-60 hover:opacity-100"}`},p))})]}),o.jsxs("div",{className:"flex items-center gap-3",children:[o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsx("span",{className:"text-zinc-400",children:"Radius:"}),o.jsx("select",{value:r.radius,onChange:p=>j({...r,radius:p.target.value}),className:"bg-zinc-900 border border-zinc-800 rounded-md px-2 py-1 text-zinc-200",children:U1.map(p=>o.jsx("option",{value:p,children:p.toUpperCase()},p))})]}),o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsx("span",{className:"text-zinc-400",children:"Density:"}),o.jsx("select",{value:r.density,onChange:p=>j({...r,density:p.target.value}),className:"bg-zinc-900 border border-zinc-800 rounded-md px-2 py-1 text-zinc-200",children:k1.map(p=>o.jsx("option",{value:p,children:p},p))})]})]})]}),o.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12",children:[o.jsxs("div",{className:"lg:col-span-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-800",children:[o.jsx("div",{className:"flex-1 flex items-center justify-center p-4 min-h-[280px]",children:o.jsx($h,{component:f,settings:r})}),o.jsxs("div",{className:"p-4 border-t border-zinc-800/80 bg-zinc-900/30 space-y-2",children:[o.jsxs("div",{className:"text-xs font-semibold text-zinc-300 flex items-center gap-1.5",children:[o.jsx(n1,{className:"w-3.5 h-3.5 text-emerald-400"}),"Responsive & Accessibility Guarantees"]}),o.jsx("ul",{className:"grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-zinc-400",children:f.responsiveFeatures.map(p=>o.jsxs("li",{className:"flex items-center gap-1.5",children:[o.jsx("span",{className:"w-1 h-1 rounded-full bg-indigo-400"}),p]},p))})]})]}),o.jsxs("div",{className:"lg:col-span-6 flex flex-col bg-zinc-950",children:[o.jsxs("div",{className:"flex items-center justify-between px-4 py-2.5 border-b border-zinc-800",children:[o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsx("button",{type:"button",onClick:()=>K("tsx"),className:`px-2.5 py-1 rounded text-xs font-mono font-semibold cursor-pointer ${D==="tsx"?"bg-indigo-600 text-white":"text-zinc-400 hover:text-white"}`,children:"React TSX"}),o.jsx("button",{type:"button",onClick:()=>K("jsx"),className:`px-2.5 py-1 rounded text-xs font-mono font-semibold cursor-pointer ${D==="jsx"?"bg-amber-600 text-white":"text-zinc-400 hover:text-white"}`,children:"React JSX"})]}),o.jsxs("button",{type:"button",onClick:_,className:"px-3 py-1 rounded-md text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-white flex items-center gap-1.5 cursor-pointer",children:[te?o.jsx(Aa,{className:"w-3.5 h-3.5 text-emerald-400"}):o.jsx(Oi,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:te?"Copied to Clipboard":"Copy Code"})]})]}),o.jsx("pre",{className:"p-4 text-xs font-mono text-zinc-300 overflow-auto max-h-[340px] leading-relaxed",children:$})]})]})]})})},L1=({size:f=30,showWordmark:b=!0})=>o.jsxs("div",{className:"inline-flex items-center gap-2.5 select-none group",children:[o.jsxs("svg",{width:f,height:f,viewBox:"0 0 64 64",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:"shrink-0 transition-transform duration-200 group-hover:scale-105",children:[o.jsxs("defs",{children:[o.jsxs("linearGradient",{id:"nv-bg-grad",x1:"0",y1:"0",x2:"64",y2:"64",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{offset:"0%",stopColor:"#18181b"}),o.jsx("stop",{offset:"100%",stopColor:"#09090b"})]}),o.jsxs("linearGradient",{id:"nv-n-grad",x1:"10",y1:"12",x2:"54",y2:"54",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{offset:"0%",stopColor:"#818cf8"}),o.jsx("stop",{offset:"50%",stopColor:"#6366f1"}),o.jsx("stop",{offset:"100%",stopColor:"#22d3ee"})]}),o.jsxs("linearGradient",{id:"nv-v-grad",x1:"30",y1:"16",x2:"52",y2:"48",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{offset:"0%",stopColor:"#22d3ee"}),o.jsx("stop",{offset:"100%",stopColor:"#a855f7"})]})]}),o.jsx("rect",{x:"2",y:"2",width:"60",height:"60",rx:"16",fill:"url(#nv-bg-grad)",stroke:"url(#nv-n-grad)",strokeWidth:"2.5"}),o.jsx("rect",{x:"7",y:"7",width:"50",height:"50",rx:"12",stroke:"#ffffff",strokeOpacity:"0.07",strokeWidth:"1"}),o.jsx("path",{d:"M15 46V18L31 44V18",stroke:"url(#nv-n-grad)",strokeWidth:"5.5",strokeLinecap:"round",strokeLinejoin:"round"}),o.jsx("path",{d:"M31 18L40.5 46L50 18",stroke:"url(#nv-v-grad)",strokeWidth:"5.5",strokeLinecap:"round",strokeLinejoin:"round"}),o.jsx("circle",{cx:"31",cy:"18",r:"3",fill:"#22d3ee"})]}),b&&o.jsx("div",{className:"flex items-baseline gap-1.5",children:o.jsxs("span",{className:"font-extrabold text-base tracking-tight text-white",children:["Nv",o.jsx("span",{className:"bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent",children:"AULT"})]})})]}),q1=`import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";

import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import Divider from "@mui/material/Divider";
import Icon from "@mui/material/Icon";
import IconButton from "@mui/material/IconButton";
import LinearProgress from "@mui/material/LinearProgress";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import Tooltip from "@mui/material/Tooltip";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";

import MDBox from "components/MDBox";
import MDButton from "components/MDButton";
import MDTypography from "components/MDTypography";

import { useMaterialUIController } from "context";
import { getImageUrl } from "utils/imageHelper";

import { formatDimensions, matchesSize, readImageSize } from "./imageSize";

import {
  browseMedia,
  createFolder,
  deleteFile,
  deleteFolder,
  moveFiles,
  renameFolder,
  restoreFile,
  updateFile,
  uploadMedia,
} from "api/mediaApi";
import { LOADER_COLOR } from "components/PageLoader";

const BLUE = "#1b74ff";

const TYPE_OPTIONS = [
  { value: "all", label: "Everything", icon: "all_inclusive" },
  { value: "image", label: "Images", icon: "image" },
  { value: "video", label: "Videos", icon: "movie" },
  { value: "document", label: "Documents", icon: "description" },
];

const SCOPE_OPTIONS = [
  { value: "media", label: "All media", icon: "public" },
  { value: "trash", label: "Recycle bin", icon: "delete_outline" },
];

const SORT_OPTIONS = [
  { value: "name", label: "Name (A-Z)" },
  { value: "-name", label: "Name (Z-A)" },
  { value: "-createdAt", label: "Newest first" },
  { value: "createdAt", label: "Oldest first" },
  { value: "-size", label: "Largest first" },
  { value: "size", label: "Smallest first" },
];

const formatSize = (bytes) => {
  if (!bytes) return "—";
  const units = ["B", "KB", "MB"];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return \`\${value.toFixed(unit === 0 ? 0 : 1)} \${units[unit]}\`;
};

const formatDate = (value) => {
  if (!value) return "—";
  try {
    return new Date(value).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch (err) {
    return "—";
  }
};

function MediaGalleryDialog({
  open,
  onClose,
  onInsert,
  multiple = false,
  accept = "image",
  requiredSize = null,
}) {
  const [controller] = useMaterialUIController();
  const { darkMode } = controller;
  // Below 768px the side-by-side details panel leaves no room for the grid, so
  // the dialog switches to a stacked, tighter layout.
  const isMobile = useMediaQuery(useTheme().breakpoints.down("md"));

  const [folderId, setFolderId] = useState(null);
  const [data, setData] = useState({ breadcrumbs: [], folders: [], files: [], total: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [type, setType] = useState(accept);
  const [scope, setScope] = useState("media");
  const [sort, setSort] = useState("-createdAt");

  const [selected, setSelected] = useState([]);
  const [view, setView] = useState("grid");
  const [panelOpen, setPanelOpen] = useState(true);

  const [uploadProgress, setUploadProgress] = useState(null);
  const [creatingFolder, setCreatingFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [renameTarget, setRenameTarget] = useState(null);
  const [renameValue, setRenameValue] = useState("");

  // Drag-and-drop: which file ids are in flight, and which folder is hovered.
  const [dragIds, setDragIds] = useState([]);
  const [dragOverFolder, setDragOverFolder] = useState(null);

  const [typeAnchor, setTypeAnchor] = useState(null);
  const [scopeAnchor, setScopeAnchor] = useState(null);
  const [sortAnchor, setSortAnchor] = useState(null);
  const [actionsAnchor, setActionsAnchor] = useState(null);

  // List view is a tree, as in VS Code's Explorer: folders open in place.
  // \`expanded\` holds the open folders, \`children\` what each one holds once
  // loaded, and \`focusedRow\` the row the arrow keys move from.
  const [expanded, setExpanded] = useState({});
  const [children, setChildren] = useState({});
  const [focusedRow, setFocusedRow] = useState(null);

  const fileInputRef = useRef(null);
  const folderIdRef = useRef(folderId);
  folderIdRef.current = folderId;

  const trashed = scope === "trash";

  // Palette tuned to sit correctly on both the light and dark dashboard themes.
  const tileBg = darkMode ? "rgba(255,255,255,0.06)" : "#f5f6f8";
  const tileHoverBg = darkMode ? "rgba(255,255,255,0.12)" : "#eceff3";
  const borderColor = darkMode ? "rgba(255,255,255,0.12)" : "#e6e9ee";
  const panelBg = darkMode ? "rgba(255,255,255,0.03)" : "#fbfcfd";

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await browseMedia({ folderId, search, sort, type, trashed });
      setData(result);
    } catch (err) {
      setError("Couldn't load the media library. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [folderId, search, sort, type, trashed]);

  // One folder's contents for the tree. Folders hold more than the 40 the
  // main view loads, so a folder opened in the tree shows all of it.
  const loadChildren = useCallback(
    async (id) => {
      setChildren((current) => ({ ...current, [id]: { ...current[id], loading: true } }));
      try {
        const result = await browseMedia({ folderId: id, sort, type, trashed, limit: 200 });
        setChildren((current) => ({
          ...current,
          [id]: { folders: result.folders, files: result.files, loading: false },
        }));
      } catch (err) {
        setChildren((current) => ({ ...current, [id]: { folders: [], files: [], loading: false, failed: true } }));
      }
    },
    [sort, type, trashed]
  );

  const toggleFolder = (id) => {
    if (expanded[id]) {
      setExpanded(({ [id]: _closed, ...rest }) => rest);
      return;
    }
    setExpanded((current) => ({ ...current, [id]: true }));
    if (!children[id]) loadChildren(id);
  };

  // A different folder, filter or search starts the tree closed.
  useEffect(() => {
    setExpanded({});
    setChildren({});
    setFocusedRow(null);
  }, [folderId, search, sort, type, trashed]);

  // After any reload (an upload, a move, a rename) the open folders reload too.
  const expandedRef = useRef(expanded);
  expandedRef.current = expanded;
  useEffect(() => {
    Object.keys(expandedRef.current).forEach((id) => loadChildren(Number(id)));
  }, [data, loadChildren]);

  // Debounce only the search box; every other change reloads immediately.
  useEffect(() => {
    const timer = setTimeout(() => setSearch(searchInput), 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    if (open) load();
  }, [open, load]);

  useEffect(() => {
    if (!open) {
      setSelected([]);
      setSearchInput("");
      setSearch("");
      setCreatingFolder(false);
      setRenameTarget(null);
      setError(null);
    }
  }, [open]);

  // Every file on screen, in the folder and inside folders opened in the tree.
  const knownFiles = useMemo(() => {
    const byId = new Map(data.files.map((file) => [file.id, file]));
    Object.values(children).forEach((node) => (node.files ?? []).forEach((file) => byId.set(file.id, file)));
    return [...byId.values()];
  }, [data.files, children]);

  const selectedFiles = useMemo(
    () => knownFiles.filter((file) => selected.includes(file.id)),
    [knownFiles, selected]
  );

  const detail = selectedFiles[selectedFiles.length - 1];

  // Selected files that don't meet the field's required size.
  const misfits = requiredSize
    ? selectedFiles.filter((file) => !matchesSize(file, requiredSize))
    : [];

  const toggleSelect = (file) => {
    setSelected((current) => {
      if (current.includes(file.id)) return current.filter((id) => id !== file.id);
      return multiple ? [...current, file.id] : [file.id];
    });
  };

  const openFolder = (id) => {
    setSelected([]);
    setFolderId(id);
  };

  const handleUpload = async (event) => {
    const input = event.target;
    let files = Array.from(input.files ?? []);
    if (!files.length) return;
    setError(null);

    // Opened from a field with a fixed size: measure each image in the browser
    // and upload only those that fit, so wrong sizes never reach the library.
    let rejection = null;
    if (requiredSize) {
      const measured = await Promise.all(
        files.map(async (file) => ({ file, size: await readImageSize(file) }))
      );
      const rejected = measured.filter(({ size }) => !matchesSize(size, requiredSize));
      files = measured.filter(({ size }) => matchesSize(size, requiredSize)).map(({ file }) => file);

      if (rejected.length) {
        const list = rejected
          .map(({ file, size }) => \`\${file.name} (\${size ? formatDimensions(size) : "unreadable"})\`)
          .join(", ");
        rejection = \`Not uploaded — images here must be exactly \${formatDimensions(
          requiredSize
        )} px: \${list}.\`;
        setError(rejection);
      }
      if (!files.length) {
        input.value = "";
        return;
      }
    }

    setUploadProgress(0);
    try {
      const uploaded = await uploadMedia(files, folderId, setUploadProgress);
      await load();
      // load() clears errors; keep telling them which files were refused.
      if (rejection) setError(rejection);
      setSelected(multiple ? uploaded.map((file) => file.id) : [uploaded[0].id]);
    } catch (err) {
      setError(err.response?.data?.message ?? "Upload failed.");
    } finally {
      setUploadProgress(null);
      input.value = "";
    }
  };

  const handleCreateFolder = async () => {
    if (!newFolderName.trim()) return;
    try {
      await createFolder(newFolderName.trim(), folderId);
      setNewFolderName("");
      setCreatingFolder(false);
      await load();
    } catch (err) {
      setError(err.response?.data?.message ?? "Couldn't create the folder.");
    }
  };

  const handleRename = async () => {
    if (!renameValue.trim() || !renameTarget) return;
    try {
      if (renameTarget.kind === "folder") {
        await renameFolder(renameTarget.id, renameValue.trim());
      } else {
        await updateFile(renameTarget.id, { name: renameValue.trim() });
      }
      setRenameTarget(null);
      await load();
    } catch (err) {
      setError(err.response?.data?.message ?? "Couldn't rename that item.");
    }
  };

  const handleTrashSelection = async () => {
    setActionsAnchor(null);
    try {
      await Promise.all(selectedFiles.map((file) => deleteFile(file.id)));
      setSelected([]);
      await load();
    } catch (err) {
      setError("Couldn't move the selection to the recycle bin.");
    }
  };

  const handleRestoreSelection = async () => {
    setActionsAnchor(null);
    try {
      await Promise.all(selectedFiles.map((file) => restoreFile(file.id)));
      setSelected([]);
      await load();
    } catch (err) {
      setError("Couldn't restore the selection.");
    }
  };

  const handleDeleteFolder = async (id) => {
    try {
      await deleteFolder(id);
      await load();
    } catch (err) {
      setError("Couldn't move that folder to the recycle bin.");
    }
  };

  const handleAltChange = async (file, alt) => {
    if ((file.alt ?? "") === alt) return;
    await updateFile(file.id, { alt });
    const withAlt = (item) => (item.id === file.id ? { ...item, alt } : item);
    setData((current) => ({ ...current, files: current.files.map(withAlt) }));
    setChildren((current) =>
      Object.fromEntries(
        Object.entries(current).map(([id, node]) => [id, { ...node, files: (node.files ?? []).map(withAlt) }])
      )
    );
  };

  // Dragging a selected file carries the whole selection; dragging an
  // unselected one carries just that file.
  const handleDragStart = (event, file) => {
    const ids = selected.includes(file.id) ? selected : [file.id];
    setDragIds(ids);
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", String(ids.join(",")));
  };

  const handleDragEnd = () => {
    setDragIds([]);
    setDragOverFolder(null);
  };

  const handleDropOnFolder = async (event, folderId) => {
    event.preventDefault();
    setDragOverFolder(null);
    const ids = dragIds.length ? dragIds : [];
    setDragIds([]);
    // Dropping into the folder the files already live in is a no-op.
    if (!ids.length || folderId === folderIdRef.current) return;
    try {
      await moveFiles(ids, folderId);
      setSelected([]);
      await load();
    } catch (err) {
      setError("Couldn't move the selection into that folder.");
    }
  };

  const handleInsert = () => {
    if (misfits.length) return;
    onInsert(multiple ? selectedFiles : selectedFiles[0] ?? null);
    onClose();
  };

  const toolbarButtonSx = {
    textTransform: "none",
    borderRadius: "8px",
    boxShadow: "none",
    minHeight: isMobile ? 34 : 42,
    px: isMobile ? 1.25 : 2,
    ...(isMobile && {
      fontSize: "0.75rem",
      "& .MuiIcon-root": { fontSize: "18px !important" },
      "& .MuiButton-startIcon": { mr: 0.5 },
      "& .MuiButton-endIcon": { ml: 0.25 },
    }),
  };

  // Square icon-only toolbar buttons (new folder, refresh).
  const iconButtonSx = { ...toolbarButtonSx, px: isMobile ? 0.75 : 1.5, minWidth: isMobile ? 36 : 48 };

  const currentType = TYPE_OPTIONS.find((option) => option.value === type) ?? TYPE_OPTIONS[0];
  const currentScope = SCOPE_OPTIONS.find((option) => option.value === scope) ?? SCOPE_OPTIONS[0];

  const renderFolderTile = (folder) => (
    <Box
      key={\`folder-\${folder.id}\`}
      onDragOver={(event) => {
        if (!dragIds.length) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
        setDragOverFolder(folder.id);
      }}
      onDragLeave={() => setDragOverFolder((id) => (id === folder.id ? null : id))}
      onDrop={(event) => handleDropOnFolder(event, folder.id)}
      sx={{
        position: "relative",
        borderRadius: "10px",
        bgcolor: dragOverFolder === folder.id ? (darkMode ? "rgba(27,116,255,0.28)" : "#dbe9ff") : tileBg,
        outline: dragOverFolder === folder.id ? \`2px dashed \${BLUE}\` : "none",
        outlineOffset: "-2px",
        cursor: "pointer",
        aspectRatio: "3 / 2",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 1,
        transition: "background-color .15s",
        "&:hover": { bgcolor: tileHoverBg },
        "&:hover .tile-actions": { opacity: 1 },
      }}
      onDoubleClick={() => openFolder(folder.id)}
      onClick={() => openFolder(folder.id)}
    >
      <Icon
        sx={{
          fontSize: isMobile ? "40px !important" : "56px !important",
          color: darkMode ? "#c9d3e0" : "#5b6b80",
        }}
      >
        folder_open
      </Icon>
      <MDTypography variant="button" fontWeight="regular" sx={{ px: 1 }} noWrap>
        {folder.name}
      </MDTypography>

      <Box
        className="tile-actions"
        sx={{ position: "absolute", top: 4, right: 4, opacity: 0, transition: "opacity .15s" }}
      >
        <Tooltip title="Rename folder">
          <IconButton
            size="small"
            onClick={(event) => {
              event.stopPropagation();
              setRenameTarget({ kind: "folder", id: folder.id });
              setRenameValue(folder.name);
            }}
          >
            <Icon fontSize="small">drive_file_rename_outline</Icon>
          </IconButton>
        </Tooltip>
        <Tooltip title="Move folder to recycle bin">
          <IconButton
            size="small"
            onClick={(event) => {
              event.stopPropagation();
              handleDeleteFolder(folder.id);
            }}
          >
            <Icon fontSize="small" color="error">
              delete_outline
            </Icon>
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );

  const actualSize = (file) =>
    file.width && file.height ? \`\${formatDimensions(file)} px\` : "size unknown";

  const renderFileTile = (file) => {
    const isSelected = selected.includes(file.id);
    const isImage = (file.mimeType ?? "").startsWith("image/");
    const fits = matchesSize(file, requiredSize);
    return (
      <Box
        key={\`file-\${file.id}\`}
        onClick={() => toggleSelect(file)}
        draggable={!trashed}
        onDragStart={(event) => handleDragStart(event, file)}
        onDragEnd={handleDragEnd}
        sx={{
          position: "relative",
          borderRadius: "10px",
          overflow: "hidden",
          bgcolor: tileBg,
          // Wrong-sized images stay visible (they can still be renamed or
          // deleted) but are faded so the ones that fit stand out.
          opacity: dragIds.includes(file.id) ? 0.4 : fits ? 1 : 0.55,
          cursor: trashed ? "pointer" : "grab",
          aspectRatio: "3 / 2",
          display: "flex",
          flexDirection: "column",
          outline: isSelected ? \`2px solid \${BLUE}\` : "none",
          outlineOffset: "-2px",
          "&:hover": { bgcolor: tileHoverBg },
        }}
      >
        <Box sx={{ flexGrow: 1, minHeight: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {isImage ? (
            <Box
              component="img"
              src={getImageUrl(file.thumbnailUrl ?? file.url)}
              alt={file.alt ?? file.name}
              loading="lazy"
              sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          ) : (
            <Icon sx={{ fontSize: "48px !important", color: darkMode ? "#c9d3e0" : "#5b6b80" }}>
              insert_drive_file
            </Icon>
          )}
        </Box>

        <Box sx={{ px: 1, py: 0.75, bgcolor: darkMode ? "rgba(0,0,0,0.25)" : "#fff" }}>
          <MDTypography variant="caption" noWrap display="block">
            {file.name}
          </MDTypography>
        </Box>

        {!fits && (
          <Box
            sx={{
              position: "absolute",
              top: 6,
              left: 6,
              px: 0.5,
              py: 0.125,
              borderRadius: "4px",
              bgcolor: "rgba(211,47,47,0.92)",
              color: "#fff",
              fontSize: "0.55rem",
              fontWeight: 600,
              lineHeight: 1.3,
              whiteSpace: "nowrap",
            }}
          >
            {actualSize(file)}
          </Box>
        )}

        {isSelected && (
          <Box
            sx={{
              position: "absolute",
              top: 6,
              right: 6,
              width: 22,
              height: 22,
              borderRadius: "50%",
              bgcolor: BLUE,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon sx={{ color: "#fff", fontSize: "16px !important" }}>check</Icon>
          </Box>
        )}
      </Box>
    );
  };

  // VS Code's file icon colours, by kind of file.
  const fileIcon = (file) => {
    const mime = file.mimeType ?? "";
    if (mime.startsWith("image/")) return { name: "image", color: "#a074c4" };
    if (mime.startsWith("video/")) return { name: "movie", color: "#e37933" };
    if (mime === "application/pdf") return { name: "picture_as_pdf", color: "#e5534b" };
    return { name: "description", color: "#519aba" };
  };

  // The tree flattened into the rows on screen, each with its depth.
  const treeRows = useMemo(() => {
    const rows = [];
    const walk = (folders, files, depth) => {
      folders.forEach((folder) => {
        rows.push({ key: \`folder-\${folder.id}\`, kind: "folder", item: folder, depth });
        if (!expanded[folder.id]) return;
        const node = children[folder.id];
        if (!node || node.loading) {
          rows.push({ key: \`loading-\${folder.id}\`, kind: "note", text: "Loading…", depth: depth + 1 });
        } else if (node.failed) {
          rows.push({ key: \`failed-\${folder.id}\`, kind: "note", text: "Couldn't open this folder.", depth: depth + 1 });
        } else if (!node.folders.length && !node.files.length) {
          rows.push({ key: \`empty-\${folder.id}\`, kind: "note", text: "Empty", depth: depth + 1 });
        } else {
          walk(node.folders, node.files, depth + 1);
        }
      });
      files.forEach((file) => rows.push({ key: \`file-\${file.id}\`, kind: "file", item: file, depth }));
    };
    walk(data.folders, data.files, 0);
    return rows;
  }, [data.folders, data.files, expanded, children]);

  const focusableRows = treeRows.filter((row) => row.kind !== "note");
  const treeRef = useRef(null);

  const focusRow = (key) => {
    setFocusedRow(key);
    treeRef.current?.querySelector(\`[data-row="\${key}"]\`)?.focus();
  };

  // The arrow keys as in VS Code: up and down move, right opens a folder (or
  // steps into it), left closes it; Enter or Space opens a folder or picks a file.
  const handleTreeKeyDown = (event) => {
    // The row with focus; the remembered one can lag a moment behind it.
    const current = event.target.closest?.("[data-row]")?.dataset.row ?? focusedRow;
    const index = focusableRows.findIndex((row) => row.key === current);
    const row = focusableRows[index];
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = focusableRows[Math.max(0, Math.min(focusableRows.length - 1, index + (event.key === "ArrowDown" ? 1 : -1)))];
      if (next) focusRow(next.key);
      return;
    }
    if (!row) return;
    if (event.key === "ArrowRight" && row.kind === "folder") {
      event.preventDefault();
      if (!expanded[row.item.id]) toggleFolder(row.item.id);
      else if (focusableRows[index + 1]?.depth > row.depth) focusRow(focusableRows[index + 1].key);
    } else if (event.key === "ArrowLeft" && row.kind === "folder" && expanded[row.item.id]) {
      event.preventDefault();
      toggleFolder(row.item.id);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (row.kind === "folder") toggleFolder(row.item.id);
      else toggleSelect(row.item);
    }
  };

  const INDENT = 16;
  const guideColor = darkMode ? "rgba(255,255,255,0.12)" : "#dfe3e8";

  const renderTreeRow = (row) => {
    const pad = 8 + row.depth * INDENT;
    // A faint line for each level the row sits inside, as VS Code draws.
    const guides = Array.from({ length: row.depth }, (_, level) => (
      <Box
        key={level}
        sx={{ position: "absolute", top: 0, bottom: 0, left: 8 + level * INDENT + 7, width: "1px", bgcolor: guideColor }}
      />
    ));

    if (row.kind === "note") {
      return (
        <Box key={row.key} sx={{ position: "relative", height: 26, display: "flex", alignItems: "center", pl: \`\${pad + 22}px\` }}>
          {guides}
          <MDTypography variant="caption" color="text" sx={{ fontStyle: "italic" }}>
            {row.text}
          </MDTypography>
        </Box>
      );
    }

    const isFolder = row.kind === "folder";
    const { item } = row;
    const isOpen = isFolder && Boolean(expanded[item.id]);
    const isSelected = !isFolder && selected.includes(item.id);
    const fits = isFolder || matchesSize(item, requiredSize);
    const icon = isFolder ? { name: isOpen ? "folder_open" : "folder", color: "#dcb67a" } : fileIcon(item);

    return (
      <Box
        key={row.key}
        data-row={row.key}
        role="treeitem"
        aria-level={row.depth + 1}
        aria-expanded={isFolder ? isOpen : undefined}
        aria-selected={isFolder ? undefined : isSelected}
        tabIndex={row.key === (focusedRow ?? focusableRows[0]?.key) ? 0 : -1}
        onFocus={() => setFocusedRow(row.key)}
        onClick={() => {
          setFocusedRow(row.key);
          if (isFolder) toggleFolder(item.id);
          else toggleSelect(item);
        }}
        // Double-clicking a folder opens it as the current folder.
        onDoubleClick={isFolder ? () => openFolder(item.id) : undefined}
        draggable={!isFolder && !trashed}
        onDragStart={isFolder ? undefined : (event) => handleDragStart(event, item)}
        onDragEnd={isFolder ? undefined : handleDragEnd}
        onDragOver={
          isFolder
            ? (event) => {
                if (!dragIds.length) return;
                event.preventDefault();
                event.dataTransfer.dropEffect = "move";
                setDragOverFolder(item.id);
              }
            : undefined
        }
        onDragLeave={isFolder ? () => setDragOverFolder((id) => (id === item.id ? null : id)) : undefined}
        onDrop={isFolder ? (event) => handleDropOnFolder(event, item.id) : undefined}
        sx={{
          position: "relative",
          height: 26,
          display: "flex",
          alignItems: "center",
          gap: 0.75,
          pl: \`\${pad}px\`,
          pr: 1.5,
          cursor: "pointer",
          userSelect: "none",
          outline: "none",
          opacity: !isFolder && dragIds.includes(item.id) ? 0.4 : fits ? 1 : 0.55,
          bgcolor:
            isFolder && dragOverFolder === item.id
              ? (darkMode ? "rgba(27,116,255,0.28)" : "#dbe9ff")
              : isSelected
              ? (darkMode ? "rgba(27,116,255,0.24)" : "#e4edfb")
              : "transparent",
          "&:hover": { bgcolor: isSelected ? undefined : tileBg },
          "&:focus-visible": { boxShadow: \`inset 0 0 0 1px \${BLUE}\` },
        }}
      >
        {guides}
        <Box sx={{ width: 16, display: "flex", justifyContent: "center", flexShrink: 0 }}>
          {isFolder && (
            <Icon sx={{ fontSize: "18px !important", color: darkMode ? "#c9d3e0" : "#5b6b80" }}>
              {isOpen ? "expand_more" : "chevron_right"}
            </Icon>
          )}
        </Box>
        <Icon sx={{ fontSize: "18px !important", color: icon.color, flexShrink: 0 }}>{icon.name}</Icon>
        <MDTypography variant="button" fontWeight="regular" noWrap sx={{ flexGrow: 1, minWidth: 0, fontSize: "0.8125rem" }}>
          {item.name}
          {!fits && (
            <MDTypography component="span" variant="caption" color="error" sx={{ ml: 1 }}>
              {actualSize(item)} — doesn&apos;t fit here
            </MDTypography>
          )}
        </MDTypography>
        <MDTypography variant="caption" color="text" sx={{ width: isMobile ? 64 : 80, flexShrink: 0, textAlign: "right", opacity: 0.8 }}>
          {isFolder ? \`\${item.fileCount} \${item.fileCount === 1 ? "file" : "files"}\` : formatSize(item.size)}
        </MDTypography>
        {!isMobile && (
          <MDTypography variant="caption" color="text" sx={{ width: 110, flexShrink: 0, textAlign: "right", opacity: 0.8 }}>
            {isFolder ? "" : formatDate(item.createdAt)}
          </MDTypography>
        )}
      </Box>
    );
  };

  const renderTree = () => (
    <MDBox sx={{ border: \`1px solid \${borderColor}\`, borderRadius: "8px", overflow: "hidden" }}>
      <MDBox
        display="flex"
        alignItems="center"
        // The same spacing as the rows, so each heading sits over its column.
        sx={{ height: 28, pl: "30px", pr: 1.5, gap: 0.75, bgcolor: panelBg, borderBottom: \`1px solid \${borderColor}\` }}
      >
        {[["Name", { flexGrow: 1 }], ["Size", { width: isMobile ? 64 : 80, textAlign: "right" }], ...(isMobile ? [] : [["Added", { width: 110, textAlign: "right" }]])].map(
          ([label, sx]) => (
            <MDTypography
              key={label}
              variant="caption"
              fontWeight="bold"
              color="text"
              sx={{ ...sx, flexShrink: 0, textTransform: "uppercase", letterSpacing: "0.06em", fontSize: "0.6875rem", ml: label === "Name" ? 3 : 0 }}
            >
              {label}
            </MDTypography>
          )
        )}
      </MDBox>
      <MDBox ref={treeRef} role="tree" aria-multiselectable={Boolean(multiple)} onKeyDown={handleTreeKeyDown} py={0.5}>
        {treeRows.map(renderTreeRow)}
      </MDBox>
    </MDBox>
  );

  // On mobile a small thumbnail sits beside the name and size, so the alt text
  // and actions stay on screen instead of below a full-width preview.
  const renderDetails = () => (
    <>
      <MDBox
        display="flex"
        flexDirection={isMobile ? "row" : "column"}
        alignItems={isMobile ? "center" : "stretch"}
        gap={isMobile ? 1.5 : 0}
        mb={isMobile ? 1.5 : 2}
      >
        <Box
          component="img"
          src={getImageUrl(detail.url)}
          alt={detail.alt ?? detail.name}
          sx={
            isMobile
              ? {
                  width: 72,
                  height: 72,
                  flexShrink: 0,
                  objectFit: "cover",
                  borderRadius: "8px",
                  bgcolor: tileBg,
                  display: "block",
                }
              : {
                  width: "100%",
                  // Keeps a tall portrait image from pushing the details out of view.
                  maxHeight: 260,
                  objectFit: "contain",
                  borderRadius: "10px",
                  mb: 2,
                  bgcolor: tileBg,
                  display: "block",
                }
          }
        />
        <MDBox minWidth={0}>
          <MDTypography
            variant="button"
            fontWeight="medium"
            display="block"
            sx={{ wordBreak: "break-word" }}
          >
            {detail.name}
          </MDTypography>
          <MDTypography variant="caption" color="text" display="block">
            {detail.width && detail.height ? \`\${detail.width} × \${detail.height} · \` : ""}
            {formatSize(detail.size)} · {formatDate(detail.createdAt)}
          </MDTypography>
          {!matchesSize(detail, requiredSize) && (
            <MDTypography variant="caption" color="error" fontWeight="medium" display="block" mt={0.5}>
              This field needs {formatDimensions(requiredSize)} px, so this image can&apos;t be used
              here.
            </MDTypography>
          )}
        </MDBox>
      </MDBox>

      <TextField
        key={detail.id}
        size="small"
        fullWidth
        label="Alt text"
        defaultValue={detail.alt ?? ""}
        onBlur={(event) => handleAltChange(detail, event.target.value)}
        helperText="Describes the image for screen readers and search."
      />

      <MDBox display="flex" gap={1} mt={1.5}>
        <MDButton
          size="small"
          variant="outlined"
          color="secondary"
          sx={{ borderColor }}
          onClick={() => {
            setRenameTarget({ kind: "file", id: detail.id });
            setRenameValue(detail.name);
          }}
          startIcon={<Icon>drive_file_rename_outline</Icon>}
        >
          Rename
        </MDButton>
        {trashed ? (
          <MDButton
            size="small"
            variant="text"
            color="info"
            onClick={handleRestoreSelection}
            startIcon={<Icon>restore_from_trash</Icon>}
          >
            Restore
          </MDButton>
        ) : (
          <MDButton
            size="small"
            variant="text"
            color="error"
            onClick={handleTrashSelection}
            startIcon={<Icon>delete_outline</Icon>}
          >
            Delete
          </MDButton>
        )}
      </MDBox>
    </>
  );

  const isEmpty = !loading && !data.folders.length && !data.files.length;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xl"
      fullWidth
      PaperProps={{
        sx: isMobile
          ? {
              borderRadius: "12px",
              m: 1,
              width: "calc(100% - 16px)",
              maxWidth: "calc(100% - 16px)",
              height: "92vh",
              maxHeight: "92vh",
            }
          : { borderRadius: "14px", height: "88vh", maxHeight: "88vh" },
      }}
    >
      {/* Header */}
      <MDBox
        px={isMobile ? 2 : 3}
        py={isMobile ? 1 : 2}
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        flexShrink={0}
      >
        <MDTypography variant={isMobile ? "h6" : "h5"} fontWeight="bold">
          Media gallery
        </MDTypography>
        <IconButton
          onClick={onClose}
          aria-label="Close media gallery"
          sx={{ color: darkMode ? "#fff" : "inherit" }}
        >
          <Icon>close</Icon>
        </IconButton>
      </MDBox>
      <Divider sx={{ m: 0 }} />

      {/* Toolbar */}
      <MDBox px={isMobile ? 2 : 3} pt={isMobile ? 1.5 : 2.5} flexShrink={0}>
        <MDBox
          display="flex"
          flexWrap="wrap"
          alignItems="center"
          gap={isMobile ? 1 : 1.5}
          mb={isMobile ? 1.5 : 2}
        >
          <MDButton
            variant="contained"
            color="info"
            sx={toolbarButtonSx}
            disabled={uploadProgress !== null || trashed}
            onClick={() => fileInputRef.current?.click()}
            startIcon={<Icon>file_upload</Icon>}
          >
            {uploadProgress !== null ? \`Uploading \${uploadProgress}%\` : "Upload"}
          </MDButton>

          <Tooltip title="New folder">
            <span>
              <MDButton
                variant="contained"
                color="info"
                sx={iconButtonSx}
                disabled={trashed}
                onClick={() => setCreatingFolder((value) => !value)}
              >
                <Icon>create_new_folder</Icon>
              </MDButton>
            </span>
          </Tooltip>

          <Tooltip title="Refresh">
            <span>
              <MDButton
                variant="contained"
                color="info"
                sx={iconButtonSx}
                disabled={loading}
                onClick={load}
              >
                <Icon>refresh</Icon>
              </MDButton>
            </span>
          </Tooltip>

          <MDButton
            variant="contained"
            color="info"
            sx={toolbarButtonSx}
            onClick={(event) => setTypeAnchor(event.currentTarget)}
            startIcon={isMobile ? undefined : <Icon>filter_alt</Icon>}
            endIcon={<Icon>expand_more</Icon>}
          >
            ( {currentType.label} )
          </MDButton>

          <MDButton
            variant="contained"
            color="info"
            sx={toolbarButtonSx}
            onClick={(event) => setScopeAnchor(event.currentTarget)}
            startIcon={isMobile ? undefined : <Icon>visibility</Icon>}
            endIcon={<Icon>expand_more</Icon>}
          >
            ( {currentScope.label} )
          </MDButton>
        </MDBox>

        {/* Search */}
        <MDBox display="flex" alignItems="stretch" mb={isMobile ? 1.5 : 2} sx={{ maxWidth: 380 }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Search in current folder"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderTopRightRadius: 0,
                borderBottomRightRadius: 0,
                height: isMobile ? 36 : 42,
              },
            }}
          />
          <MDButton
            variant="outlined"
            color="secondary"
            onClick={() => setSearch(searchInput)}
            sx={{
              minWidth: isMobile ? 40 : 52,
              px: 0,
              borderTopLeftRadius: 0,
              borderBottomLeftRadius: 0,
              borderColor,
            }}
          >
            <Icon>search</Icon>
          </MDButton>
        </MDBox>

        {requiredSize && (
          <MDBox
            display="flex"
            alignItems="center"
            gap={0.75}
            mb={isMobile ? 1.5 : 2}
            px={1.25}
            py={0.75}
            sx={{ borderRadius: "8px", bgcolor: darkMode ? "rgba(27,116,255,0.15)" : "#eaf2ff" }}
          >
            <Icon fontSize="small" sx={{ color: BLUE, flexShrink: 0 }}>
              straighten
            </Icon>
            <MDTypography variant="caption" fontWeight="medium">
              This field needs images of exactly {formatDimensions(requiredSize)} px. Other sizes
              can&apos;t be uploaded or inserted here.
            </MDTypography>
          </MDBox>
        )}

        {creatingFolder && (
          <MDBox display="flex" gap={1} mb={2}>
            <TextField
              size="small"
              autoFocus
              placeholder="Folder name"
              value={newFolderName}
              onChange={(event) => setNewFolderName(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && handleCreateFolder()}
            />
            <MDButton variant="gradient" color="info" onClick={handleCreateFolder}>
              Create
            </MDButton>
            <MDButton variant="text" color="dark" onClick={() => setCreatingFolder(false)}>
              Cancel
            </MDButton>
          </MDBox>
        )}

        <input
          ref={fileInputRef}
          type="file"
          hidden
          multiple
          accept="image/*"
          onChange={handleUpload}
        />
      </MDBox>

      <Divider sx={{ m: 0 }} />

      {/* Breadcrumb + view controls */}
      <MDBox
        px={isMobile ? 2 : 3}
        py={isMobile ? 1 : 1.5}
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        flexWrap="wrap"
        gap={1}
        flexShrink={0}
      >
        <MDBox display="flex" alignItems="center" gap={0.5} flexWrap="wrap">
          <Icon sx={{ color: BLUE, mr: 0.5 }}>photo_library</Icon>
          {data.breadcrumbs.map((crumb, index) => {
            const isLast = index === data.breadcrumbs.length - 1;
            return (
              <MDBox
                key={crumb.id ?? "root"}
                display="flex"
                alignItems="center"
                gap={0.5}
                onDragOver={(event) => {
                  if (!dragIds.length || isLast) return;
                  event.preventDefault();
                  event.dataTransfer.dropEffect = "move";
                }}
                onDrop={(event) => !isLast && handleDropOnFolder(event, crumb.id)}
                sx={{
                  px: !isLast && dragIds.length ? 0.5 : 0,
                  borderRadius: "4px",
                  bgcolor: !isLast && dragIds.length ? (darkMode ? "rgba(255,255,255,0.06)" : "#f0f4fa") : "transparent",
                }}
              >
                {index > 0 && (
                  <MDTypography variant="button" color="text">
                    /
                  </MDTypography>
                )}
                <MDTypography
                  variant="button"
                  fontWeight={isLast ? "medium" : "regular"}
                  sx={{
                    color: isLast ? undefined : BLUE,
                    cursor: isLast ? "default" : "pointer",
                  }}
                  onClick={() => !isLast && openFolder(crumb.id)}
                >
                  {crumb.name}
                </MDTypography>
              </MDBox>
            );
          })}
        </MDBox>

        <MDBox display="flex" alignItems="center" gap={1} flexWrap="wrap">
          <MDButton
            variant="outlined"
            color="secondary"
            sx={{ ...toolbarButtonSx, borderColor }}
            onClick={(event) => setSortAnchor(event.currentTarget)}
            startIcon={<Icon>sort_by_alpha</Icon>}
            endIcon={<Icon>expand_more</Icon>}
          >
            Sort
          </MDButton>

          <MDButton
            variant="outlined"
            color="secondary"
            sx={{ ...toolbarButtonSx, borderColor }}
            disabled={!selected.length}
            onClick={(event) => setActionsAnchor(event.currentTarget)}
            startIcon={<Icon>touch_app</Icon>}
          >
            Actions
          </MDButton>

          <MDBox display="flex" sx={{ border: \`1px solid \${borderColor}\`, borderRadius: "8px" }}>
            <Tooltip title="Grid view">
              <IconButton
                size={isMobile ? "small" : "medium"}
                onClick={() => setView("grid")}
                sx={{ borderRadius: "8px", color: view === "grid" ? BLUE : (darkMode ? "#fff" : "inherit") }}
              >
                <Icon>grid_view</Icon>
              </IconButton>
            </Tooltip>
            <Tooltip title="List view">
              <IconButton
                size={isMobile ? "small" : "medium"}
                onClick={() => setView("list")}
                sx={{ borderRadius: "8px", color: view === "list" ? BLUE : (darkMode ? "#fff" : "inherit") }}
              >
                <Icon>view_list</Icon>
              </IconButton>
            </Tooltip>
          </MDBox>

          {/* On mobile the details show below the grid whenever a file is selected. */}
          {!isMobile && (
            <Tooltip title={panelOpen ? "Hide details panel" : "Show details panel"}>
              <IconButton
                onClick={() => setPanelOpen((value) => !value)}
                sx={{ border: \`1px solid \${borderColor}\`, borderRadius: "8px", color: darkMode ? "#fff" : "inherit" }}
              >
                <Icon>{panelOpen ? "last_page" : "first_page"}</Icon>
              </IconButton>
            </Tooltip>
          )}
        </MDBox>
      </MDBox>

      <Divider sx={{ m: 0 }} />
      {uploadProgress !== null && <LinearProgress variant="determinate" value={uploadProgress} />}

      {/* Body */}
      <MDBox
        display="flex"
        flexDirection={isMobile ? "column" : "row"}
        flexGrow={1}
        minHeight={0}
      >
        <MDBox flexGrow={1} minHeight={0} sx={{ overflowY: "auto" }} p={isMobile ? 1.5 : 3}>
          {error && (
            <MDTypography variant="button" color="error" display="block" mb={2}>
              {error}
            </MDTypography>
          )}

          {loading ? (
            <MDBox display="flex" justifyContent="center" py={10}>
              <CircularProgress sx={{ color: LOADER_COLOR }} />
            </MDBox>
          ) : isEmpty ? (
            <MDBox textAlign="center" py={10}>
              <Icon sx={{ fontSize: "64px !important", color: darkMode ? "#5b6b80" : "#c3cbd6" }}>
                photo_library
              </Icon>
              <MDTypography variant="button" color="text" display="block" mt={1}>
                {trashed
                  ? "The recycle bin is empty."
                  : "This folder is empty. Upload an image to get started."}
              </MDTypography>
            </MDBox>
          ) : view === "grid" ? (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: \`repeat(auto-fill, minmax(\${isMobile ? 96 : 150}px, 1fr))\`,
                gap: isMobile ? 1 : 2,
              }}
            >
              {data.folders.map(renderFolderTile)}
              {data.files.map(renderFileTile)}
            </Box>
          ) : (
            renderTree()
          )}
        </MDBox>

        {/* Details: a strip below the grid on mobile, a side panel otherwise */}
        {isMobile
          ? detail && (
              <MDBox
                sx={{
                  flexShrink: 0,
                  maxHeight: "50%",
                  overflowY: "auto",
                  borderTop: \`1px solid \${borderColor}\`,
                  bgcolor: panelBg,
                }}
                px={2}
                py={1.5}
              >
                {renderDetails()}
              </MDBox>
            )
          : panelOpen && (
              <MDBox
                sx={{
                  width: 330,
                  flexShrink: 0,
                  borderLeft: \`1px solid \${borderColor}\`,
                  bgcolor: panelBg,
                  overflowY: "auto",
                }}
                p={2.5}
              >
                {detail ? (
                  renderDetails()
                ) : (
                  <MDBox
                    height="100%"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    flexDirection="column"
                  >
                    <Icon sx={{ fontSize: "96px !important", color: darkMode ? "#4a5768" : "#ccd3dc" }}>
                      image
                    </Icon>
                    <MDTypography variant="caption" color="text" mt={1}>
                      Select a file to see its details
                    </MDTypography>
                  </MDBox>
                )}
              </MDBox>
            )}
      </MDBox>

      <Divider sx={{ m: 0 }} />

      {/* Footer */}
      <MDBox
        px={isMobile ? 2 : 3}
        py={isMobile ? 1.25 : 2}
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        gap={1}
        flexShrink={0}
      >
        <MDBox display="flex" alignItems="center" flexWrap="wrap" columnGap={isMobile ? 1 : 2}>
          <MDBox display="flex" alignItems="center" gap={0.5}>
            <Icon fontSize="small" sx={{ color: darkMode ? "#c9d3e0" : "#5b6b80" }}>
              folder_open
            </Icon>
            <MDTypography variant="caption" color="text" sx={{ whiteSpace: "nowrap" }}>
              {data.folders.length} folders
            </MDTypography>
          </MDBox>
          <MDBox display="flex" alignItems="center" gap={0.5}>
            <Icon fontSize="small" sx={{ color: darkMode ? "#c9d3e0" : "#5b6b80" }}>
              insert_drive_file
            </Icon>
            <MDTypography variant="caption" color="text" sx={{ whiteSpace: "nowrap" }}>
              {data.total ?? data.files.length} files
            </MDTypography>
          </MDBox>
          {selected.length > 0 && (
            <MDTypography variant="caption" color="text" sx={{ whiteSpace: "nowrap" }}>
              · {selected.length} selected
            </MDTypography>
          )}
          {misfits.length > 0 && (
            <MDTypography variant="caption" color="error" fontWeight="medium" sx={{ flexBasis: "100%" }}>
              {misfits.length === selectedFiles.length && misfits.length === 1
                ? \`Needs \${formatDimensions(requiredSize)} px — this image is \${actualSize(misfits[0])}.\`
                : \`\${misfits.length} of \${selectedFiles.length} selected aren't \${formatDimensions(
                    requiredSize
                  )} px. Deselect them to insert.\`}
            </MDTypography>
          )}
        </MDBox>

        <MDButton
          variant="contained"
          color="info"
          sx={{ ...toolbarButtonSx, px: isMobile ? 2.5 : 4, flexShrink: 0 }}
          onClick={handleInsert}
          disabled={!selected.length || misfits.length > 0}
        >
          Insert
        </MDButton>
      </MDBox>

      {/* Dropdowns */}
      <Menu anchorEl={typeAnchor} open={Boolean(typeAnchor)} onClose={() => setTypeAnchor(null)}>
        {TYPE_OPTIONS.map((option) => (
          <MenuItem
            key={option.value}
            selected={option.value === type}
            onClick={() => {
              setType(option.value);
              setTypeAnchor(null);
            }}
          >
            <Icon sx={{ mr: 1 }}>{option.icon}</Icon>
            {option.label}
          </MenuItem>
        ))}
      </Menu>

      <Menu anchorEl={scopeAnchor} open={Boolean(scopeAnchor)} onClose={() => setScopeAnchor(null)}>
        {SCOPE_OPTIONS.map((option) => (
          <MenuItem
            key={option.value}
            selected={option.value === scope}
            onClick={() => {
              setScope(option.value);
              setSelected([]);
              setScopeAnchor(null);
            }}
          >
            <Icon sx={{ mr: 1 }}>{option.icon}</Icon>
            {option.label}
          </MenuItem>
        ))}
      </Menu>

      <Menu anchorEl={sortAnchor} open={Boolean(sortAnchor)} onClose={() => setSortAnchor(null)}>
        {SORT_OPTIONS.map((option) => (
          <MenuItem
            key={option.value}
            selected={option.value === sort}
            onClick={() => {
              setSort(option.value);
              setSortAnchor(null);
            }}
          >
            {option.label}
          </MenuItem>
        ))}
      </Menu>

      <Menu
        anchorEl={actionsAnchor}
        open={Boolean(actionsAnchor)}
        onClose={() => setActionsAnchor(null)}
      >
        {selectedFiles.length === 1 && (
          <MenuItem
            onClick={() => {
              setRenameTarget({ kind: "file", id: selectedFiles[0].id });
              setRenameValue(selectedFiles[0].name);
              setActionsAnchor(null);
            }}
          >
            <Icon sx={{ mr: 1 }}>drive_file_rename_outline</Icon>
            Rename
          </MenuItem>
        )}
        {trashed ? (
          <MenuItem onClick={handleRestoreSelection}>
            <Icon sx={{ mr: 1 }}>restore_from_trash</Icon>
            Restore
          </MenuItem>
        ) : (
          <MenuItem onClick={handleTrashSelection}>
            <Icon sx={{ mr: 1 }} color="error">
              delete_outline
            </Icon>
            Move to recycle bin
          </MenuItem>
        )}
      </Menu>

      {/* Rename dialog */}
      <Dialog open={Boolean(renameTarget)} onClose={() => setRenameTarget(null)} maxWidth="xs" fullWidth>
        <MDBox p={3}>
          <MDTypography variant="h6" mb={2}>
            Rename {renameTarget?.kind === "folder" ? "folder" : "file"}
          </MDTypography>
          <TextField
            fullWidth
            autoFocus
            size="small"
            value={renameValue}
            onChange={(event) => setRenameValue(event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && handleRename()}
          />
          <MDBox display="flex" justifyContent="flex-end" gap={1} mt={2}>
            <MDButton variant="text" color="dark" onClick={() => setRenameTarget(null)}>
              Cancel
            </MDButton>
            <MDButton variant="gradient" color="info" onClick={handleRename}>
              Save
            </MDButton>
          </MDBox>
        </MDBox>
      </Dialog>
    </Dialog>
  );
}

MediaGalleryDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onInsert: PropTypes.func.isRequired,
  multiple: PropTypes.bool,
  accept: PropTypes.oneOf(["image", "video", "document", "all"]),
  // Exact pixel size the calling field needs; other sizes can't be uploaded or inserted.
  requiredSize: PropTypes.shape({ width: PropTypes.number, height: PropTypes.number }),
};

export default MediaGalleryDialog;
`,G1=`import { useState, useEffect } from "react";
import PropTypes from "prop-types";

import Icon from "@mui/material/Icon";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";

import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDSnackbar from "components/MDSnackbar";
import MDButton from "components/MDButton";

import { useMaterialUIController } from "context";
import { getImageUrl } from "utils/imageHelper";

import MediaGalleryDialog from "./MediaGalleryDialog";
import { formatDimensions, parseSize } from "./imageSize";

/**
 * Replaces the dashed "Upload Hero Image" / "Tap or click to select tour images"
 * boxes: clicking opens the media gallery instead of the OS file picker.
 * Uploading still happens, just from inside the gallery.
 *
 * Value contract: reads and emits image **URL strings** (\`string\` for single,
 * \`string[]\` for multiple), because tours, events, hotels, vehicles and spaces
 * all store \`heroImage\` / \`galleryImages\` as URLs and existing rows hold
 * \`/uploads/...\` paths. Pass \`returns="object"\` for the full media file
 * (id, alt, dimensions) if a caller ever needs it.
 */
function MediaPickerField({
  label = null,
  hint = null,
  value = null,
  onChange,
  multiple = false,
  height = 220,
  disabled = false,
  returns = "url",
  accept = "image",
  onRemoveRequest = null,
  requiredSize = null,
  spotlight = "",
  onSpotlightChange = null,
  minItems = null,
  maxItems = null,
}) {
  const [open, setOpen] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [failedImages, setFailedImages] = useState({});
  const size = parseSize(requiredSize);
  // The required size is the hint, so what staff read and what is enforced
  // can't drift apart; any extra hint (e.g. a file-size limit) follows it.
  const limitHint = minItems && maxItems ? \`Requires \${minItems}–\${maxItems} photos\` : null;
  const hintText = [size && \`Recommended: \${formatDimensions(size)} px\`, limitHint, hint]
    .filter(Boolean)
    .join(" · ");
  const [controller] = useMaterialUIController();
  const { darkMode } = controller;
  // Says why picked images weren't added (already in the gallery, or over
  // its limit); they used to be dropped without a word.
  const [notice, setNotice] = useState(null);

    // Clear failed images whenever value changes
  useEffect(() => {
    setFailedImages({});
  }, [value]);

  // Accept either plain URL strings (what the forms hold) or media file objects.
  const normalise = (item) => {
    if (typeof item === "string") {
      return { id: item, url: item, name: item };
    }
    const resolvedUrl = item?.url || item?.file_path || item?.path || item?.thumbnailUrl || item?.originalUrl || "";
    return {
      ...item,
      id: item?.id ?? resolvedUrl,
      url: resolvedUrl,
      name: item?.name ?? resolvedUrl,
    };
  };

  const raw = multiple ? value ?? [] : value ? [value] : [];
  const items = raw.filter(Boolean).map(normalise);

  const emit = (nextItems) => {
    const payload =
      returns === "url"
        ? nextItems.map((item) => {
            if (typeof item === "string") return item;
            return item?.url || item?.file_path || item?.path || item?.thumbnailUrl || item?.originalUrl || "";
          })
        : nextItems;
    onChange(multiple ? payload : payload[0] ?? (returns === "url" ? "" : null));
  };

  // The spotlight is a gallery-only idea: one ticked image stands for the
  // record on listing cards and opens its public page.
  const spotlightPicker = Boolean(multiple && onSpotlightChange);
  const url = (item) => item?.url || item?.file_path || item?.path || item?.thumbnailUrl || item?.originalUrl || "";
  // Nothing ticked yet: the first image is what the record would show, so it
  // is drawn as the spotlight rather than leaving staff with no answer.
  const spotlightUrl = items.some((item) => url(item) === spotlight)
    ? spotlight
    : url(items[0] ?? {});

  // Callers that confirm before clearing (e.g. the tour hero image) pass
  // onRemoveRequest and clear the value themselves once confirmed.
  const remove = (id) => {
    if (onRemoveRequest) {
      onRemoveRequest(id);
      return;
    }
    const kept = items.filter((item) => item.id !== id);
    // Removing the ticked image hands the spotlight to whatever is left.
    if (spotlightPicker && items.find((item) => item.id === id && url(item) === spotlightUrl)) {
      onSpotlightChange(url(kept[0] ?? {}));
    }
    emit(kept);
  };

  const openPicker = () => {
    if (!disabled) setOpen(true);
  };

  const keyboardOpen = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openPicker();
    }
  };

  // Narrow callers (the SEO panel is only ~220px) need the contents to stay
  // inside the dashed border, so pad, centre and let long hints wrap.
  const compact = height < 180;

  const dashedBox = {
    border: \`2px dashed \${darkMode ? "#3d85cc" : "#1b74ff"}\`,
    borderRadius: "12px",
    backgroundColor: darkMode ? "rgba(255,255,255,0.05)" : "#f8f9fa",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    gap: 0.5,
    px: 1.5,
    py: 1,
    overflow: "hidden",
    cursor: disabled ? "not-allowed" : "pointer",
    transition: "background-color 0.2s, border-color 0.2s",
    "&:hover": {
      backgroundColor: disabled ? undefined : darkMode ? "rgba(255,255,255,0.1)" : "#e3f2fd",
    },
    "&:focus-visible": { outline: "2px solid", outlineColor: "info.main" },
  };

  return (
    <MDBox display="flex" flexDirection="column">
      {label && (
        <MDTypography variant="subtitle2" fontWeight="bold" mb={1}>
          {label}
        </MDTypography>
      )}

      {items.length === 0 ? (
        <MDBox
          onClick={openPicker}
          role="button"
          tabIndex={disabled ? -1 : 0}
          onKeyDown={keyboardOpen}
          sx={{ ...dashedBox, width: "100%", height }}
        >
          <Icon
            sx={{
              fontSize: \`\${compact ? 24 : 36}px !important\`,
              color: darkMode ? "#fff" : "#1b74ff",
            }}
          >
            photo_library
          </Icon>
          <MDTypography
            variant="button"
            fontWeight="medium"
            sx={{
              color: darkMode ? "#ffffff !important" : "inherit",
              maxWidth: "100%",
              lineHeight: 1.3,
            }}
          >
            Select an image from the Media Library
          </MDTypography>

          <MDBox display="flex" flexWrap="wrap" justifyContent="center" gap={1} mt={0.5} onClick={(e) => e.stopPropagation()}>
            <Button
              size="small"
              variant="contained"
              onClick={openPicker}
              disabled={disabled}
              startIcon={<Icon fontSize="small" sx={{ color: "#fff" }}>photo_library</Icon>}
              sx={{
                textTransform: "none",
                fontSize: "0.75rem",
                px: 2,
                py: 0.6,
                backgroundColor: "rgb(27, 116, 255)",
                color: "#fff",
                borderRadius: "8px",
                boxShadow: "0 2px 6px rgba(27, 116, 255, 0.3)",
                "&:hover": { backgroundColor: "#1558c0" },
              }}
            >
              Choose from Media Library
            </Button>
          </MDBox>

          {hintText && (
            <MDTypography
              variant="caption"
              sx={{
                color: darkMode ? "#ffffff !important" : "inherit",
                maxWidth: "100%",
                lineHeight: 1.3,
                mt: 0.5,
              }}
            >
              {hintText}
            </MDTypography>
          )}
        </MDBox>
      ) : (
        <MDBox display="flex" flexWrap="wrap" gap={2}>
          {items.map((item) => (
            <MDBox
              key={item.id}
              position="relative"
              sx={{
                borderRadius: "12px",
                overflow: "hidden",
                width: multiple ? 210 : "100%",
                height: multiple ? 140 : height,
                border: \`1px solid \${darkMode ? "#3a3a5c" : "#ddd"}\`,
                "&:hover .media-overlay": { opacity: disabled ? 0 : 1 },
              }}
            >
              {failedImages[item.id] ? (
                <MDBox
                  display="flex"
                  flexDirection="column"
                  alignItems="center"
                  justifyContent="center"
                  sx={{
                    width: "100%",
                    height: "100%",
                    backgroundColor: darkMode ? "rgba(255,255,255,0.04)" : "#f8fafc",
                    color: darkMode ? "#94a3b8" : "#64748b",
                    p: 2,
                    textAlign: "center",
                  }}
                >
                  <Icon sx={{ fontSize: "36px !important", mb: 0.5, color: "#94a3b8" }}>broken_image</Icon>
                  <MDTypography variant="caption" fontWeight="bold" sx={{ color: darkMode ? "#e2e8f0" : "#475569" }}>
                    Image File Not Found
                  </MDTypography>
                  <MDTypography variant="caption" sx={{ fontSize: "0.68rem", color: darkMode ? "#94a3b8" : "#64748b", opacity: 0.8, mt: 0.2 }}>
                    This file does not exist on the server disk
                  </MDTypography>
                </MDBox>
              ) : (
                <MDBox
                  component="img"
                  src={getImageUrl(item.url ?? item.thumbnailUrl)}
                  alt={item.alt || (typeof label === "string" ? label : "Selected image")}
                  onError={() => setFailedImages((prev) => ({ ...prev, [item.id]: true }))}
                  sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              )}

              {!disabled && (
                <>
                  {/* Click the image itself to swap it out, matching the old
                      "Replace Image" behaviour of the upload box. */}
                  <MDBox
                    className="media-overlay"
                    onClick={openPicker}
                    role="button"
                    tabIndex={0}
                    onKeyDown={keyboardOpen}
                    sx={{
                      position: "absolute",
                      inset: 0,
                      backgroundColor: "rgba(0,0,0,0.4)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      opacity: 0,
                      transition: "0.3s",
                      cursor: "pointer",
                    }}
                  >
                    <MDTypography color="white" variant="button" fontWeight="medium">
                      {multiple ? "Replace" : "Replace Image"}
                    </MDTypography>
                  </MDBox>

                  {spotlightPicker && (
                    <Tooltip
                      title={
                        url(item) === spotlightUrl
                          ? "Spotlight image: shown on cards and opens this page"
                          : "Make this the spotlight image"
                      }
                    >
                      <IconButton
                        size="small"
                        aria-label="Spotlight image"
                        aria-pressed={url(item) === spotlightUrl}
                        onClick={(event) => {
                          event.preventDefault();
                          event.stopPropagation();
                          onSpotlightChange(url(item));
                        }}
                        sx={{
                          position: "absolute",
                          top: 8,
                          left: 8,
                          backgroundColor: url(item) === spotlightUrl ? "#1976d2" : "#fff",
                          "&:hover": {
                            backgroundColor:
                              url(item) === spotlightUrl ? "#1565c0" : "#e3f2fd",
                          },
                        }}
                      >
                        <Icon
                          fontSize="small"
                          sx={{ color: url(item) === spotlightUrl ? "#fff" : "#9e9e9e" }}
                        >
                          {url(item) === spotlightUrl ? "check_circle" : "radio_button_unchecked"}
                        </Icon>
                      </IconButton>
                    </Tooltip>
                  )}

                  <Tooltip title="Remove Image">
                    <IconButton
                      size="medium"
                      aria-label="Remove Image"
                      onClick={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        // A caller with onRemoveRequest asks its own question
                        // (e.g. the tour's "Remove Banner Image"); asking here
                        // as well put two confirmations in a row.
                        if (onRemoveRequest) onRemoveRequest(item.id);
                        else setConfirmDeleteId(item.id);
                      }}
                      sx={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        width: 36,
                        height: 36,
                        backgroundColor: "rgba(255, 255, 255, 0.95)",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
                        zIndex: 10,
                        "&:hover": {
                          backgroundColor: "#ffebee",
                          transform: "scale(1.08)",
                        },
                        transition: "all 0.2s ease",
                      }}
                    >
                      <Icon color="error" sx={{ fontSize: "20px !important", fontWeight: "bold" }}>
                        delete
                      </Icon>
                    </IconButton>
                  </Tooltip>
                </>
              )}
            </MDBox>
          ))}

          {multiple && !disabled && (!maxItems || items.length < maxItems) && (
            <MDBox
              onClick={openPicker}
              role="button"
              tabIndex={0}
              onKeyDown={keyboardOpen}
              sx={{ ...dashedBox, width: 140, height: 140 }}
            >
              <Icon sx={{ color: darkMode ? "#fff" : "#1b74ff" }}>add</Icon>
              <MDTypography
                variant="caption"
                sx={{ color: darkMode ? "#ffffff !important" : "inherit" }}
              >
                Add more
              </MDTypography>
            </MDBox>
          )}
        </MDBox>
      )}

      {multiple && items.length > 0 && (
        <MDBox display="flex" justifyContent="space-between" alignItems="center" mt={2} gap={1} flexWrap="wrap">
          {spotlightPicker && (
            <MDTypography variant="caption" color={darkMode ? "white" : "text"}>
              Tick the spotlight image — it goes on listing cards and shows first on the page.
            </MDTypography>
          )}
          <MDBox display="flex" alignItems="center" gap={1} ml="auto">
            <MDTypography
              variant="caption"
              color={
                (minItems && items.length < minItems) || (maxItems && items.length > maxItems)
                  ? "error"
                  : (darkMode ? "white" : "text")
              }
              sx={{ fontWeight: "medium", whiteSpace: "nowrap" }}
            >
              {items.length} photo{items.length !== 1 ? "s" : ""} selected
              {minItems && maxItems ? \` (Min \${minItems}, Max \${maxItems})\` : ""}
            </MDTypography>
            {minItems && items.length < minItems && (
              <MDTypography variant="caption" color="error" sx={{ fontWeight: 600 }}>
                • Minimum {minItems} required
              </MDTypography>
            )}
            {maxItems && items.length >= maxItems && (
              <MDTypography variant="caption" color="warning" sx={{ fontWeight: 600 }}>
                • Maximum limit reached
              </MDTypography>
            )}
          </MDBox>
        </MDBox>
      )}

      <MediaGalleryDialog
        open={open}
        onClose={() => setOpen(false)}
        multiple={multiple}
        accept={accept}
        requiredSize={size}
        onInsert={(picked) => {
          if (!picked) return;
          setFailedImages({});
          if (multiple) {
            const existing = new Set(items.map((item) => item.url));
            const newItems = picked.filter((file) => !existing.has(file.url));
            const duplicates = picked.length - newItems.length;
            let combined = [...items, ...newItems];
            let overLimit = 0;
            if (maxItems && combined.length > maxItems) {
              overLimit = combined.length - maxItems;
              combined = combined.slice(0, maxItems);
            }
            emit(combined);

            const plural = (n, one, many) => (n === 1 ? one : many);
            const reasons = [];
            if (duplicates > 0) {
              reasons.push(
                picked.length === 1
                  ? "This image is already in the gallery, so it wasn't added again."
                  : \`\${duplicates} \${plural(duplicates, "image was", "images were")} not added because \${plural(duplicates, "it is", "they are")} already in the gallery.\`
              );
            }
            if (overLimit > 0) {
              reasons.push(
                \`\${overLimit} \${plural(overLimit, "image was", "images were")} not added: the gallery holds at most \${maxItems}.\`
              );
            }
            if (reasons.length > 0) {
              setNotice({
                title: duplicates > 0 ? "Already in the gallery" : "Gallery is full",
                content: reasons.join(" "),
              });
            }
          } else {
            emit([picked]);
          }
        }}
      />

      <MDSnackbar
        color="warning"
        icon="info"
        title={notice?.title || ""}
        content={notice?.content || ""}
        dateTime=""
        open={Boolean(notice)}
        onClose={() => setNotice(null)}
        close={() => setNotice(null)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      />

      <Dialog
        open={Boolean(confirmDeleteId)}
        onClose={() => setConfirmDeleteId(null)}
        PaperProps={{
          sx: {
            backgroundColor: darkMode ? "#202940" : "#ffffff",
            color: darkMode ? "#ffffff" : "#344767",
            borderRadius: "12px",
            p: 1,
          },
        }}
      >
        <DialogTitle sx={{ color: darkMode ? "#ffffff" : "#344767" }}>
          Confirm Deletion
        </DialogTitle>
        <DialogContent>
          <MDTypography variant="body2" color={darkMode ? "white" : "text"}>
            Are you sure you want to delete this image?
          </MDTypography>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <MDButton
            variant="outlined"
            color="secondary"
            size="small"
            onClick={() => setConfirmDeleteId(null)}
          >
            Cancel
          </MDButton>
          <MDButton
            variant="gradient"
            color="error"
            size="small"
            onClick={() => {
              if (confirmDeleteId) {
                remove(confirmDeleteId);
                setConfirmDeleteId(null);
              }
            }}
          >
            Delete
          </MDButton>
        </DialogActions>
      </Dialog>
    </MDBox>
  );
}

MediaPickerField.propTypes = {
  label: PropTypes.string,
  hint: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.object, PropTypes.array]),
  onChange: PropTypes.func.isRequired,
  multiple: PropTypes.bool,
  height: PropTypes.number,
  disabled: PropTypes.bool,
  returns: PropTypes.oneOf(["url", "object"]),
  accept: PropTypes.oneOf(["image", "video", "document", "all"]),
  onRemoveRequest: PropTypes.func,
  // Exact pixel size, e.g. "800 x 800". Other sizes can't be uploaded or picked.
  requiredSize: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.shape({ width: PropTypes.number, height: PropTypes.number }),
  ]),
  // URL of the ticked gallery image. Pass onSpotlightChange to show the ticks.
  spotlight: PropTypes.string,
  onSpotlightChange: PropTypes.func,
  minItems: PropTypes.number,
  maxItems: PropTypes.number,
};

export default MediaPickerField;
`,$1=`// Exact pixel sizes for image fields. A field declares e.g. "800 x 800" and the
// media gallery refuses to upload or insert images of any other size.

/**
 * Gallery images, and the pictures that play their part: the galleries of
 * tours, events, hotels, vehicles, spaces and destinations, the Gallery
 * section, tour day-by-day images and a blog's spotlight image. 3:2, at twice
 * the 600 x 400 they once were, so they stay sharp shown large.
 */
export const GALLERY_IMAGE_SIZE = "1200 x 800";

/**
 * "1920 x 600", "800×800" or { width, height } → { width, height }; else null.
 */
export const parseSize = (value) => {
  if (!value) return null;
  if (typeof value === "object") {
    return value.width && value.height ? { width: value.width, height: value.height } : null;
  }
  const match = String(value).match(/(\\d+)\\s*[x×]\\s*(\\d+)/i);
  return match ? { width: Number(match[1]), height: Number(match[2]) } : null;
};

export const formatDimensions = ({ width, height }) => \`\${width} × \${height}\`;

/**
 * Whether a media library file meets the field's size. Files with no recorded
 * dimensions fail, since there is no way to tell.
 */
export const matchesSize = (file, size) =>
  !size || (Number(file?.width) === size.width && Number(file?.height) === size.height);

/**
 * A local file's pixel size, read in the browser before it is uploaded.
 * Resolves to null if the file isn't a readable image.
 */
export const readImageSize = (file) =>
  new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      resolve(null);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  });
`,V1=`import axiosInstance from "utils/axiosInstance";

/**
 * Media library API.
 *
 * Uses the shared axiosInstance so the JWT interceptor and the 401 redirect
 * behave the same here as everywhere else, and unwraps the { success, data }
 * envelope added by the backend TransformInterceptor.
 */

const unwrap = (response) => {
  const body = response.data;
  if (body && body.success && body.data !== undefined) return body.data;
  return body;
};

export const browseMedia = async ({
  folderId = null,
  search = "",
  type = "all",
  sort = "-createdAt",
  page = 1,
  limit = 40,
  trashed = false,
} = {}) => {
  const response = await axiosInstance.get("/media/browse", {
    params: { folderId, search, type, sort, page, limit, trashed },
  });
  return unwrap(response);
};

export const createFolder = async (name, parentId = null) => {
  const response = await axiosInstance.post("/media/folders", { name, parentId });
  return unwrap(response);
};

export const renameFolder = async (id, name) => {
  const response = await axiosInstance.patch(\`/media/folders/\${id}\`, { name });
  return unwrap(response);
};

export const deleteFolder = (id) => axiosInstance.delete(\`/media/folders/\${id}\`);

export const uploadMedia = async (files, folderId = null, onProgress) => {
  const form = new FormData();
  Array.from(files).forEach((file) => form.append("files", file));

  const response = await axiosInstance.post("/media/upload", form, {
    params: { folderId },
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress: (event) => {
      if (onProgress && event.total) {
        onProgress(Math.round((event.loaded * 100) / event.total));
      }
    },
  });
  return unwrap(response);
};

export const moveFiles = async (ids, folderId = null) => {
  const response = await axiosInstance.patch("/media/files/move", { ids, folderId });
  return unwrap(response);
};

export const updateFile = async (id, payload) => {
  const response = await axiosInstance.patch(\`/media/files/\${id}\`, payload);
  return unwrap(response);
};

export const deleteFile = (id) => axiosInstance.delete(\`/media/files/\${id}\`);
export const restoreFile = (id) => axiosInstance.patch(\`/media/files/\${id}/restore\`);
`,qe="#1b74ff",Y1=[{id:101,name:"Tour Galleries (1200×800)",parentId:null,fileCount:4},{id:102,name:"Hero Banners (1920×600)",parentId:null,fileCount:2},{id:103,name:"Luxury Hotels & Villas",parentId:null,fileCount:3},{id:104,name:"Day-by-Day Highlights",parentId:101,fileCount:2}],_i=[{id:1,name:"sigiriya-fortress-sunrise.jpg",url:"https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=800&q=80",mimeType:"image/jpeg",size:428500,width:1200,height:800,alt:"Sigiriya Rock Fortress aerial view at sunrise",folderId:null,trashed:!1,createdAt:"2026-11-12T09:15:00Z"},{id:2,name:"ella-nine-arch-bridge.jpg",url:"https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=800&q=80",mimeType:"image/jpeg",size:512400,width:1200,height:800,alt:"Blue highland train crossing Nine Arch Bridge in Ella",folderId:null,trashed:!1,createdAt:"2026-11-11T14:20:00Z"},{id:3,name:"mirissa-coast-hero-1920x600.jpg",url:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",mimeType:"image/jpeg",size:684200,width:1920,height:600,alt:"Southern palm coast hero panoramic banner",folderId:null,trashed:!1,createdAt:"2026-11-10T11:05:00Z"},{id:4,name:"yala-leopard-encounter.jpg",url:"https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=800&q=80",mimeType:"image/jpeg",size:389100,width:1200,height:800,alt:"Sri Lankan leopard resting in Yala National Park",folderId:null,trashed:!1,createdAt:"2026-11-09T16:40:00Z"},{id:5,name:"galle-fort-heritage-villa.jpg",url:"https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",mimeType:"image/jpeg",size:462e3,width:1200,height:800,alt:"Courtyard pool at Galle Fort heritage boutique hotel",folderId:101,trashed:!1,createdAt:"2026-11-08T08:00:00Z"},{id:6,name:"aurax-signature-itinerary.pdf",url:"https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80",mimeType:"application/pdf",size:145e4,width:800,height:800,alt:"14-Day Signature Island Tour PDF Document",folderId:null,trashed:!1,createdAt:"2026-11-05T10:30:00Z"}],L0=f=>{if(!f)return"—";const b=["B","KB","MB"];let s=f,r=0;for(;s>=1024&&r<b.length-1;)s/=1024,r+=1;return`${s.toFixed(r===0?0:1)} ${b[r]}`},q0=f=>{if(!f)return"—";try{return new Date(f).toLocaleDateString(void 0,{year:"numeric",month:"short",day:"numeric"})}catch{return"—"}},Q1=f=>{if(!f||f==="none")return null;const b=String(f).match(/(\d+)\s*[x×]\s*(\d+)/i);return b?{width:Number(b[1]),height:Number(b[2])}:null},dl=({width:f,height:b})=>`${f} × ${b}`,Hl=(f,b)=>!b||Number(f==null?void 0:f.width)===b.width&&Number(f==null?void 0:f.height)===b.height,G0=f=>new Promise(b=>{const s=URL.createObjectURL(f),r=new Image;r.onload=()=>{b({width:r.naturalWidth,height:r.naturalHeight}),URL.revokeObjectURL(s)},r.onerror=()=>{b(null),URL.revokeObjectURL(s)},r.src=s}),X1=({settings:f})=>{const b=f.theme!=="light",s=f.viewport==="mobile",[r,j]=U.useState("dialog"),[D,K]=U.useState("MediaGalleryDialog.js"),[te,G]=U.useState(!1),[$,_]=U.useState(Y1),[p,A]=U.useState(_i),[J,I]=U.useState(null),[se,k]=U.useState(""),[w,L]=U.useState("all"),[E,re]=U.useState("media"),[Be,lt]=U.useState("-createdAt"),[W,ue]=U.useState([1,2]),[St,pt]=U.useState("grid"),[dt,gt]=U.useState(!0),[Lt,Sn]=U.useState("1200 x 800"),[Ve,R]=U.useState(!1),[F,P]=U.useState(""),[ve,be]=U.useState(null),[ft,qt]=U.useState(""),[cn,h]=U.useState(null),[C,Y]=U.useState([]),[X,de]=U.useState(null),[he,Ne]=U.useState({101:!0}),[V,ne]=U.useState(null),[Dt,Ll]=U.useState([_i[0],_i[1],_i[3]]),[kn,Gt]=U.useState(_i[0].url),Ye=U.useRef(null),Ee=U.useRef(null),ze=U.useMemo(()=>Q1(Lt),[Lt]),Qe=E==="trash",Wt=U.useMemo(()=>{const z=[{id:null,name:Qe?"Recycle bin":"All media"}];if(J!==null&&!Qe){const B=$.find(Q=>Q.id===J);if(B){if(B.parentId){const Q=$.find(xe=>xe.id===B.parentId);Q&&z.push({id:Q.id,name:Q.name})}z.push({id:B.id,name:B.name})}}return z},[J,$,Qe]),fl=U.useMemo(()=>Qe?[]:$.filter(z=>z.parentId===J),[$,J,Qe]),ml=U.useMemo(()=>p.filter(z=>{if((Qe?!z.trashed:z.trashed)||!Qe&&z.folderId!==J||w==="image"&&!z.mimeType.startsWith("image/")||w==="video"&&!z.mimeType.startsWith("video/")||w==="document"&&!z.mimeType.includes("pdf"))return!1;if(se.trim()){const B=se.toLowerCase();return z.name.toLowerCase().includes(B)||z.alt.toLowerCase().includes(B)}return!0}).sort((z,B)=>Be==="name"?z.name.localeCompare(B.name):Be==="-name"?B.name.localeCompare(z.name):Be==="-size"?B.size-z.size:Be==="size"?z.size-B.size:Be==="createdAt"?z.createdAt.localeCompare(B.createdAt):B.createdAt.localeCompare(z.createdAt)),[p,Qe,J,w,se,Be]),Nt=U.useMemo(()=>p.filter(z=>W.includes(z.id)),[p,W]),Fe=Nt[Nt.length-1]??null,Pt=U.useMemo(()=>ze?Nt.filter(z=>!Hl(z,ze)):[],[Nt,ze]),hl=z=>z.width&&z.height?`${dl(z)} px`:"size unknown",_a=z=>{ue(B=>B.includes(z.id)?B.filter(Q=>Q!==z.id):[...B,z.id])},en=z=>{ue([]),I(z)},Oa=async z=>{const B=z.target;let Q=Array.from(B.files??[]);if(!Q.length)return;if(h(null),ze){const Ge=await Promise.all(Q.map(async ye=>({file:ye,size:await G0(ye)}))),$t=Ge.filter(({size:ye})=>!Hl(ye,ze));if(Q=Ge.filter(({size:ye})=>Hl(ye,ze)).map(({file:ye})=>ye),$t.length){const ye=$t.map(({file:ka,size:sn})=>`${ka.name} (${sn?dl(sn):"unreadable"})`).join(", ");h(`Not uploaded — images here must be exactly ${dl(ze)} px: ${ye}.`)}if(!Q.length){B.value="";return}}const xe=await Promise.all(Q.map(async(Ge,$t)=>{const ye=await G0(Ge)??ze??{width:1200,height:800};return{id:Date.now()+$t,name:Ge.name,url:URL.createObjectURL(Ge),mimeType:Ge.type||"image/jpeg",size:Ge.size,width:ye.width,height:ye.height,alt:Ge.name.replace(/\.[^.]+$/,""),folderId:J,trashed:!1,createdAt:new Date().toISOString()}}));A(Ge=>[...xe,...Ge]),ue(xe.map(Ge=>Ge.id)),B.value=""},ql=()=>{if(!F.trim())return;const z={id:Date.now(),name:F.trim(),parentId:J,fileCount:0};_(B=>[...B,z]),P(""),R(!1)},Ri=()=>{!ft.trim()||!ve||(ve.kind==="folder"?_(z=>z.map(B=>B.id===ve.id?{...B,name:ft.trim()}:B)):A(z=>z.map(B=>B.id===ve.id?{...B,name:ft.trim()}:B)),be(null))},Bi=()=>{A(z=>z.map(B=>W.includes(B.id)?{...B,trashed:!0}:B)),ue([])},Ra=()=>{A(z=>z.map(B=>W.includes(B.id)?{...B,trashed:!1}:B)),ue([])},Ba=(z,B)=>{const Q=W.includes(B.id)?W:[B.id];Y(Q),z.dataTransfer.effectAllowed="move",z.dataTransfer.setData("text/plain",String(Q.join(",")))},Ua=()=>{Y([]),de(null)},Ui=(z,B)=>{z.preventDefault(),de(null),!(!C.length||B===J)&&(A(Q=>Q.map(xe=>C.includes(xe.id)?{...xe,folderId:B}:xe)),Y([]),ue([]))},fu=U.useMemo(()=>{const z=[],B=(Q,xe)=>{const Ge=$.filter(ye=>ye.parentId===Q),$t=p.filter(ye=>ye.folderId===Q&&(Qe?ye.trashed:!ye.trashed));Ge.forEach(ye=>{if(z.push({key:`folder-${ye.id}`,kind:"folder",item:ye,depth:xe}),he[ye.id]){const ka=$.filter(We=>We.parentId===ye.id),sn=p.filter(We=>We.folderId===ye.id&&!We.trashed);!ka.length&&!sn.length?z.push({key:`empty-${ye.id}`,kind:"note",text:"Empty",depth:xe+1}):B(ye.id,xe+1)}}),$t.forEach(ye=>{z.push({key:`file-${ye.id}`,kind:"file",item:ye,depth:xe})})};return B(J,0),z},[$,p,J,he,Qe]),mt={"MediaGalleryDialog.js":q1,"MediaPickerField.js":G1,"imageSize.js":$1,"mediaApi.js":V1};return o.jsxs("div",{className:`rounded-2xl border overflow-hidden shadow-2xl transition-colors ${b?"bg-[#111318] border-zinc-800 text-zinc-100":"bg-white border-zinc-200 text-zinc-900"}`,children:[o.jsxs("div",{className:`px-4 sm:px-6 py-3 border-b flex flex-wrap items-center justify-between gap-3 ${b?"bg-zinc-900/80 border-zinc-800":"bg-zinc-50 border-zinc-200"}`,children:[o.jsxs("div",{className:"flex items-center gap-2.5",children:[o.jsx("span",{style:{backgroundColor:"rgba(27,116,255,0.15)",color:qe},className:"px-2.5 py-0.5 rounded-md text-xs font-mono font-bold border border-blue-500/30",children:"NV-AURAX"}),o.jsx("h2",{className:"text-sm font-bold",children:"Aurax Media Gallery & Dimension-Locked Picker"})]}),o.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[o.jsxs("div",{className:"flex items-center gap-1.5 text-xs",children:[o.jsx("span",{className:"text-zinc-400 hidden sm:inline",children:"requiredSize:"}),o.jsxs("select",{value:Lt,onChange:z=>Sn(z.target.value),className:`px-2 py-1 rounded-lg text-xs font-mono border ${b?"bg-zinc-950 border-zinc-800 text-zinc-200":"bg-white border-zinc-300 text-zinc-800"}`,children:[o.jsx("option",{value:"1200 x 800",children:"1200 × 800 px (Gallery 3:2)"}),o.jsx("option",{value:"1920 x 600",children:"1920 × 600 px (Hero Banner)"}),o.jsx("option",{value:"800 x 800",children:"800 × 800 px (Square 1:1)"}),o.jsx("option",{value:"none",children:"null (Allow any size)"})]})]}),o.jsxs("div",{className:"inline-flex rounded-lg p-0.5 bg-zinc-950/90 border border-zinc-800 text-xs",children:[o.jsx("button",{type:"button",onClick:()=>j("dialog"),style:r==="dialog"?{backgroundColor:qe}:void 0,className:`px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${r==="dialog"?"text-white":"text-zinc-400 hover:text-white"}`,children:"MediaGalleryDialog"}),o.jsxs("button",{type:"button",onClick:()=>j("picker"),style:r==="picker"?{backgroundColor:qe}:void 0,className:`px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${r==="picker"?"text-white":"text-zinc-400 hover:text-white"}`,children:["MediaPickerField (",Dt.length,")"]}),o.jsx("button",{type:"button",onClick:()=>j("code"),className:`px-2.5 py-1 rounded-md font-mono font-medium transition cursor-pointer ${r==="code"?"bg-indigo-600 text-white":"text-zinc-400 hover:text-white"}`,children:"Exact Source (4)"})]})]})]}),r==="dialog"&&o.jsxs("div",{className:"flex flex-col",children:[o.jsxs("div",{className:`px-4 sm:px-6 pt-3 pb-2.5 border-b space-y-2.5 ${b?"border-zinc-800":"border-zinc-200"}`,children:[o.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[o.jsxs("button",{type:"button",disabled:Qe,onClick:()=>{var z;return(z=Ye.current)==null?void 0:z.click()},style:{backgroundColor:qe},className:"px-3.5 py-2 rounded-lg text-xs font-semibold text-white flex items-center gap-1.5 hover:opacity-90 disabled:opacity-40 cursor-pointer",children:[o.jsx(j1,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Upload"})]}),o.jsx("button",{type:"button",disabled:Qe,onClick:()=>R(z=>!z),style:{backgroundColor:qe},title:"New folder",className:"p-2 rounded-lg text-white hover:opacity-90 disabled:opacity-40 cursor-pointer",children:o.jsx(c1,{className:"w-4 h-4"})}),o.jsx("button",{type:"button",onClick:()=>h(null),style:{backgroundColor:qe},title:"Refresh",className:"p-2 rounded-lg text-white hover:opacity-90 cursor-pointer",children:o.jsx(nr,{className:"w-4 h-4"})}),o.jsxs("select",{value:w,onChange:z=>L(z.target.value),style:{backgroundColor:qe},"aria-label":"Filter media by file type",className:"px-3 py-2 rounded-lg text-xs font-semibold text-white cursor-pointer",children:[o.jsx("option",{value:"all",children:"( Everything )"}),o.jsx("option",{value:"image",children:"( Images )"}),o.jsx("option",{value:"video",children:"( Videos )"}),o.jsx("option",{value:"document",children:"( Documents )"})]}),o.jsxs("select",{value:E,onChange:z=>{re(z.target.value),ue([])},style:{backgroundColor:qe},"aria-label":"Filter media by scope",className:"px-3 py-2 rounded-lg text-xs font-semibold text-white cursor-pointer",children:[o.jsx("option",{value:"media",children:"( All media )"}),o.jsx("option",{value:"trash",children:"( Recycle bin )"})]}),o.jsxs("div",{className:"flex items-stretch ml-auto w-full sm:w-64",children:[o.jsx("input",{type:"text",placeholder:"Search in current folder",value:se,onChange:z=>k(z.target.value),className:`flex-1 px-3 py-1.5 text-xs rounded-l-lg border focus:outline-none ${b?"bg-zinc-950 border-zinc-800 text-zinc-100":"bg-white border-zinc-300 text-zinc-900"}`}),o.jsx("button",{type:"button",className:`px-3 border border-l-0 rounded-r-lg flex items-center justify-center ${b?"border-zinc-800 bg-zinc-900":"border-zinc-300 bg-zinc-100"}`,children:o.jsx(lr,{className:"w-3.5 h-3.5"})})]})]}),ze&&o.jsxs("div",{style:{backgroundColor:b?"rgba(27,116,255,0.15)":"#eaf2ff"},className:"flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs",children:[o.jsx(ir,{className:"w-3.5 h-3.5 shrink-0",style:{color:qe}}),o.jsxs("span",{className:"font-medium",children:["This field needs images of exactly"," ",o.jsxs("strong",{children:[dl(ze)," px"]}),". Other sizes can't be uploaded or inserted here."]})]}),Ve&&o.jsxs("div",{className:"flex items-center gap-2 pt-1",children:[o.jsx("input",{type:"text",autoFocus:!0,placeholder:"Folder name",value:F,onChange:z=>P(z.target.value),onKeyDown:z=>z.key==="Enter"&&ql(),className:`px-3 py-1.5 text-xs rounded-lg border ${b?"bg-zinc-950 border-zinc-800":"bg-white border-zinc-300"}`}),o.jsx("button",{type:"button",onClick:ql,style:{backgroundColor:qe},className:"px-3 py-1.5 rounded-lg text-xs font-semibold text-white cursor-pointer",children:"Create"}),o.jsx("button",{type:"button",onClick:()=>R(!1),className:"px-2.5 py-1.5 rounded-lg text-xs text-zinc-400 hover:text-white cursor-pointer",children:"Cancel"})]}),o.jsx("input",{ref:Ye,type:"file",hidden:!0,multiple:!0,accept:"image/*",onChange:Oa})]}),o.jsxs("div",{className:`px-4 sm:px-6 py-2 border-b flex flex-wrap items-center justify-between gap-2 text-xs ${b?"border-zinc-800":"border-zinc-200"}`,children:[o.jsxs("div",{className:"flex items-center gap-1 flex-wrap",children:[o.jsx(Is,{className:"w-4 h-4 mr-1",style:{color:qe}}),Wt.map((z,B)=>{const Q=B===Wt.length-1;return o.jsxs("div",{onDragOver:xe=>{!C.length||Q||xe.preventDefault()},onDrop:xe=>!Q&&Ui(xe,z.id),className:"flex items-center gap-1",children:[B>0&&o.jsx("span",{className:"text-zinc-500",children:"/"}),o.jsx("button",{type:"button",disabled:Q,onClick:()=>!Q&&en(z.id),style:Q?void 0:{color:qe},className:`${Q?"font-semibold cursor-default":"hover:underline cursor-pointer"}`,children:z.name})]},String(z.id??"root"))})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsxs("select",{value:Be,onChange:z=>lt(z.target.value),"aria-label":"Sort media items",className:`px-2.5 py-1 rounded-lg border text-xs ${b?"bg-zinc-900 border-zinc-800":"bg-white border-zinc-300"}`,children:[o.jsx("option",{value:"-createdAt",children:"Newest first"}),o.jsx("option",{value:"createdAt",children:"Oldest first"}),o.jsx("option",{value:"name",children:"Name (A-Z)"}),o.jsx("option",{value:"-name",children:"Name (Z-A)"}),o.jsx("option",{value:"-size",children:"Largest first"}),o.jsx("option",{value:"size",children:"Smallest first"})]}),o.jsxs("div",{className:`inline-flex rounded-lg border p-0.5 ${b?"border-zinc-800":"border-zinc-300"}`,children:[o.jsx("button",{type:"button",onClick:()=>pt("grid"),title:"Grid view",style:St==="grid"?{color:qe}:void 0,className:"p-1 rounded cursor-pointer",children:o.jsx(r1,{className:"w-4 h-4"})}),o.jsx("button",{type:"button",onClick:()=>pt("list"),title:"VS Code Explorer Tree view",style:St==="list"?{color:qe}:void 0,className:"p-1 rounded cursor-pointer",children:o.jsx(f1,{className:"w-4 h-4"})})]}),!s&&o.jsx("button",{type:"button",onClick:()=>gt(z=>!z),title:dt?"Hide details panel":"Show details panel",className:`p-1.5 rounded-lg border cursor-pointer ${b?"border-zinc-800":"border-zinc-300"}`,children:dt?o.jsx(g1,{className:"w-4 h-4"}):o.jsx(x1,{className:"w-4 h-4"})})]})]}),o.jsxs("div",{className:`flex ${s?"flex-col":"flex-row"} min-h-[380px]`,children:[o.jsxs("div",{className:"flex-1 p-4 overflow-y-auto",children:[cn&&o.jsx("div",{className:"mb-3 px-3 py-2 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-400 text-xs font-medium",children:cn}),St==="grid"?o.jsxs("div",{className:"grid gap-3",style:{gridTemplateColumns:`repeat(auto-fill, minmax(${s?110:150}px, 1fr))`},children:[fl.map(z=>{const B=X===z.id;return o.jsxs("div",{onClick:()=>en(z.id),onDragOver:Q=>{C.length&&(Q.preventDefault(),de(z.id))},onDragLeave:()=>de(Q=>Q===z.id?null:Q),onDrop:Q=>Ui(Q,z.id),style:{outline:B?`2px dashed ${qe}`:"none"},className:`group relative rounded-[10px] aspect-[3/2] flex flex-col items-center justify-center gap-1.5 cursor-pointer transition ${b?"bg-white/[0.06] hover:bg-white/[0.12]":"bg-[#f5f6f8] hover:bg-[#eceff3]"}`,children:[o.jsx(k0,{className:"w-11 h-11",style:{color:b?"#c9d3e0":"#5b6b80"}}),o.jsx("span",{className:"text-xs font-medium px-2 truncate max-w-full",children:z.name})]},`folder-${z.id}`)}),ml.map(z=>{const B=W.includes(z.id),Q=z.mimeType.startsWith("image/"),xe=Hl(z,ze);return o.jsxs("div",{onClick:()=>_a(z),draggable:!Qe,onDragStart:Ge=>Ba(Ge,z),onDragEnd:Ua,style:{opacity:C.includes(z.id)?.4:xe?1:.55,outline:B?`2px solid ${qe}`:"none",outlineOffset:"-2px"},className:`relative rounded-[10px] aspect-[3/2] overflow-hidden flex flex-col cursor-pointer transition ${b?"bg-white/[0.06] hover:bg-white/[0.12]":"bg-[#f5f6f8] hover:bg-[#eceff3]"}`,children:[o.jsx("div",{className:"flex-1 min-h-0 flex items-center justify-center overflow-hidden",children:Q?o.jsx("img",{src:z.url,alt:z.alt,className:"w-full h-full object-cover block"}):o.jsx(Zs,{className:"w-10 h-10 text-zinc-400"})}),o.jsx("div",{className:`px-2 py-1 text-[11px] truncate ${b?"bg-black/30":"bg-white"}`,children:z.name}),!xe&&o.jsx("span",{style:{backgroundColor:"rgba(211,47,47,0.92)"},className:"absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded text-[10px] font-semibold text-white",children:hl(z)}),B&&o.jsx("span",{style:{backgroundColor:qe},className:"absolute top-1.5 right-1.5 w-5 h-5 rounded-full flex items-center justify-center text-white shadow",children:o.jsx(Aa,{className:"w-3 h-3 stroke-[3]"})})]},`file-${z.id}`)})]}):o.jsxs("div",{ref:Ee,role:"tree",className:`rounded-lg border overflow-hidden text-xs ${b?"border-zinc-800":"border-zinc-200"}`,children:[o.jsxs("div",{className:`h-7 pl-8 pr-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider border-b ${b?"bg-white/[0.03] border-zinc-800 text-zinc-400":"bg-[#fbfcfd] border-zinc-200 text-zinc-500"}`,children:[o.jsx("span",{children:"Name"}),o.jsxs("div",{className:"flex items-center gap-6",children:[o.jsx("span",{className:"w-20 text-right",children:"Size"}),!s&&o.jsx("span",{className:"w-28 text-right",children:"Added"})]})]}),o.jsx("div",{className:"py-1",children:fu.map(z=>{const B=8+z.depth*16;if(z.kind==="note")return o.jsx("div",{style:{paddingLeft:`${B+22}px`},className:"h-6 flex items-center italic text-zinc-500",children:z.text},z.key);const Q=z.kind==="folder",xe=Q&&!!he[z.item.id],Ge=!Q&&W.includes(z.item.id),$t=Q||Hl(z.item,ze);return o.jsxs("div",{onClick:()=>{ne(z.key),Q?Ne(ye=>({...ye,[z.item.id]:!ye[z.item.id]})):_a(z.item)},style:{paddingLeft:`${B}px`,opacity:$t?1:.55,backgroundColor:Ge?b?"rgba(27,116,255,0.24)":"#e4edfb":void 0},className:"relative h-7 pr-3 flex items-center gap-1.5 cursor-pointer select-none hover:bg-white/[0.04]",children:[o.jsx("span",{className:"w-4 flex justify-center shrink-0",children:Q&&(xe?o.jsx(e1,{className:"w-3.5 h-3.5"}):o.jsx(ru,{className:"w-3.5 h-3.5"}))}),Q?o.jsx(s1,{className:"w-4 h-4 shrink-0 text-[#dcb67a] fill-[#dcb67a]/30"}):z.item.mimeType.startsWith("image/")?o.jsx(Is,{className:"w-4 h-4 shrink-0 text-[#a074c4]"}):o.jsx(Zs,{className:"w-4 h-4 shrink-0 text-[#e5534b]"}),o.jsxs("span",{className:"flex-1 truncate",children:[z.item.name,!$t&&o.jsxs("span",{className:"ml-2 text-[11px] text-rose-400",children:[hl(z.item)," — doesn't fit here"]})]}),o.jsx("span",{className:"w-20 text-right text-[11px] opacity-75 shrink-0",children:Q?`${z.item.fileCount} files`:L0(z.item.size)}),!s&&o.jsx("span",{className:"w-28 text-right text-[11px] opacity-75 shrink-0",children:Q?"":q0(z.item.createdAt)})]},z.key)})})]})]}),(s?Fe!==null:dt)&&o.jsx("div",{className:`${s?"w-full border-t":"w-[310px] shrink-0 border-l"} p-4 ${b?"bg-white/[0.03] border-zinc-800":"bg-[#fbfcfd] border-zinc-200"}`,children:Fe?o.jsxs("div",{className:"space-y-3",children:[o.jsxs("div",{className:`flex ${s?"flex-row items-center gap-3":"flex-col gap-2"}`,children:[o.jsx("img",{src:Fe.url,alt:Fe.alt,className:s?"w-16 h-16 rounded-lg object-cover shrink-0":"w-full max-h-48 object-contain rounded-xl bg-black/20"}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("div",{className:"text-xs font-semibold break-words",children:Fe.name}),o.jsxs("div",{className:"text-[11px] text-zinc-400",children:[Fe.width," × ",Fe.height," · ",L0(Fe.size)," ·"," ",q0(Fe.createdAt)]}),!Hl(Fe,ze)&&ze&&o.jsxs("div",{className:"text-[11px] text-rose-400 font-medium mt-1",children:["This field needs ",dl(ze)," px, so this image can't be used here."]})]})]}),o.jsxs("div",{className:"space-y-1",children:[o.jsx("label",{className:"block text-[11px] text-zinc-400",children:"Alt text"}),o.jsx("input",{type:"text",value:Fe.alt,onChange:z=>{const B=z.target.value;A(Q=>Q.map(xe=>xe.id===Fe.id?{...xe,alt:B}:xe))},className:`w-full px-2.5 py-1.5 text-xs rounded-lg border ${b?"bg-zinc-950 border-zinc-800":"bg-white border-zinc-300"}`}),o.jsx("p",{className:"text-[10px] text-zinc-500",children:"Describes the image for screen readers and search."})]}),o.jsxs("div",{className:"flex items-center gap-2 pt-1",children:[o.jsxs("button",{type:"button",onClick:()=>{be({kind:"file",id:Fe.id}),qt(Fe.name)},className:`px-2.5 py-1 rounded-lg border text-xs flex items-center gap-1 cursor-pointer ${b?"border-zinc-700 hover:bg-zinc-800":"border-zinc-300"}`,children:[o.jsx(y1,{className:"w-3 h-3"})," Rename"]}),Qe?o.jsxs("button",{type:"button",onClick:Ra,className:"px-2.5 py-1 rounded-lg text-xs text-blue-400 hover:bg-blue-500/10 flex items-center gap-1 cursor-pointer",children:[o.jsx(v1,{className:"w-3 h-3"})," Restore"]}):o.jsxs("button",{type:"button",onClick:Bi,className:"px-2.5 py-1 rounded-lg text-xs text-rose-400 hover:bg-rose-500/10 flex items-center gap-1 cursor-pointer",children:[o.jsx(H0,{className:"w-3 h-3"})," Delete"]})]}),ve&&o.jsxs("div",{className:"p-2.5 rounded-lg border border-blue-500/40 bg-blue-500/10 space-y-2",children:[o.jsxs("div",{className:"text-[11px] font-semibold",children:["Rename ",ve.kind]}),o.jsx("input",{type:"text",value:ft,onChange:z=>qt(z.target.value),onKeyDown:z=>z.key==="Enter"&&Ri(),className:"w-full px-2 py-1 text-xs rounded bg-zinc-950 border border-zinc-800 text-white"}),o.jsxs("div",{className:"flex justify-end gap-1.5",children:[o.jsx("button",{type:"button",onClick:()=>be(null),className:"px-2 py-0.5 text-[11px] text-zinc-400 cursor-pointer",children:"Cancel"}),o.jsx("button",{type:"button",onClick:Ri,style:{backgroundColor:qe},className:"px-2.5 py-0.5 rounded text-[11px] font-semibold text-white cursor-pointer",children:"Save"})]})]})]}):o.jsxs("div",{className:"h-full flex flex-col items-center justify-center text-center py-12 text-zinc-500",children:[o.jsx(Is,{className:"w-14 h-14 mb-2 opacity-30"}),o.jsx("span",{className:"text-xs",children:"Select a file to see its details"})]})})]}),o.jsxs("div",{className:`px-4 sm:px-6 py-3 border-t flex flex-wrap items-center justify-between gap-2 text-xs ${b?"border-zinc-800":"border-zinc-200"}`,children:[o.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[o.jsxs("span",{className:"flex items-center gap-1 text-zinc-400",children:[o.jsx(k0,{className:"w-3.5 h-3.5"})," ",fl.length," folders"]}),o.jsxs("span",{className:"flex items-center gap-1 text-zinc-400",children:[o.jsx(Zs,{className:"w-3.5 h-3.5"})," ",ml.length," files"]}),W.length>0&&o.jsxs("span",{className:"font-medium",children:["· ",W.length," selected"]}),Pt.length>0&&ze&&o.jsx("span",{className:"text-rose-400 font-medium",children:Pt.length===Nt.length&&Pt.length===1?`Needs ${dl(ze)} px — this image is ${hl(Pt[0])}.`:`${Pt.length} of ${Nt.length} selected aren't ${dl(ze)} px. Deselect them to insert.`})]}),o.jsx("button",{type:"button",disabled:!W.length||Pt.length>0,onClick:()=>{const z=Nt.filter(Q=>Hl(Q,ze));if(!z.length)return;const B=[...Dt];z.forEach(Q=>{B.some(xe=>xe.id===Q.id)||B.push(Q)}),Ll(B),j("picker")},style:{backgroundColor:qe},className:"px-5 py-2 rounded-lg text-xs font-semibold text-white disabled:opacity-40 cursor-pointer",children:"Insert"})]})]}),r==="picker"&&o.jsxs("div",{className:"p-5 space-y-4",children:[o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[o.jsxs("div",{children:[o.jsx("h3",{className:"text-sm font-bold",children:"Tour Gallery Images (`MediaPickerField.js`)"}),o.jsxs("p",{className:"text-xs text-zinc-400",children:["Recommended: ",ze?dl(ze):"Any"," px · Requires 3–10 photos · Click a tile's star to set the public Spotlight cover image"]})]}),o.jsx("button",{type:"button",onClick:()=>j("dialog"),style:{backgroundColor:qe},className:"px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white cursor-pointer",children:"+ Open MediaGalleryDialog"})]}),o.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3",children:Dt.map(z=>{const B=kn===z.url;return o.jsxs("div",{className:`rounded-xl border overflow-hidden relative group ${B?"border-blue-500 ring-2 ring-blue-500/30":b?"border-zinc-800":"border-zinc-200"}`,children:[o.jsxs("div",{className:"aspect-[3/2] bg-zinc-950 relative",children:[o.jsx("img",{src:z.url,alt:z.alt,className:"w-full h-full object-cover"}),o.jsxs("button",{type:"button",onClick:()=>Gt(z.url),style:B?{backgroundColor:qe}:void 0,className:`absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-semibold flex items-center gap-1 cursor-pointer ${B?"text-white shadow":"bg-black/65 text-zinc-200 hover:bg-black/85"}`,children:[o.jsx(T1,{className:`w-3 h-3 ${B?"fill-white":""}`}),o.jsx("span",{children:B?"Spotlight":"Set Spotlight"})]}),o.jsx("button",{type:"button",onClick:()=>Ll(Q=>Q.filter(xe=>xe.id!==z.id)),className:"absolute top-2 right-2 p-1 rounded bg-black/65 text-zinc-300 hover:text-rose-400 cursor-pointer",children:o.jsx(H0,{className:"w-3.5 h-3.5"})})]}),o.jsxs("div",{className:"p-2 flex items-center justify-between text-xs",children:[o.jsx("span",{className:"truncate font-medium",children:z.name}),o.jsxs("span",{className:"font-mono text-[10px] text-zinc-400",children:[z.width,"×",z.height]})]})]},z.id)})})]}),r==="code"&&o.jsxs("div",{className:"p-4 bg-zinc-950 text-zinc-100 space-y-3",children:[o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-zinc-800",children:[o.jsx("div",{className:"flex flex-wrap items-center gap-1.5",children:["MediaGalleryDialog.js","MediaPickerField.js","imageSize.js","mediaApi.js"].map(z=>o.jsx("button",{type:"button",onClick:()=>K(z),style:D===z?{backgroundColor:qe}:void 0,className:`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer ${D===z?"text-white font-semibold":"bg-zinc-900 text-zinc-400 hover:text-white"}`,children:z},z))}),o.jsxs("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(mt[D]),G(!0),setTimeout(()=>G(!1),1600)},className:"px-3 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-medium flex items-center gap-1.5 cursor-pointer",children:[te?o.jsx(Aa,{className:"w-3.5 h-3.5 text-emerald-400"}):o.jsx(Oi,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:te?"Copied Full File!":`Copy ${D}`})]})]}),o.jsx("pre",{className:"p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 text-[11px] font-mono text-zinc-300 overflow-auto max-h-[460px] leading-relaxed",children:mt[D]})]})]})};function Z1(f){return f.replace(/[\u0000-\u001F\u007F<>`"']/g,"").slice(0,120).trim()}const I1=[{id:"indigo",dot:"bg-indigo-500"},{id:"emerald",dot:"bg-emerald-500"},{id:"rose",dot:"bg-rose-500"},{id:"amber",dot:"bg-amber-500"},{id:"violet",dot:"bg-violet-500"},{id:"cyan",dot:"bg-cyan-500"}],Ks=20;function K1(){const[f,b]=U.useState("all"),[s,r]=U.useState(1),[j,D]=U.useState("all"),[K,te]=U.useState(""),[G,$]=U.useState(1),[_,p]=U.useState(!1),[A,J]=U.useState({theme:"dark",viewport:"desktop",accent:"indigo",radius:"xl",density:"default"}),[I,se]=U.useState(null);U.useEffect(()=>{const E=re=>{var Be;(re.metaKey||re.ctrlKey)&&re.key.toLowerCase()==="k"&&(re.preventDefault(),(Be=document.getElementById("nvault-search-input"))==null||Be.focus())};return window.addEventListener("keydown",E),()=>window.removeEventListener("keydown",E)},[]);const k=U.useMemo(()=>{const E=Z1(K).toLowerCase();return Fs.filter(re=>s!=="all"&&re.batchNumber!==s||f!=="all"&&re.category!==f||j!=="all"&&re.variant.id!==j?!1:E?re.name.toLowerCase().includes(E)||re.codeId.toLowerCase().includes(E)||re.categoryName.toLowerCase().includes(E)||re.variant.badge.toLowerCase().includes(E):!0)},[s,f,j,K]),w=Math.max(1,Math.ceil(k.length/Ks)),L=U.useMemo(()=>{const E=(G-1)*Ks;return k.slice(E,E+Ks)},[k,G]);return U.useEffect(()=>{$(1)},[f,j,K]),o.jsxs("div",{className:"min-h-screen bg-zinc-950 text-zinc-100 flex flex-col",children:[o.jsxs("header",{className:"sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md",children:[o.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3",children:[o.jsxs("div",{className:"flex items-center gap-2.5 shrink-0",children:[o.jsx(L1,{size:30,showWordmark:!0}),o.jsx("span",{className:"hidden sm:inline-block text-[11px] font-mono text-zinc-500",children:"2,000 components (100 batches × 20)"})]}),o.jsxs("div",{className:"flex-1 max-w-sm relative",children:[o.jsx(lr,{className:"w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2"}),o.jsx("input",{id:"nvault-search-input",type:"text",value:K,onChange:E=>te(E.target.value),placeholder:"Search components (⌘K)...",className:"w-full pl-8 pr-8 py-1.5 text-xs rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"}),K&&o.jsx("button",{type:"button",onClick:()=>te(""),className:"absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] text-zinc-400 hover:text-white cursor-pointer",children:"×"})]}),o.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[o.jsxs("div",{className:"inline-flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5 text-xs",children:[o.jsxs("button",{type:"button",onClick:()=>J({...A,theme:"light"}),title:"Light Mode",className:`px-2 py-1 rounded-md flex items-center gap-1 transition cursor-pointer ${A.theme==="light"?"bg-zinc-100 text-zinc-900 font-medium":"text-zinc-400 hover:text-zinc-200"}`,children:[o.jsx(or,{className:"w-3.5 h-3.5"}),o.jsx("span",{className:"hidden md:inline",children:"Light"})]}),o.jsxs("button",{type:"button",onClick:()=>J({...A,theme:"dark"}),title:"Dark Mode",className:`px-2 py-1 rounded-md flex items-center gap-1 transition cursor-pointer ${A.theme==="dark"?"bg-zinc-800 text-white font-medium":"text-zinc-400 hover:text-zinc-200"}`,children:[o.jsx(tr,{className:"w-3.5 h-3.5"}),o.jsx("span",{className:"hidden md:inline",children:"Dark"})]})]}),o.jsx("div",{className:"inline-flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5 text-xs",children:[{id:"mobile",label:"Mobile",icon:ar},{id:"tablet",label:"Tablet",icon:Oh},{id:"desktop",label:"Desktop",icon:er}].map(E=>{const re=E.icon;return o.jsxs("button",{type:"button",onClick:()=>J({...A,viewport:E.id}),title:`${E.label} Viewport`,className:`px-2 py-1 rounded-md flex items-center gap-1 transition cursor-pointer ${A.viewport===E.id?"bg-indigo-600 text-white font-medium":"text-zinc-400 hover:text-zinc-200"}`,children:[o.jsx(re,{className:"w-3.5 h-3.5"}),o.jsx("span",{className:"hidden lg:inline",children:E.label})]},E.id)})}),o.jsx("div",{className:"hidden sm:flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1.5",children:I1.map(E=>o.jsx("button",{type:"button",onClick:()=>J({...A,accent:E.id}),title:`Accent: ${E.id}`,className:`w-3.5 h-3.5 rounded-full ${E.dot} transition-transform cursor-pointer ${A.accent===E.id?"ring-2 ring-white scale-110":"opacity-45 hover:opacity-90"}`},E.id))})]})]}),o.jsx("div",{className:"border-t border-zinc-900 bg-zinc-950",children:o.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-4 overflow-x-auto",children:[o.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[o.jsx("button",{type:"button",onClick:()=>p(E=>!E),className:`px-3 py-1 rounded-full text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer ${_?"bg-[#1b74ff] text-white shadow-sm":"bg-blue-500/10 text-blue-400 border border-blue-500/30 hover:bg-blue-500/20"}`,children:o.jsx("span",{children:"★ Aurax Media Library"})}),o.jsx("button",{type:"button",onClick:()=>{b("all"),r("all")},className:`px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${f==="all"&&s==="all"?"bg-zinc-100 text-zinc-950":"text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"}`,children:"All (2,000)"}),qh.map(E=>o.jsx("button",{type:"button",onClick:()=>{b(E.id),r("all")},className:`px-3 py-1 rounded-full text-xs font-medium transition whitespace-nowrap cursor-pointer ${f===E.id?"bg-zinc-100 text-zinc-950":"text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"}`,children:E.name},E.id))]}),o.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[o.jsxs("select",{value:s,onChange:E=>{const re=E.target.value;r(re==="all"?"all":Number(re)),re!=="all"&&b("all")},"aria-label":"Select Batch (1 to 100)",className:"bg-zinc-900 border border-indigo-500/40 rounded-lg px-2.5 py-1 text-xs font-mono text-indigo-300 focus:outline-none focus:border-indigo-500",children:[o.jsx("option",{value:"all",children:"All 100 Batches (2,000)"}),w1.map(E=>o.jsxs("option",{value:E.batchNumber,children:[E.handcraftedReady?"✓ ":"","Batch #",String(E.batchNumber).padStart(3,"0")," (",E.codeRange,")"]},E.batchNumber))]}),o.jsx(z1,{className:"w-3.5 h-3.5 text-zinc-500"}),o.jsxs("select",{value:j,onChange:E=>D(E.target.value),"aria-label":"Filter by style preset",className:"bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1 text-xs text-zinc-300 focus:outline-none focus:border-indigo-500",children:[o.jsx("option",{value:"all",children:"All 10 Styles"}),Gh.map(E=>o.jsxs("option",{value:E.id,children:[E.label," (",E.badge,")"]},E.id))]})]})]})})]}),o.jsxs("main",{className:"max-w-7xl w-full mx-auto flex-1 px-4 sm:px-6 py-6 space-y-6",children:[_&&o.jsx(X1,{settings:A}),o.jsxs("div",{className:"flex items-center justify-between text-xs text-zinc-400",children:[o.jsxs("span",{children:["Showing ",o.jsx("strong",{className:"text-zinc-200",children:k.length.toLocaleString()})," components"]}),o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsx("button",{type:"button",disabled:G<=1,onClick:()=>$(E=>Math.max(1,E-1)),className:"p-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 disabled:opacity-30 hover:bg-zinc-800 cursor-pointer",children:o.jsx(t1,{className:"w-3.5 h-3.5"})}),o.jsxs("span",{className:"font-mono px-2 text-zinc-300",children:[G," / ",w]}),o.jsx("button",{type:"button",disabled:G>=w,onClick:()=>$(E=>Math.min(w,E+1)),className:"p-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 disabled:opacity-30 hover:bg-zinc-800 cursor-pointer",children:o.jsx(ru,{className:"w-3.5 h-3.5"})})]})]}),L.length===0?o.jsxs("div",{className:"rounded-xl border border-zinc-800/80 bg-zinc-900/20 p-12 text-center space-y-3",children:[o.jsxs("p",{className:"text-sm text-zinc-300",children:['No components found for "',K,'"']}),o.jsx("button",{type:"button",onClick:()=>{te(""),b("all"),D("all")},className:"px-3.5 py-1.5 rounded-lg text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-white cursor-pointer",children:"Clear filters"})]}):o.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",children:L.map(E=>o.jsx(R1,{component:E,globalSettings:A,onInspect:(re,Be)=>se({component:re,settings:Be})},E.id))}),w>1&&o.jsxs("div",{className:"flex items-center justify-center gap-2 pt-2",children:[o.jsx("button",{type:"button",disabled:G<=1,onClick:()=>$(E=>Math.max(1,E-1)),className:"px-3 py-1.5 rounded-lg text-xs border border-zinc-800 bg-zinc-900 text-zinc-300 disabled:opacity-30 hover:bg-zinc-800 cursor-pointer",children:"Previous"}),o.jsxs("span",{className:"text-xs font-mono text-zinc-400 px-2",children:["Page ",G," of ",w]}),o.jsx("button",{type:"button",disabled:G>=w,onClick:()=>$(E=>Math.min(w,E+1)),className:"px-3 py-1.5 rounded-lg text-xs border border-zinc-800 bg-zinc-900 text-zinc-300 disabled:opacity-30 hover:bg-zinc-800 cursor-pointer",children:"Next"})]})]}),o.jsx(H1,{component:(I==null?void 0:I.component)??null,initialSettings:(I==null?void 0:I.settings)??A,onClose:()=>se(null)})]})}Gx.createRoot(document.getElementById("root")).render(o.jsx(U.StrictMode,{children:o.jsx(K1,{})}));
