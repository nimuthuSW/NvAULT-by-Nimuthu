(function(){const M=document.createElement("link").relList;if(M&&M.supports&&M.supports("modulepreload"))return;for(const D of document.querySelectorAll('link[rel="modulepreload"]'))r(D);new MutationObserver(D=>{for(const j of D)if(j.type==="childList")for(const Y of j.addedNodes)Y.tagName==="LINK"&&Y.rel==="modulepreload"&&r(Y)}).observe(document,{childList:!0,subtree:!0});function s(D){const j={};return D.integrity&&(j.integrity=D.integrity),D.referrerPolicy&&(j.referrerPolicy=D.referrerPolicy),D.crossOrigin==="use-credentials"?j.credentials="include":D.crossOrigin==="anonymous"?j.credentials="omit":j.credentials="same-origin",j}function r(D){if(D.ep)return;D.ep=!0;const j=s(D);fetch(D.href,j)}})();var Ts={exports:{}},ui={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var f0;function cy(){if(f0)return ui;f0=1;var h=Symbol.for("react.transitional.element"),M=Symbol.for("react.fragment");function s(r,D,j){var Y=null;if(j!==void 0&&(Y=""+j),D.key!==void 0&&(Y=""+D.key),"key"in D){j={};for(var J in D)J!=="key"&&(j[J]=D[J])}else j=D;return D=j.ref,{$$typeof:h,type:r,key:Y,ref:D!==void 0?D:null,props:j}}return ui.Fragment=M,ui.jsx=s,ui.jsxs=s,ui}var d0;function sy(){return d0||(d0=1,Ts.exports=cy()),Ts.exports}var o=sy(),zs={exports:{}},I={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m0;function ry(){if(m0)return I;m0=1;var h=Symbol.for("react.transitional.element"),M=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),D=Symbol.for("react.profiler"),j=Symbol.for("react.consumer"),Y=Symbol.for("react.context"),J=Symbol.for("react.forward_ref"),H=Symbol.for("react.suspense"),V=Symbol.for("react.memo"),E=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),O=Symbol.for("react.view_transition"),te=Symbol.iterator;function Q(m){return m===null||typeof m!="object"?null:(m=te&&m[te]||m["@@iterator"],typeof m=="function"?m:null)}var ne={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},B=Object.assign,N={};function w(m,C,L){this.props=m,this.context=C,this.refs=N,this.updater=L||ne}w.prototype.isReactComponent={},w.prototype.setState=function(m,C){if(typeof m!="object"&&typeof m!="function"&&m!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,m,C,"setState")},w.prototype.forceUpdate=function(m){this.updater.enqueueForceUpdate(this,m,"forceUpdate")};function Ne(){}Ne.prototype=w.prototype;function We(m,C,L){this.props=m,this.context=C,this.refs=N,this.updater=L||ne}var Nt=We.prototype=new Ne;Nt.constructor=We,B(Nt,w.prototype),Nt.isPureReactComponent=!0;var Pe=Array.isArray;function P(){}var re={H:null,A:null,T:null,S:null},Gt=Object.prototype.hasOwnProperty;function Tt(m,C,L){var G=L.ref;return{$$typeof:h,type:m,key:C,ref:G!==void 0?G:null,props:L}}function zt(m,C){return Tt(m.type,C,m.props)}function rt(m){return typeof m=="object"&&m!==null&&m.$$typeof===h}function vn(m){var C={"=":"=0",":":"=2"};return"$"+m.replace(/[=:]/g,function(L){return C[L]})}var In=/\/+/g;function ke(m,C){return typeof m=="object"&&m!==null&&m.key!=null?vn(""+m.key):C.toString(36)}function _(m){switch(m.status){case"fulfilled":return m.value;case"rejected":throw m.reason;default:switch(typeof m.status=="string"?m.then(P,P):(m.status="pending",m.then(function(C){m.status==="pending"&&(m.status="fulfilled",m.value=C)},function(C){m.status==="pending"&&(m.status="rejected",m.reason=C)})),m.status){case"fulfilled":return m.value;case"rejected":throw m.reason}}throw m}function $(m,C,L,G,fe){var de=typeof m;(de==="undefined"||de==="boolean")&&(m=null);var he=!1;if(m===null)he=!0;else switch(de){case"bigint":case"string":case"number":he=!0;break;case"object":switch(m.$$typeof){case h:case M:he=!0;break;case E:return he=m._init,$(he(m._payload),C,L,G,fe)}}if(he)return fe=fe(m),he=G===""?"."+ke(m,0):G,Pe(fe)?(L="",he!=null&&(L=he.replace(In,"$&/")+"/"),$(fe,C,L,"",function(nn){return nn})):fe!=null&&(rt(fe)&&(fe=zt(fe,L+(fe.key==null||m&&m.key===fe.key?"":(""+fe.key).replace(In,"$&/")+"/")+he)),C.push(fe)),1;he=0;var k=G===""?".":G+":";if(Pe(m))for(var K=0;K<m.length;K++)G=m[K],de=k+ke(G,K),he+=$(G,C,L,de,fe);else if(K=Q(m),typeof K=="function")for(m=K.call(m),K=0;!(G=m.next()).done;)G=G.value,de=k+ke(G,K++),he+=$(G,C,L,de,fe);else if(de==="object"){if(typeof m.then=="function")return $(_(m),C,L,G,fe);throw C=String(m),Error("Objects are not valid as a React child (found: "+(C==="[object Object]"?"object with keys {"+Object.keys(m).join(", ")+"}":C)+"). If you meant to render a collection of children, use an array instead.")}return he}function Z(m,C,L){if(m==null)return m;var G=[],fe=0;return $(m,G,"","",function(de){return C.call(L,de,fe++)}),G}function Te(m){if(m._status===-1){var C=m._result,L=C();L.then(function(G){(m._status===0||m._status===-1)&&(m._status=1,m._result=G,L.status===void 0&&(L.status="fulfilled",L.value=G))},function(G){(m._status===0||m._status===-1)&&(m._status=2,m._result=G,L.status===void 0&&(L.status="rejected",L.reason=G))}),m._status===-1&&(m._status=0,m._result=L)}if(m._status===1)return m._result.default;throw m._result}var ge=typeof reportError=="function"?reportError:function(m){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var C=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof m=="object"&&m!==null&&typeof m.message=="string"?String(m.message):String(m),error:m});if(!window.dispatchEvent(C))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",m);return}console.error(m)};function Bt(m){var C=re.T,L={};L.types=C!==null?C.types:null,re.T=L;try{var G=m(),fe=re.S;fe!==null&&fe(L,G),typeof G=="object"&&G!==null&&typeof G.then=="function"&&G.then(P,ge)}catch(de){ge(de)}finally{C!==null&&L.types!==null&&(C.types=L.types),re.T=C}}function tn(m){var C=re.T;if(C!==null){var L=C.types;L===null?C.types=[m]:L.indexOf(m)===-1&&L.push(m)}else Bt(tn.bind(null,m))}var Jn={map:Z,forEach:function(m,C,L){Z(m,function(){C.apply(this,arguments)},L)},count:function(m){var C=0;return Z(m,function(){C++}),C},toArray:function(m){return Z(m,function(C){return C})||[]},only:function(m){if(!rt(m))throw Error("React.Children.only expected to receive a single React element child.");return m}};return I.Activity=g,I.Children=Jn,I.Component=w,I.Fragment=s,I.Profiler=D,I.PureComponent=We,I.StrictMode=r,I.Suspense=H,I.ViewTransition=O,I.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=re,I.__COMPILER_RUNTIME={__proto__:null,c:function(m){return re.H.useMemoCache(m)}},I.addTransitionType=tn,I.cache=function(m){return function(){return m.apply(null,arguments)}},I.cacheSignal=function(){return null},I.cloneElement=function(m,C,L){if(m==null)throw Error("The argument must be a React element, but you passed "+m+".");var G=B({},m.props),fe=m.key;if(C!=null)for(de in C.key!==void 0&&(fe=""+C.key),C)!Gt.call(C,de)||de==="key"||de==="__self"||de==="__source"||de==="ref"&&C.ref===void 0||(G[de]=C[de]);var de=arguments.length-2;if(de===1)G.children=L;else if(1<de){for(var he=Array(de),k=0;k<de;k++)he[k]=arguments[k+2];G.children=he}return Tt(m.type,fe,G)},I.createContext=function(m){return m={$$typeof:Y,_currentValue:m,_currentValue2:m,_threadCount:0,Provider:null,Consumer:null},m.Provider=m,m.Consumer={$$typeof:j,_context:m},m},I.createElement=function(m,C,L){var G,fe={},de=null;if(C!=null)for(G in C.key!==void 0&&(de=""+C.key),C)Gt.call(C,G)&&G!=="key"&&G!=="__self"&&G!=="__source"&&(fe[G]=C[G]);var he=arguments.length-2;if(he===1)fe.children=L;else if(1<he){for(var k=Array(he),K=0;K<he;K++)k[K]=arguments[K+2];fe.children=k}if(m&&m.defaultProps)for(G in he=m.defaultProps,he)fe[G]===void 0&&(fe[G]=he[G]);return Tt(m,de,fe)},I.createRef=function(){return{current:null}},I.forwardRef=function(m){return{$$typeof:J,render:m}},I.isValidElement=rt,I.lazy=function(m){return{$$typeof:E,_payload:{_status:-1,_result:m},_init:Te}},I.memo=function(m,C){return{$$typeof:V,type:m,compare:C===void 0?null:C}},I.startTransition=Bt,I.unstable_useCacheRefresh=function(){return re.H.useCacheRefresh()},I.use=function(m){return re.H.use(m)},I.useActionState=function(m,C,L){return re.H.useActionState(m,C,L)},I.useCallback=function(m,C){return re.H.useCallback(m,C)},I.useContext=function(m){return re.H.useContext(m)},I.useDebugValue=function(){},I.useDeferredValue=function(m,C){return re.H.useDeferredValue(m,C)},I.useEffect=function(m,C){return re.H.useEffect(m,C)},I.useEffectEvent=function(m){return re.H.useEffectEvent(m)},I.useId=function(){return re.H.useId()},I.useImperativeHandle=function(m,C,L){return re.H.useImperativeHandle(m,C,L)},I.useInsertionEffect=function(m,C){return re.H.useInsertionEffect(m,C)},I.useLayoutEffect=function(m,C){return re.H.useLayoutEffect(m,C)},I.useMemo=function(m,C){return re.H.useMemo(m,C)},I.useOptimistic=function(m,C){return re.H.useOptimistic(m,C)},I.useReducer=function(m,C,L){return re.H.useReducer(m,C,L)},I.useRef=function(m){return re.H.useRef(m)},I.useState=function(m){return re.H.useState(m)},I.useSyncExternalStore=function(m,C,L){return re.H.useSyncExternalStore(m,C,L)},I.useTransition=function(){return re.H.useTransition()},I.version="19.3.1",I}var h0;function Rs(){return h0||(h0=1,zs.exports=ry()),zs.exports}var ie=Rs(),Ms={exports:{}},oi={},Ds={exports:{}},Cs={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p0;function fy(){return p0||(p0=1,(function(h){function M(_,$){var Z=_.length;_.push($);e:for(;0<Z;){var Te=Z-1>>>1,ge=_[Te];if(0<D(ge,$))_[Te]=$,_[Z]=ge,Z=Te;else break e}}function s(_){return _.length===0?null:_[0]}function r(_){if(_.length===0)return null;var $=_[0],Z=_.pop();if(Z!==$){_[0]=Z;e:for(var Te=0,ge=_.length,Bt=ge>>>1;Te<Bt;){var tn=2*(Te+1)-1,Jn=_[tn],m=tn+1,C=_[m];if(0>D(Jn,Z))m<ge&&0>D(C,Jn)?(_[Te]=C,_[m]=Z,Te=m):(_[Te]=Jn,_[tn]=Z,Te=tn);else if(m<ge&&0>D(C,Z))_[Te]=C,_[m]=Z,Te=m;else break e}}return $}function D(_,$){var Z=_.sortIndex-$.sortIndex;return Z!==0?Z:_.id-$.id}if(h.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var j=performance;h.unstable_now=function(){return j.now()}}else{var Y=Date,J=Y.now();h.unstable_now=function(){return Y.now()-J}}var H=[],V=[],E=1,g=null,O=3,te=!1,Q=!1,ne=!1,B=!1,N=typeof setTimeout=="function"?setTimeout:null,w=typeof clearTimeout=="function"?clearTimeout:null,Ne=typeof setImmediate<"u"?setImmediate:null;function We(_){for(var $=s(V);$!==null;){if($.callback===null)r(V);else if($.startTime<=_)r(V),$.sortIndex=$.expirationTime,M(H,$);else break;$=s(V)}}function Nt(_){if(ne=!1,We(_),!Q)if(s(H)!==null)Q=!0,Pe||(Pe=!0,rt());else{var $=s(V);$!==null&&ke(Nt,$.startTime-_)}}var Pe=!1,P=-1,re=5,Gt=-1;function Tt(){return B?!0:!(h.unstable_now()-Gt<re)}function zt(){if(B=!1,Pe){var _=h.unstable_now();Gt=_;var $=!0;try{e:{Q=!1,ne&&(ne=!1,w(P),P=-1),te=!0;var Z=O;try{t:{for(We(_),g=s(H);g!==null&&!(g.expirationTime>_&&Tt());){var Te=g.callback;if(typeof Te=="function"){g.callback=null,O=g.priorityLevel;var ge=Te(g.expirationTime<=_);if(_=h.unstable_now(),typeof ge=="function"){g.callback=ge,We(_),$=!0;break t}g===s(H)&&r(H),We(_)}else r(H);g=s(H)}if(g!==null)$=!0;else{var Bt=s(V);Bt!==null&&ke(Nt,Bt.startTime-_),$=!1}}break e}finally{g=null,O=Z,te=!1}$=void 0}}finally{$?rt():Pe=!1}}}var rt;if(typeof Ne=="function")rt=function(){Ne(zt)};else if(typeof MessageChannel<"u"){var vn=new MessageChannel,In=vn.port2;vn.port1.onmessage=zt,rt=function(){In.postMessage(null)}}else rt=function(){N(zt,0)};function ke(_,$){P=N(function(){_(h.unstable_now())},$)}h.unstable_IdlePriority=5,h.unstable_ImmediatePriority=1,h.unstable_LowPriority=4,h.unstable_NormalPriority=3,h.unstable_Profiling=null,h.unstable_UserBlockingPriority=2,h.unstable_cancelCallback=function(_){_.callback=null},h.unstable_forceFrameRate=function(_){0>_||125<_?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):re=0<_?Math.floor(1e3/_):5},h.unstable_getCurrentPriorityLevel=function(){return O},h.unstable_next=function(_){switch(O){case 1:case 2:case 3:var $=3;break;default:$=O}var Z=O;O=$;try{return _()}finally{O=Z}},h.unstable_requestPaint=function(){B=!0},h.unstable_runWithPriority=function(_,$){switch(_){case 1:case 2:case 3:case 4:case 5:break;default:_=3}var Z=O;O=_;try{return $()}finally{O=Z}},h.unstable_scheduleCallback=function(_,$,Z){var Te=h.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?Te+Z:Te):Z=Te,_){case 1:var ge=-1;break;case 2:ge=250;break;case 5:ge=1073741823;break;case 4:ge=1e4;break;default:ge=5e3}return ge=Z+ge,_={id:E++,callback:$,priorityLevel:_,startTime:Z,expirationTime:ge,sortIndex:-1},Z>Te?(_.sortIndex=Z,M(V,_),s(H)===null&&_===s(V)&&(ne?(w(P),P=-1):ne=!0,ke(Nt,Z-Te))):(_.sortIndex=ge,M(H,_),Q||te||(Q=!0,Pe||(Pe=!0,rt()))),_},h.unstable_shouldYield=Tt,h.unstable_wrapCallback=function(_){var $=O;return function(){var Z=O;O=$;try{return _.apply(this,arguments)}finally{O=Z}}}})(Cs)),Cs}var g0;function dy(){return g0||(g0=1,Ds.exports=fy()),Ds.exports}var js={exports:{}},Je={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var y0;function my(){if(y0)return Je;y0=1;var h=Rs();function M(E){var g="https://react.dev/errors/"+E;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var O=2;O<arguments.length;O++)g+="&args[]="+encodeURIComponent(arguments[O])}return"Minified React error #"+E+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(){}var r={d:{f:s,r:function(){throw Error(M(522))},D:s,C:s,L:s,m:s,X:s,S:s,M:s},p:0,findDOMNode:null},D=Symbol.for("react.portal"),j=Symbol.for("react.recoverable"),Y=Symbol.for("react.optimistic_key");function J(E,g,O){var te=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:D,key:te==null?null:te===Y?Y:""+te,children:E,containerInfo:g,implementation:O}}var H=h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function V(E,g){if(E==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Je.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Je.browser=function(E){return{$$typeof:j,_reason:E}},Je.createPortal=function(E,g){var O=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(M(299));return J(E,g,null,O)},Je.flushSync=function(E){var g=H.T,O=r.p;try{if(H.T=null,r.p=2,E)return E()}finally{H.T=g,r.p=O,r.d.f()}},Je.preconnect=function(E,g){typeof E=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,r.d.C(E,g))},Je.prefetchDNS=function(E){typeof E=="string"&&r.d.D(E)},Je.preinit=function(E,g){if(typeof E=="string"&&g&&typeof g.as=="string"){var O=g.as,te=V(O,g.crossOrigin),Q=typeof g.integrity=="string"?g.integrity:void 0,ne=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;O==="style"?r.d.S(E,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:te,integrity:Q,fetchPriority:ne}):O==="script"&&r.d.X(E,{crossOrigin:te,integrity:Q,fetchPriority:ne,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Je.preinitModule=function(E,g){if(typeof E=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var O=V(g.as,g.crossOrigin);r.d.M(E,{crossOrigin:O,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&r.d.M(E)},Je.preload=function(E,g){if(typeof E=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var O=g.as,te=V(O,g.crossOrigin);r.d.L(E,O,{crossOrigin:te,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Je.preloadModule=function(E,g){if(typeof E=="string")if(g){var O=V(g.as,g.crossOrigin);r.d.m(E,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:O,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else r.d.m(E)},Je.requestFormReset=function(E){r.d.r(E)},Je.unstable_batchedUpdates=function(E,g){return E(g)},Je.useFormState=function(E,g,O){return H.H.useFormState(E,g,O)},Je.useFormStatus=function(){return H.H.useHostTransitionStatus()},Je.version="19.3.1",Je}var x0;function hy(){if(x0)return js.exports;x0=1;function h(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(h)}catch(M){console.error(M)}}return h(),js.exports=my(),js.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v0;function py(){if(v0)return oi;v0=1;var h=dy(),M=Rs(),s=hy();function r(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function D(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function j(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function Y(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function J(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function H(e){if(j(e)!==e)throw Error(r(188))}function V(e){var t=e.alternate;if(!t){if(t=j(e),t===null)throw Error(r(188));return t!==e?null:e}for(var n=e,l=t;;){var a=n.return;if(a===null)break;var i=a.alternate;if(i===null){if(l=a.return,l!==null){n=l;continue}break}if(a.child===i.child){for(i=a.child;i;){if(i===n)return H(a),e;if(i===l)return H(a),t;i=i.sibling}throw Error(r(188))}if(n.return!==l.return)n=a,l=i;else{for(var u=!1,c=a.child;c;){if(c===n){u=!0,n=a,l=i;break}if(c===l){u=!0,l=a,n=i;break}c=c.sibling}if(!u){for(c=i.child;c;){if(c===n){u=!0,n=i,l=a;break}if(c===l){u=!0,l=i,n=a;break}c=c.sibling}if(!u)throw Error(r(189))}}if(n.alternate!==l)throw Error(r(190))}if(n.tag!==3)throw Error(r(188));return n.stateNode.current===n?e:t}function E(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=E(e),t!==null)return t;e=e.sibling}return null}function g(e,t,n,l,a,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,l,a,i)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&g(e.child,t,n,l,a,i))return!0;e=e.sibling}return!1}function O(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function te(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function Q(e){var t=[null,null],n=O(e);return n===null||ne(t,e,n.child,{foundSelf:!1}),t}function ne(e,t,n,l){for(;n!==null;){if(n===t)l.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(l.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&ne(e,t,n.child,l))return!0;n=n.sibling}return!1}function B(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(r(559))}}var N=null,w=null;function Ne(e,t,n){return e===n?!0:e===t?(N=e,!0):!1}function We(e,t,n){return e===n?(w=e,!1):e===t?(w!==null&&(N=e),!0):!1}function Nt(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Pe(e,t,n){for(var l=0,a=e;a;a=n(a))l++;a=0;for(var i=t;i;i=n(i))a++;for(;0<l-a;)e=n(e),l--;for(;0<a-l;)t=n(t),a--;for(;l--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var P=Object.assign,re=Symbol.for("react.element"),Gt=Symbol.for("react.transitional.element"),Tt=Symbol.for("react.portal"),zt=Symbol.for("react.fragment"),rt=Symbol.for("react.strict_mode"),vn=Symbol.for("react.profiler"),In=Symbol.for("react.consumer"),ke=Symbol.for("react.context"),_=Symbol.for("react.forward_ref"),$=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),Te=Symbol.for("react.memo"),ge=Symbol.for("react.lazy"),Bt=Symbol.for("react.activity"),tn=Symbol.for("react.legacy_hidden"),Jn=Symbol.for("react.memo_cache_sentinel"),m=Symbol.for("react.view_transition"),C=Symbol.for("react.recoverable"),L=Symbol.iterator;function G(e){return e===null||typeof e!="object"?null:(e=L&&e[L]||e["@@iterator"],typeof e=="function"?e:null)}var fe=Symbol.for("react.client.reference");function de(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===fe?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case zt:return"Fragment";case vn:return"Profiler";case rt:return"StrictMode";case $:return"Suspense";case Z:return"SuspenseList";case Bt:return"Activity";case m:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Tt:return"Portal";case ke:return e.displayName||"Context";case In:return(e._context.displayName||"Context")+".Consumer";case _:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Te:return t=e.displayName||null,t!==null?t:de(e.type)||"Memo";case ge:t=e._payload,e=e._init;try{return de(e(t))}catch{}}return null}var he=Array.isArray,k=M.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K=s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,nn={pending:!1,data:null,method:null,action:null},Gu=[],bl=-1;function Yt(e){return{current:e}}function Ve(e){0>bl||(e.current=Gu[bl],Gu[bl]=null,bl--)}function Me(e,t){bl++,Gu[bl]=e.current,e.current=t}var Vt=Yt(null),da=Yt(null),bn=Yt(null),ci=Yt(null);function si(e,t){switch(Me(bn,t),Me(da,e),Me(Vt,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?bm(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=bm(t),e=Sm(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ve(Vt),Me(Vt,e)}function Sl(){Ve(Vt),Ve(da),Ve(bn)}function Yu(e){var t=e.memoizedState;t!==null&&(ca._currentValue=t.memoizedState,Me(ci,e)),t=Vt.current;var n=Sm(t,e.type);t!==n&&(Me(da,e),Me(Vt,n))}function ri(e){da.current===e&&(Ve(Vt),Ve(da)),ci.current===e&&(Ve(ci),ca._currentValue=nn)}var Vu,Ls;function Sn(e){if(Vu===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Vu=t&&t[1]||"",Ls=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Vu+e+Ls}var Qu=!1;function Xu(e,t){if(!e||Qu)return"";Qu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var z=function(){throw Error()};if(Object.defineProperty(z.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(z,[])}catch(A){var p=A}Reflect.construct(e,[],z)}else{try{z.call()}catch(A){p=A}z=!1;try{var b=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),z=!0,new e}finally{z&&(b!==void 0?Object.defineProperty(e.prototype,"props",b):delete e.prototype.props)}}}else{try{throw Error()}catch(A){p=A}(z=e())&&typeof z.catch=="function"&&z.catch(function(){})}}catch(A){if(A&&p&&typeof A.stack=="string")return[A.stack,p.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=l.DetermineComponentFrameRoot(),u=i[0],c=i[1];if(u&&c){var f=u.split(`
`),x=c.split(`
`);for(a=l=0;l<f.length&&!f[l].includes("DetermineComponentFrameRoot");)l++;for(;a<x.length&&!x[a].includes("DetermineComponentFrameRoot");)a++;if(l===f.length||a===x.length)for(l=f.length-1,a=x.length-1;1<=l&&0<=a&&f[l]!==x[a];)a--;for(;1<=l&&0<=a;l--,a--)if(f[l]!==x[a]){if(l!==1||a!==1)do if(l--,a--,0>a||f[l]!==x[a]){var S=`
`+f[l].replace(" at new "," at ");return e.displayName&&S.includes("<anonymous>")&&(S=S.replace("<anonymous>",e.displayName)),S}while(1<=l&&0<=a);break}}}finally{Qu=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Sn(n):""}function dh(e,t){switch(e.tag){case 26:case 27:case 5:return Sn(e.type);case 16:return Sn("Lazy");case 13:return e.child!==t&&t!==null?Sn("Suspense Fallback"):Sn("Suspense");case 19:return Sn("SuspenseList");case 0:case 15:return Xu(e.type,!1);case 11:return Xu(e.type.render,!1);case 1:return Xu(e.type,!0);case 31:return Sn("Activity");case 30:return Sn("ViewTransition");default:return""}}function Gs(e){try{var t="",n=null;do t+=dh(e,n),n=e,e=e.return;while(e);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var $u=Object.prototype.hasOwnProperty,Zu=h.unstable_scheduleCallback,Ku=h.unstable_cancelCallback,mh=h.unstable_shouldYield,hh=h.unstable_requestPaint,ft=h.unstable_now,ph=h.unstable_getCurrentPriorityLevel,Ys=h.unstable_ImmediatePriority,Vs=h.unstable_UserBlockingPriority,fi=h.unstable_NormalPriority,gh=h.unstable_LowPriority,Qs=h.unstable_IdlePriority,yh=h.log,xh=h.unstable_setDisableYieldValue,ma=null,dt=null;function Nn(e){if(typeof yh=="function"&&xh(e),dt&&typeof dt.setStrictMode=="function")try{dt.setStrictMode(ma,e)}catch{}}var mt=Math.clz32?Math.clz32:Sh,vh=Math.log,bh=Math.LN2;function Sh(e){return e>>>=0,e===0?32:31-(vh(e)/bh|0)|0}var di=256,mi=262144,hi=4194304;function Fn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function pi(e,t,n){var l=e.pendingLanes;if(l===0)return 0;var a=0,i=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var c=l&134217727;return c!==0?(l=c&~i,l!==0?a=Fn(l):(u&=c,u!==0?a=Fn(u):n||(n=c&~e,n!==0&&(a=Fn(n))))):(c=l&~i,c!==0?a=Fn(c):u!==0?a=Fn(u):n||(n=l&~e,n!==0&&(a=Fn(n)))),a===0?0:t!==0&&t!==a&&(t&i)===0&&(i=a&-a,n=t&-t,i>=n||i===32&&(n&4194048)!==0)?t:a}function ha(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Xs(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var l=31-mt(n),a=1<<l;t|=e[l],n&=~a}return t}function Nh(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function $s(){var e=hi;return hi<<=1,(hi&62914560)===0&&(hi=4194304),e}function Iu(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function pa(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Th(e,t,n,l,a,i){var u=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var c=e.entanglements,f=e.expirationTimes,x=e.hiddenUpdates;for(n=u&~n;0<n;){var S=31-mt(n),z=1<<S;c[S]=0,f[S]=-1;var p=x[S];if(p!==null)for(x[S]=null,S=0;S<p.length;S++){var b=p[S];b!==null&&(b.lane&=-536870913)}n&=~z}l!==0&&Zs(e,l,0),i!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=i&~(u&~t))}function Zs(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-mt(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|n&261930}function Ks(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var l=31-mt(n),a=1<<l;a&t|e[l]&t&&(e[l]|=t),n&=~a}}function Is(e,t){var n=t&-t;return n=(n&42)!==0?1:Ju(n),(n&(e.suspendedLanes|t))!==0?0:n}function Ju(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Fu(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Js(){var e=K.p;return e!==0?e:(e=window.event,e===void 0?32:a0(e.type))}function Fs(e,t){var n=K.p;try{return K.p=e,t()}finally{K.p=n}}var ln=Math.random().toString(36).slice(2),Qe="__reactFiber$"+ln,at="__reactProps$"+ln,Nl="__reactContainer$"+ln,Ws="__reactEvents$"+ln,zh="__reactListeners$"+ln,Mh="__reactHandles$"+ln,Ps="__reactResources$"+ln,ga="__reactMarker$"+ln,gi="__reactLoad$"+ln;function yi(e){delete e[Qe],delete e[at],delete e[zh],delete e[Mh]}function Wn(e){var t;if(t=e[Qe])return t;for(var n=e.parentNode;n;){if(t=n[Nl]||n[Qe]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=km(e);e!==null;){if(n=e[Qe])return n;e=km(e)}return t}e=n,n=e.parentNode}return null}function Tl(e){if(e=e[Qe]||e[Nl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function ya(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(r(33))}function zl(e){var t=e[Ps];return t||(t=e[Ps]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function qe(e){e[ga]=!0}function er(e){e[gi]=void 0}var tr=new Set,nr={};function Pn(e,t){Ml(e,t),Ml(e+"Capture",t)}function Ml(e,t){for(nr[e]=t,e=0;e<t.length;e++)tr.add(t[e])}var Dh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),lr={},ar={};function Ch(e){return $u.call(ar,e)?!0:$u.call(lr,e)?!1:Dh.test(e)?ar[e]=!0:(lr[e]=!0,!1)}var me=!1;function ir(){var e=me;return me=!1,e}function xi(e,t,n){if(Ch(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function vi(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function an(e,t,n,l){if(l===null)e.removeAttribute(n);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,l)}}function ht(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ur(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function jh(e,t,n){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var a=l.get,i=l.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(u){n=""+u,i.call(this,u)}}),Object.defineProperty(e,t,{enumerable:l.enumerable}),{getValue:function(){return n},setValue:function(u){n=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Wu(e){if(!e._valueTracker){var t=ur(e)?"checked":"value";e._valueTracker=jh(e,t,""+e[t])}}function or(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),l="";return e&&(l=ur(e)?e.checked?"true":"false":e.value),e=l,e!==n?(t.setValue(e),!0):!1}var Eh=/[\n"\\]/g;function Mt(e){return e.replace(Eh,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Pu(e,t,n,l,a,i,u,c){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),t!=null?u==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ht(t)):e.value!==""+ht(t)&&(e.value=""+ht(t)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),t!=null?u==="number"&&e.value==t?eo(e,ht(e.value)):eo(e,ht(t)):n!=null?eo(e,ht(n)):l!=null&&e.removeAttribute("value"),a==null&&i!=null&&(e.defaultChecked=!!i),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+ht(c):e.removeAttribute("name")}function cr(e,t,n,l,a,i,u,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){Wu(e);return}n=n!=null?""+ht(n):"",t=t!=null?""+ht(t):n,c||t===e.value||(e.value=t),e.defaultValue=t}l=l??a,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=c?e.checked:!!l,e.defaultChecked=!!l,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),Wu(e)}function eo(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Dl(e,t,n,l){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&l&&(e[n].defaultSelected=!0)}else{for(n=""+ht(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,l&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function sr(e,t,n){if(t!=null&&(t=""+ht(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+ht(n):""}function rr(e,t,n,l){if(t==null){if(l!=null){if(n!=null)throw Error(r(92));if(he(l)){if(1<l.length)throw Error(r(93));l=l[0]}n=l}n==null&&(n=""),t=n}n=ht(t),e.defaultValue=n,l=e.textContent,l===n&&l!==""&&l!==null&&(e.value=l),Wu(e)}function Cl(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var wh=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function fr(e,t,n){var l=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,n):typeof n!="number"||n===0||wh.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function dr(e,t,n){if(t!=null&&typeof t!="object")throw Error(r(62));if(e=e.style,n!=null){for(var l in n)!n.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",me=!0);for(var a in t)l=t[a],t.hasOwnProperty(a)&&n[a]!==l&&(fr(e,a,l),me=!0)}else for(var i in t)t.hasOwnProperty(i)&&fr(e,i,t[i])}function to(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ah=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),_h=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function bi(e){return _h.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Qt(){}var no=null;function lo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var jl=null,El=null;function mr(e){var t=Tl(e);if(t&&(e=t.stateNode)){var n=e[at]||null;e:switch(e=t.stateNode,t.type){case"input":if(Pu(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Mt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var l=n[t];if(l!==e&&l.form===e.form){var a=l[at]||null;if(!a)throw Error(r(90));Pu(l,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)l=n[t],l.form===e.form&&or(l)}break e;case"textarea":sr(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Dl(e,!!n.multiple,t,!1)}}}var ao=!1;function hr(e,t,n){if(ao)return e(t,n);ao=!0;try{var l=e(t);return l}finally{if(ao=!1,(jl!==null||El!==null)&&(bu(),jl&&(t=jl,e=El,El=jl=null,mr(t),e)))for(t=0;t<e.length;t++)mr(e[t])}}function xa(e,t){var n=e.stateNode;if(n===null)return null;var l=n[at]||null;if(l===null)return null;n=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(r(231,t,typeof n));return n}var un=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),io=!1;if(un)try{var va={};Object.defineProperty(va,"passive",{get:function(){io=!0}}),window.addEventListener("test",va,va),window.removeEventListener("test",va,va)}catch{io=!1}var Tn=null,uo=null,Si=null;function pr(){if(Si)return Si;var e,t=uo,n=t.length,l,a="value"in Tn?Tn.value:Tn.textContent,i=a.length;for(e=0;e<n&&t[e]===a[e];e++);var u=n-e;for(l=1;l<=u&&t[n-l]===a[i-l];l++);return Si=a.slice(e,1<l?1-l:void 0)}function Ni(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ti(){return!0}function gr(){return!1}function et(e){function t(n,l,a,i,u){this._reactName=n,this._targetInst=a,this.type=l,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(n=e[c],this[c]=n?n(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Ti:gr,this.isPropagationStopped=gr,this}return P(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ti)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ti)},persist:function(){},isPersistent:Ti}),t}var zn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},zi=et(zn),ba=P({},zn,{view:0,detail:0}),Oh=et(ba),oo,co,Sa,Mi=P({},ba,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ro,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Sa&&(Sa&&e.type==="mousemove"?(oo=e.screenX-Sa.screenX,co=e.screenY-Sa.screenY):co=oo=0,Sa=e),oo)},movementY:function(e){return"movementY"in e?e.movementY:co}}),yr=et(Mi),Bh=P({},Mi,{dataTransfer:0}),Rh=et(Bh),Uh=P({},ba,{relatedTarget:0}),so=et(Uh),Hh=P({},zn,{animationName:0,elapsedTime:0,pseudoElement:0}),kh=et(Hh),qh=P({},zn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Lh=et(qh),Gh=P({},zn,{data:0}),xr=et(Gh),Yh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Vh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Qh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Xh(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Qh[e])?!!t[e]:!1}function ro(){return Xh}var $h=P({},ba,{key:function(e){if(e.key){var t=Yh[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ni(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Vh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ro,charCode:function(e){return e.type==="keypress"?Ni(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ni(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Zh=et($h),Kh=P({},Mi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),vr=et(Kh),Ih=P({},zn,{submitter:0}),Jh=et(Ih),Fh=P({},ba,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ro}),Wh=et(Fh),Ph=P({},zn,{propertyName:0,elapsedTime:0,pseudoElement:0}),ep=et(Ph),tp=P({},Mi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),np=et(tp),lp=P({},zn,{newState:0,oldState:0,source:0}),ap=et(lp),ip=[9,13,27,32],fo=un&&"CompositionEvent"in window,Na=null;un&&"documentMode"in document&&(Na=document.documentMode);var up=un&&"TextEvent"in window&&!Na,br=un&&(!fo||Na&&8<Na&&11>=Na),Sr=" ",Nr=!1;function Tr(e,t){switch(e){case"keyup":return ip.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zr(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var wl=!1;function op(e,t){switch(e){case"compositionend":return zr(t);case"keypress":return t.which!==32?null:(Nr=!0,Sr);case"textInput":return e=t.data,e===Sr&&Nr?null:e;default:return null}}function cp(e,t){if(wl)return e==="compositionend"||!fo&&Tr(e,t)?(e=pr(),Si=uo=Tn=null,wl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return br&&t.locale!=="ko"?null:t.data;default:return null}}var sp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Mr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!sp[e.type]:t==="textarea"}function Dr(e,t,n,l){jl?El?El.push(l):El=[l]:jl=l,t=Du(t,"onChange"),0<t.length&&(n=new zi("onChange","change",null,n,l),e.push({event:n,listeners:t}))}var Ta=null,za=null;function rp(e){hm(e,0)}function Di(e){var t=ya(e);if(or(t))return e}function Cr(e,t){if(e==="change")return t}var jr=!1;if(un){var mo;if(un){var ho="oninput"in document;if(!ho){var Er=document.createElement("div");Er.setAttribute("oninput","return;"),ho=typeof Er.oninput=="function"}mo=ho}else mo=!1;jr=mo&&(!document.documentMode||9<document.documentMode)}function wr(){Ta&&(Ta.detachEvent("onpropertychange",Ar),za=Ta=null)}function Ar(e){if(e.propertyName==="value"&&Di(za)){var t=[];Dr(t,za,e,lo(e)),hr(rp,t)}}function fp(e,t,n){e==="focusin"?(wr(),Ta=t,za=n,Ta.attachEvent("onpropertychange",Ar)):e==="focusout"&&wr()}function dp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Di(za)}function mp(e,t){if(e==="click")return Di(t)}function hp(e,t){if(e==="input"||e==="change")return Di(t)}function pp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var pt=typeof Object.is=="function"?Object.is:pp;function Ma(e,t){if(pt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),l=Object.keys(t);if(n.length!==l.length)return!1;for(l=0;l<n.length;l++){var a=n[l];if(!$u.call(t,a)||!pt(e[a],t[a]))return!1}return!0}function po(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function _r(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Or(e,t){var n=_r(e);e=0;for(var l;n;){if(n.nodeType===3){if(l=e+n.textContent.length,e<=t&&l>=t)return{node:n,offset:t-e};e=l}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=_r(n)}}function Br(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Br(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Rr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=po(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=po(e.document)}return t}function go(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var gp=un&&"documentMode"in document&&11>=document.documentMode,Al=null,yo=null,Da=null,xo=!1;function Ur(e,t,n){var l=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;xo||Al==null||Al!==po(l)||(l=Al,"selectionStart"in l&&go(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Da&&Ma(Da,l)||(Da=l,l=Du(yo,"onSelect"),0<l.length&&(t=new zi("onSelect","select",null,t,n),e.push({event:t,listeners:l}),t.target=Al)))}function el(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var _l={animationend:el("Animation","AnimationEnd"),animationiteration:el("Animation","AnimationIteration"),animationstart:el("Animation","AnimationStart"),transitionrun:el("Transition","TransitionRun"),transitionstart:el("Transition","TransitionStart"),transitioncancel:el("Transition","TransitionCancel"),transitionend:el("Transition","TransitionEnd")},vo={},Hr={};un&&(Hr=document.createElement("div").style,"AnimationEvent"in window||(delete _l.animationend.animation,delete _l.animationiteration.animation,delete _l.animationstart.animation),"TransitionEvent"in window||delete _l.transitionend.transition);function tl(e){if(vo[e])return vo[e];if(!_l[e])return e;var t=_l[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Hr)return vo[e]=t[n];return e}var kr=tl("animationend"),qr=tl("animationiteration"),Lr=tl("animationstart"),yp=tl("transitionrun"),xp=tl("transitionstart"),vp=tl("transitioncancel"),Gr=tl("transitionend"),Yr=new Map,bo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");bo.push("scrollEnd");function Rt(e,t){Yr.set(e,t),Pn(t,[e])}var bp=0;function on(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=qt.identifierPrefix;var n=bp++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Vr(e){if(e==null||typeof e=="string")return e;var t=null,n=Wl;if(n!==null)for(var l=0;l<n.length;l++){var a=e[n[l]];if(a!=null){if(a==="none")return"none";t=t==null?a:t+(" "+a)}}return t??e.default}function cn(e,t){return e=Vr(e),t=Vr(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Ci=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Dt=[],Ol=0,So=0;function ji(){for(var e=Ol,t=So=Ol=0;t<e;){var n=Dt[t];Dt[t++]=null;var l=Dt[t];Dt[t++]=null;var a=Dt[t];Dt[t++]=null;var i=Dt[t];if(Dt[t++]=null,l!==null&&a!==null){var u=l.pending;u===null?a.next=a:(a.next=u.next,u.next=a),l.pending=a}i!==0&&Qr(n,a,i)}}function Ei(e,t,n,l){Dt[Ol++]=e,Dt[Ol++]=t,Dt[Ol++]=n,Dt[Ol++]=l,So|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function No(e,t,n,l){return Ei(e,t,n,l),wi(e)}function nl(e,t){return Ei(e,null,null,t),wi(e)}function Qr(e,t,n){e.lanes|=n;var l=e.alternate;l!==null&&(l.lanes|=n);for(var a=!1,i=e.return;i!==null;)i.childLanes|=n,l=i.alternate,l!==null&&(l.childLanes|=n),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(a=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,a&&t!==null&&(a=31-mt(n),e=i.hiddenUpdates,l=e[a],l===null?e[a]=[t]:l.push(t),t.lane=n|536870912),i):null}function wi(e){if(50<Ka)throw Ka=0,vu=null,Error(r(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Bl={};function Sp(e,t,n,l){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function it(e,t,n,l){return new Sp(e,t,n,l)}function To(e){return e=e.prototype,!(!e||!e.isReactComponent)}function sn(e,t){var n=e.alternate;return n===null?(n=it(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Xr(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ai(e,t,n,l,a,i){var u=0;if(l=e,typeof l=="function")To(l)&&(u=1);else if(typeof l=="string")u=Ig(e,n,Vt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case Bt:return e=it(31,n,t,a),e.elementType=Bt,e.lanes=i,e;case zt:return ll(n.children,a,i,t);case rt:u=8,a|=24;break;case vn:return e=it(12,n,t,a|2),e.elementType=vn,e.lanes=i,e;case $:return e=it(13,n,t,a),e.elementType=$,e.lanes=i,e;case Z:return e=it(19,n,t,a),e.elementType=Z,e.lanes=i,e;case tn:case m:return e=a|32,e=it(30,n,t,e),e.elementType=m,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case ke:u=10;break e;case In:u=9;break e;case _:u=11;break e;case Te:u=14;break e;case ge:u=16,l=null;break e}u=29,n=Error(r(130,e===null?"null":typeof e,"")),l=null}return t=it(u,n,t,a),t.elementType=e,t.type=l,t.lanes=i,t}function ll(e,t,n,l){return e=it(7,e,l,t),e.lanes=n,e}function zo(e,t,n){return e=it(6,e,null,t),e.lanes=n,e}function $r(e){var t=it(18,null,null,0);return t.stateNode=e,t}function Mo(e,t,n){return t=it(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Zr=new WeakMap;function Ct(e,t){if(typeof e=="object"&&e!==null){var n=Zr.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Gs(t)},Zr.set(e,t),t)}return{value:e,source:t,stack:Gs(t)}}var Rl=[],Ul=0,_i=null,Ca=0,jt=[],Et=0,Mn=null,Xt=1,$t="";function rn(e,t){Rl[Ul++]=Ca,Rl[Ul++]=_i,_i=e,Ca=t}function Kr(e,t,n){jt[Et++]=Xt,jt[Et++]=$t,jt[Et++]=Mn,Mn=e;var l=Xt;e=$t;var a=32-mt(l)-1;l&=~(1<<a),n+=1;var i=32-mt(t)+a;if(30<i){var u=a-a%5;i=(l&(1<<u)-1).toString(32),l>>=u,a-=u,Xt=1<<32-mt(t)+a|n<<a|l,$t=i+e}else Xt=1<<i|n<<a|l,$t=e}function Oi(e){e.return!==null&&(rn(e,1),Kr(e,1,0))}function Do(e){for(;e===_i;)_i=Rl[--Ul],Rl[Ul]=null,Ca=Rl[--Ul],Rl[Ul]=null;for(;e===Mn;)Mn=jt[--Et],jt[Et]=null,$t=jt[--Et],jt[Et]=null,Xt=jt[--Et],jt[Et]=null}function Ir(e,t){jt[Et++]=Xt,jt[Et++]=$t,jt[Et++]=Mn,Xt=t.id,$t=t.overflow,Mn=e}var Le=null,De=null,ee=!1,Dn=null,wt=!1,Co=Error(r(519));function Cn(e){var t=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ja(Ct(t,e)),Co}function Jr(e){var t=e.stateNode,n=e.type,l=e.memoizedProps;switch(t[Qe]=e,t[at]=l,n){case"dialog":ae("cancel",t),ae("close",t);break;case"iframe":case"object":case"embed":ae("load",t);break;case"video":case"audio":for(n=0;n<Ja.length;n++)ae(Ja[n],t);break;case"source":ae("error",t);break;case"img":case"image":case"link":ae("error",t),ae("load",t);break;case"details":ae("toggle",t);break;case"input":ae("invalid",t),cr(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":ae("invalid",t);break;case"textarea":ae("invalid",t),rr(t,l.value,l.defaultValue,l.children)}n=l.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||l.suppressHydrationWarning===!0||xm(t.textContent,n)?(l.popover!=null&&(ae("beforetoggle",t),ae("toggle",t)),l.onScroll!=null&&ae("scroll",t),l.onScrollEnd!=null&&ae("scrollend",t),l.onClick!=null&&(t.onclick=Qt),t=!0):t=!1,t||Cn(e,!0)}function Bi(e){for(Le=e.return;Le;)switch(Le.tag){case 5:case 31:case 13:wt=!1;return;case 27:case 3:wt=!0;return;default:Le=Le.return}}function Hl(e){if(e!==Le)return!1;if(!ee)return Bi(e),ee=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||ls(e.type,e.memoizedProps)),n=!n),n&&De&&Cn(e),Bi(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));De=Hm(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));De=Hm(e)}else t===27?(t=De,Vn(e.type)?(e=ds,ds=null,De=e):De=t):De=Le?_t(e.stateNode.nextSibling):null;return!0}function al(){De=Le=null,ee=!1}function jo(){var e=Dn;return e!==null&&(ct===null?ct=e:ct.push.apply(ct,e),Dn=null),e}function ja(e){Dn===null?Dn=[e]:Dn.push(e)}var Eo=Yt(null),il=null,fn=null;function jn(e,t,n){Me(Eo,t._currentValue),t._currentValue=n}function dn(e){e._currentValue=Eo.current,Ve(Eo)}function Ri(e,t,n){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===n)break;e=e.return}}function wo(e,t,n,l){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var i=a.dependencies;if(i!==null){var u=a.child;i=i.firstContext;e:for(;i!==null;){var c=i;i=a;for(var f=0;f<t.length;f++)if(c.context===t[f]){i.lanes|=n,c=i.alternate,c!==null&&(c.lanes|=n),Ri(i.return,n,e),l||(u=null);break e}i=c.next}}else if(a.tag===18){if(u=a.return,u===null)throw Error(r(341));u.lanes|=n,i=u.alternate,i!==null&&(i.lanes|=n),Ri(u,n,e),u=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,u=a.alternate,u!==null&&(u.lanes|=n),Ri(a.return,n,e),u=a.child,u=u!==null?u.sibling:null):u=a.child;if(u!==null)u.return=a;else for(u=a;u!==null;){if(u===e){u=null;break}if(a=u.sibling,a!==null){a.return=u.return,u=a;break}u=u.return}a=u}}function ul(e,t,n,l){e=null;for(var a=t,i=!1;a!==null;){if(!i){if((a.flags&524288)!==0)i=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var u=a.alternate;if(u===null)throw Error(r(387));if(u=u.memoizedProps,u!==null){var c=a.type;pt(a.pendingProps.value,u.value)||(e!==null?e.push(c):e=[c])}}else if(a===ci.current){if(u=a.alternate,u===null)throw Error(r(387));u.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(ca):e=[ca])}a=a.return}return e!==null&&wo(t,e,n,l),t.flags|=262144,e!==null}function Ui(e){for(e=e.firstContext;e!==null;){if(!pt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ol(e){il=e,fn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Xe(e){return Fr(il,e)}function Hi(e,t){return il===null&&ol(e),Fr(e,t)}function Fr(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},fn===null){if(e===null)throw Error(r(308));fn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else fn=fn.next=t;return n}var Np=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Tp=h.unstable_scheduleCallback,zp=h.unstable_NormalPriority,Oe={$$typeof:ke,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ao(){return{controller:new Np,data:new Map,refCount:0}}function Ea(e){e.refCount--,e.refCount===0&&Tp(zp,function(){e.controller.abort()})}function Wr(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var l=t[e];n.indexOf(l)===-1&&n.push(l)}}}var wa=null;function Mp(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Aa=null,_o=0,cl=0,kl=null;function Dp(e,t){if(Aa===null){var n=Aa=[];_o=0,cl=Kc(),kl={status:"pending",value:void 0,then:function(l){n.push(l)}}}return _o++,t.then(Pr,Pr),t}function Pr(){if(--_o===0&&(wa=null,Aa!==null)){kl!==null&&(kl.status="fulfilled");var e=Aa;Aa=null,cl=0,kl=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Cp(e,t){var n=[],l={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var a=0;a<n.length;a++)(0,n[a])(t)},function(a){for(l.status="rejected",l.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),l}var ef=k.S;k.S=function(e,t){if(Zd=ft(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Dp(e,t),wa!==null)for(var n=na;n!==null;)Wr(n,wa),n=n.next;if(n=e.types,n!==null){for(var l=na;l!==null;)Wr(l,n),l=l.next;if(cl!==0){l=wa,l===null&&(l=wa=[]);for(var a=0;a<n.length;a++){var i=n[a];l.indexOf(i)===-1&&l.push(i)}}}ef!==null&&ef(e,t)};var sl=Yt(null);function Oo(){var e=sl.current;return e!==null?e:ze.pooledCache}function ki(e,t){t===null?Me(sl,sl.current):Me(sl,t.pool)}function tf(){var e=Oo();return e===null?null:{parent:Oe._currentValue,pool:e}}var ql=Error(r(460)),Bo=Error(r(474)),qi=Error(r(542)),Li={then:function(){}};function nf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function lf(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Qt,Qt),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,uf(e),e===void 0&&!("reason"in t)?Error(r(600)):e;default:if(typeof t.status=="string")t.then(Qt,Qt);else{if(e=ze,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=l}},function(l){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,uf(e),e}throw fl=t,ql}}function rl(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(fl=n,ql):n}}var fl=null;function af(){if(fl===null)throw Error(r(459));var e=fl;return fl=null,e}function uf(e){if(e===ql||e===qi)throw Error(r(483))}var Ll=null,_a=0;function Gi(e){var t=_a;return _a+=1,Ll===null&&(Ll=[]),lf(Ll,e,t)}function En(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Yi(e,t){throw t.$$typeof===re?Error(r(525)):(e=Object.prototype.toString.call(t),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function of(e){function t(y,d){if(e){var v=y.deletions;v===null?(y.deletions=[d],y.flags|=16):v.push(d)}}function n(y,d){if(!e)return null;for(;d!==null;)t(y,d),d=d.sibling;return null}function l(y){for(var d=new Map;y!==null;)y.key===null?d.set(y.index,y):d.set(y.key,y),y=y.sibling;return d}function a(y,d){return y=sn(y,d),y.index=0,y.sibling=null,y}function i(y,d,v){return y.index=v,e?(v=y.alternate,v!==null?(v=v.index,v<d?(y.flags|=2,d):v):(y.flags|=134217730,d)):(y.flags|=1048576,d)}function u(y){return e&&y.alternate===null&&(y.flags|=134217730),y}function c(y,d,v,T){return d===null||d.tag!==6?(d=zo(v,y.mode,T),d.return=y,d):(d=a(d,v),d.return=y,d)}function f(y,d,v,T){var R=v.type;return R===zt?(y=S(y,d,v.props.children,T,v.key),En(y,v),y):d!==null&&(d.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===ge&&rl(R)===d.type)?(d=a(d,v.props),En(d,v),d.return=y,d):(d=Ai(v.type,v.key,v.props,null,y.mode,T),En(d,v),d.return=y,d)}function x(y,d,v,T){return d===null||d.tag!==4||d.stateNode.containerInfo!==v.containerInfo||d.stateNode.implementation!==v.implementation?(d=Mo(v,y.mode,T),d.return=y,d):(d=a(d,v.children||[]),d.return=y,d)}function S(y,d,v,T,R){return d===null||d.tag!==7?(d=ll(v,y.mode,T,R),d.return=y,d):(d=a(d,v),d.return=y,d)}function z(y,d,v){if(typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint")return d=zo(""+d,y.mode,v),d.return=y,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case Gt:return v=Ai(d.type,d.key,d.props,null,y.mode,v),En(v,d),v.return=y,v;case Tt:return d=Mo(d,y.mode,v),d.return=y,d;case ge:return d=rl(d),z(y,d,v)}if(he(d)||G(d))return d=ll(d,y.mode,v,null),d.return=y,d;if(typeof d.then=="function")return z(y,Gi(d),v);if(d.$$typeof===ke)return z(y,Hi(y,d),v);Yi(y,d)}return null}function p(y,d,v,T){var R=d!==null?d.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return R!==null?null:c(y,d,""+v,T);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Gt:return v.key===R?f(y,d,v,T):null;case Tt:return v.key===R?x(y,d,v,T):null;case ge:return v=rl(v),p(y,d,v,T)}if(he(v)||G(v))return R!==null?null:S(y,d,v,T,null);if(typeof v.then=="function")return p(y,d,Gi(v),T);if(v.$$typeof===ke)return p(y,d,Hi(y,v),T);Yi(y,v)}return null}function b(y,d,v,T,R){if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return y=y.get(v)||null,c(d,y,""+T,R);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case Gt:return y=y.get(T.key===null?v:T.key)||null,f(d,y,T,R);case Tt:return y=y.get(T.key===null?v:T.key)||null,x(d,y,T,R);case ge:return T=rl(T),b(y,d,v,T,R)}if(he(T)||G(T))return y=y.get(v)||null,S(d,y,T,R,null);if(typeof T.then=="function")return b(y,d,v,Gi(T),R);if(T.$$typeof===ke)return b(y,d,v,Hi(d,T),R);Yi(d,T)}return null}function A(y,d,v,T){for(var R=null,oe=null,q=d,X=d=0,Ue=null;q!==null&&X<v.length;X++){q.index>X?(Ue=q,q=null):Ue=q.sibling;var se=p(y,q,v[X],T);if(se===null){q===null&&(q=Ue);break}e&&q&&se.alternate===null&&t(y,q),d=i(se,d,X),oe===null?R=se:oe.sibling=se,oe=se,q=Ue}if(X===v.length)return n(y,q),ee&&rn(y,X),R;if(q===null){for(;X<v.length;X++)q=z(y,v[X],T),q!==null&&(d=i(q,d,X),oe===null?R=q:oe.sibling=q,oe=q);return ee&&rn(y,X),R}for(q=l(q);X<v.length;X++)Ue=b(q,y,X,v[X],T),Ue!==null&&(e&&(se=Ue.alternate,se!==null&&q.delete(se.key===null?X:se.key)),d=i(Ue,d,X),oe===null?R=Ue:oe.sibling=Ue,oe=Ue);return e&&q.forEach(function(Kn){return t(y,Kn)}),ee&&rn(y,X),R}function U(y,d,v,T){if(v==null)throw Error(r(151));for(var R=null,oe=null,q=d,X=d=0,Ue=null,se=v.next();q!==null&&!se.done;X++,se=v.next()){q.index>X?(Ue=q,q=null):Ue=q.sibling;var Kn=p(y,q,se.value,T);if(Kn===null){q===null&&(q=Ue);break}e&&q&&Kn.alternate===null&&t(y,q),d=i(Kn,d,X),oe===null?R=Kn:oe.sibling=Kn,oe=Kn,q=Ue}if(se.done)return n(y,q),ee&&rn(y,X),R;if(q===null){for(;!se.done;X++,se=v.next())se=z(y,se.value,T),se!==null&&(d=i(se,d,X),oe===null?R=se:oe.sibling=se,oe=se);return ee&&rn(y,X),R}for(q=l(q);!se.done;X++,se=v.next())se=b(q,y,X,se.value,T),se!==null&&(e&&(Ue=se.alternate,Ue!==null&&q.delete(Ue.key===null?X:Ue.key)),d=i(se,d,X),oe===null?R=se:oe.sibling=se,oe=se);return e&&q.forEach(function(oy){return t(y,oy)}),ee&&rn(y,X),R}function W(y,d,v,T){if(typeof v=="object"&&v!==null&&v.type===zt&&v.key===null&&v.props.ref===void 0&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case Gt:e:{for(var R=v.key;d!==null;){if(d.key===R){if(R=v.type,R===zt){if(d.tag===7){n(y,d.sibling),T=a(d,v.props.children),En(T,v),T.return=y,y=T;break e}}else if(d.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===ge&&rl(R)===d.type){n(y,d.sibling),T=a(d,v.props),En(T,v),T.return=y,y=T;break e}n(y,d);break}else t(y,d);d=d.sibling}v.type===zt?(T=ll(v.props.children,y.mode,T,v.key),En(T,v),T.return=y,y=T):(T=Ai(v.type,v.key,v.props,null,y.mode,T),En(T,v),T.return=y,y=T)}return u(y);case Tt:e:{for(R=v.key;d!==null;){if(d.key===R)if(d.tag===4&&d.stateNode.containerInfo===v.containerInfo&&d.stateNode.implementation===v.implementation){n(y,d.sibling),T=a(d,v.children||[]),T.return=y,y=T;break e}else{n(y,d);break}else t(y,d);d=d.sibling}T=Mo(v,y.mode,T),T.return=y,y=T}return u(y);case ge:return v=rl(v),W(y,d,v,T)}if(he(v))return A(y,d,v,T);if(G(v)){if(R=G(v),typeof R!="function")throw Error(r(150));return v=R.call(v),U(y,d,v,T)}if(typeof v.then=="function")return W(y,d,Gi(v),T);if(v.$$typeof===ke)return W(y,d,Hi(y,v),T);Yi(y,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,d!==null&&d.tag===6?(n(y,d.sibling),T=a(d,v),T.return=y,y=T):(n(y,d),T=zo(v,y.mode,T),T.return=y,y=T),u(y)):n(y,d)}return function(y,d,v,T){try{_a=0;var R=W(y,d,v,T);return Ll=null,R}catch(q){if(q===ql||q===qi)throw q;var oe=it(29,q,null,y.mode);return oe.lanes=T,oe.return=y,oe}finally{}}}var dl=of(!0),cf=of(!1),wn=!1;function Ro(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Uo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function An(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function _n(e,t,n){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(pe&2)!==0){var a=l.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),l.pending=t,t=wi(e),Qr(e,null,n),t}return Ei(e,l,t,n),wi(e)}function Oa(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,n|=l,t.lanes=n,Ks(e,n)}}function Ho(e,t){var n=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,n===l)){var a=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var u={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?a=i=u:i=i.next=u,n=n.next}while(n!==null);i===null?a=i=t:i=i.next=t}else a=i=t;n={baseState:l.baseState,firstBaseUpdate:a,lastBaseUpdate:i,shared:l.shared,callbacks:l.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var ko=!1;function Ba(){if(ko){var e=kl;if(e!==null)throw e}}function Ra(e,t,n,l){ko=!1;var a=e.updateQueue;wn=!1;var i=a.firstBaseUpdate,u=a.lastBaseUpdate,c=a.shared.pending;if(c!==null){a.shared.pending=null;var f=c,x=f.next;f.next=null,u===null?i=x:u.next=x,u=f;var S=e.alternate;S!==null&&(S=S.updateQueue,c=S.lastBaseUpdate,c!==u&&(c===null?S.firstBaseUpdate=x:c.next=x,S.lastBaseUpdate=f))}if(i!==null){var z=a.baseState;u=0,S=x=f=null,c=i;do{var p=c.lane&-536870913,b=p!==c.lane;if(b?(ue&p)===p:(l&p)===p){p!==0&&p===cl&&(ko=!0),S!==null&&(S=S.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var A=e,U=c;p=t;var W=n;switch(U.tag){case 1:if(A=U.payload,typeof A=="function"){z=A.call(W,z,p);break e}z=A;break e;case 3:A.flags=A.flags&-65537|128;case 0:if(A=U.payload,p=typeof A=="function"?A.call(W,z,p):A,p==null)break e;z=P({},z,p);break e;case 2:wn=!0}}p=c.callback,p!==null&&(e.flags|=64,b&&(e.flags|=8192),b=a.callbacks,b===null?a.callbacks=[p]:b.push(p))}else b={lane:p,tag:c.tag,payload:c.payload,callback:c.callback,next:null},S===null?(x=S=b,f=z):S=S.next=b,u|=p;if(c=c.next,c===null){if(c=a.shared.pending,c===null)break;b=c,c=b.next,b.next=null,a.lastBaseUpdate=b,a.shared.pending=null}}while(!0);S===null&&(f=z),a.baseState=f,a.firstBaseUpdate=x,a.lastBaseUpdate=S,i===null&&(a.shared.lanes=0),qn|=u,e.lanes=u,e.memoizedState=z}}function sf(e,t){if(typeof e!="function")throw Error(r(191,e));e.call(t)}function rf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)sf(n[e],t)}var On=Yt(null),Vi=Yt(0);function ff(e,t){e=yn,Me(Vi,e),Me(On,t),yn=e|t.baseLanes}function qo(){Me(Vi,yn),Me(On,On.current)}function Lo(){yn=Vi.current,Ve(On),Ve(Vi)}var $e=Yt(null),Fe=null;function Bn(e){var t=e.alternate;Me(Ze,Ze.current&1),Me($e,e),Fe===null&&(t===null||On.current!==null||t.memoizedState!==null)&&(Fe=e)}function Go(e){Me(Ze,Ze.current),Me($e,e),Fe===null&&(Fe=e)}function df(e){e.tag===22?(Me(Ze,Ze.current),Me($e,e),Fe===null&&(Fe=e)):Rn()}function Rn(){Me(Ze,Ze.current),Me($e,$e.current)}function gt(e){Ve($e),Fe===e&&(Fe=null),Ve(Ze)}var Ze=Yt(0);function Ua(e,t){Me($e,$e.current),Me(Ze,t)}function Yo(e){Ve(Ze),Ve($e),Fe===e&&(Fe=null)}function Qi(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||rs(n)||fs(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var mn=0,F=null,Se=null,Be=null,Xi=!1,Gl=!1,ml=!1,$i=0,Ha=0,Yl=null,jp=0;function we(){throw Error(r(321))}function Vo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!pt(e[n],t[n]))return!1;return!0}function Qo(e,t,n,l,a,i){return mn=i,F=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,k.H=e===null||e.memoizedState===null?If:Jf,ml=!1,i=n(l,a),ml=!1,Gl&&(i=hf(t,n,l,a)),mf(e),i}function mf(e){k.H=Pi;var t=Se!==null&&Se.next!==null;if(mn=0,Be=Se=F=null,Xi=!1,Ha=0,Yl=null,t)throw Error(r(300));e===null||Re||(e=e.dependencies,e!==null&&Ui(e)&&(Re=!0))}function hf(e,t,n,l){F=e;var a=0;do{if(Gl&&(Yl=null),Ha=0,Gl=!1,25<=a)throw Error(r(301));if(a+=1,Be=Se=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}k.H=Up,i=t(n,l)}while(Gl);return i}function Ep(){var e=k.H,t=e.useState()[0];return t=typeof t.then=="function"?ka(t):t,e=e.useState()[0],(Se!==null?Se.memoizedState:null)!==e&&(F.flags|=1024),t}function Xo(){var e=$i!==0;return $i=0,e}function $o(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Zo(e){if(Xi){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Xi=!1}mn=0,Be=Se=F=null,Gl=!1,Ha=$i=0,Yl=null}function tt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Be===null?F.memoizedState=Be=e:Be=Be.next=e,Be}function _e(){if(Se===null){var e=F.alternate;e=e!==null?e.memoizedState:null}else e=Se.next;var t=Be===null?F.memoizedState:Be.next;if(t!==null)Be=t,Se=e;else{if(e===null)throw F.alternate===null?Error(r(467)):Error(r(310));Se=e,e={memoizedState:Se.memoizedState,baseState:Se.baseState,baseQueue:Se.baseQueue,queue:Se.queue,next:null},Be===null?F.memoizedState=Be=e:Be=Be.next=e}return Be}function Zi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ka(e){var t=Ha;return Ha+=1,Yl===null&&(Yl=[]),e=lf(Yl,e,t),t=F,(Be===null?t.memoizedState:Be.next)===null&&(t=t.alternate,k.H=t===null||t.memoizedState===null?If:Jf),e}function Ki(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ka(e);if(e.$$typeof===C)return;if(e.$$typeof===ke)return Xe(e)}throw Error(r(438,String(e)))}function Ko(e){var t=null,n=F.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var l=F.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Zi(),F.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),l=0;l<e;l++)n[l]=Jn;return t.index++,n}function hn(e,t){return typeof t=="function"?t(e):t}function Ii(e){var t=_e();return Io(t,Se,e)}function Io(e,t,n){var l=e.queue;if(l===null)throw Error(r(311));l.lastRenderedReducer=n;var a=e.baseQueue,i=l.pending;if(i!==null){if(a!==null){var u=a.next;a.next=i.next,i.next=u}t.baseQueue=a=i,l.pending=null}if(i=e.baseState,a===null)e.memoizedState=i;else{t=a.next;var c=u=null,f=null,x=t,S=!1;do{var z=x.lane&-536870913;if(z!==x.lane?(ue&z)===z:(mn&z)===z){var p=x.revertLane;if(p===0)f!==null&&(f=f.next={lane:0,revertLane:0,gesture:null,action:x.action,hasEagerState:x.hasEagerState,eagerState:x.eagerState,next:null}),z===cl&&(S=!0);else if((mn&p)===p){x=x.next,p===cl&&(S=!0);continue}else z={lane:0,revertLane:x.revertLane,gesture:null,action:x.action,hasEagerState:x.hasEagerState,eagerState:x.eagerState,next:null},f===null?(c=f=z,u=i):f=f.next=z,F.lanes|=p,qn|=p;z=x.action,ml&&n(i,z),i=x.hasEagerState?x.eagerState:n(i,z)}else p={lane:z,revertLane:x.revertLane,gesture:x.gesture,action:x.action,hasEagerState:x.hasEagerState,eagerState:x.eagerState,next:null},f===null?(c=f=p,u=i):f=f.next=p,F.lanes|=z,qn|=z;x=x.next}while(x!==null&&x!==t);if(f===null?u=i:f.next=c,!pt(i,e.memoizedState)&&(Re=!0,S&&(n=kl,n!==null)))throw n;e.memoizedState=i,e.baseState=u,e.baseQueue=f,l.lastRenderedState=i}return a===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Jo(e){var t=_e(),n=t.queue;if(n===null)throw Error(r(311));n.lastRenderedReducer=e;var l=n.dispatch,a=n.pending,i=t.memoizedState;if(a!==null){n.pending=null;var u=a=a.next;do i=e(i,u.action),u=u.next;while(u!==a);pt(i,t.memoizedState)||(Re=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,l]}function pf(e,t,n){var l=F,a=_e(),i=ee;if(i){if(n===void 0)throw Error(r(407));n=n()}else n=t();var u=!pt((Se||a).memoizedState,n);if(u&&(a.memoizedState=n,Re=!0),a=a.queue,Po(xf.bind(null,l,a,e),[e]),e=a.getSnapshot!==t||u||Be!==null&&(Be.memoizedState.tag&1)!==0,Vl(e?9:8,{destroy:void 0},yf.bind(null,l,a,n,t),null),e){if(l.flags|=2048,ze===null)throw Error(r(349));i||(mn&127)!==0||gf(l,t,n)}return n}function gf(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=F.updateQueue,t===null?(t=Zi(),F.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function yf(e,t,n,l){t.value=n,t.getSnapshot=l,vf(t)&&bf(e)}function xf(e,t,n){return n(function(){vf(t)&&bf(e)})}function vf(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!pt(e,n)}catch{return!0}}function bf(e){var t=nl(e,2);t!==null&&st(t,e,2)}function Fo(e){var t=tt();if(typeof e=="function"){var n=e;if(e=n(),ml){Nn(!0);try{n()}finally{Nn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hn,lastRenderedState:e},t}function Sf(e,t,n,l){return e.baseState=n,Io(e,Se,typeof l=="function"?l:hn)}function wp(e,t,n,l,a){if(Wi(e))throw Error(r(485));if(e=t.action,e!==null){var i={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};k.T!==null?n(!0):i.isTransition=!1,l(i),n=t.pending,n===null?(i.next=t.pending=i,Nf(t,i)):(i.next=n.next,t.pending=n.next=i)}}function Nf(e,t){var n=t.action,l=t.payload,a=e.state;if(t.isTransition){var i=k.T,u={};u.types=i!==null?i.types:null,k.T=u;try{var c=n(a,l),f=k.S;f!==null&&f(u,c),Tf(e,t,c)}catch(x){Wo(e,t,x)}finally{i!==null&&u.types!==null&&(i.types=u.types),k.T=i}}else try{i=n(a,l),Tf(e,t,i)}catch(x){Wo(e,t,x)}}function Tf(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(l){zf(e,t,l)},function(l){return Wo(e,t,l)}):zf(e,t,n)}function zf(e,t,n){t.status="fulfilled",t.value=n,Mf(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Nf(e,n)))}function Wo(e,t,n){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=n,Mf(t),t=t.next;while(t!==l)}e.action=null}function Mf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Df(e,t){return t}function Cf(e,t){if(ee){var n=ze.formState;if(n!==null){e:{var l=F;if(ee){if(De){t:{for(var a=De,i=wt;a.nodeType!==8;){if(!i){a=null;break t}if(a=_t(a.nextSibling),a===null){a=null;break t}}i=a.data,a=i==="F!"||i==="F"?a:null}if(a){De=_t(a.nextSibling),l=a.data==="F!";break e}}Cn(l)}l=!1}l&&(t=n[0])}}return n=tt(),n.memoizedState=n.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Df,lastRenderedState:t},n.queue=l,n=$f.bind(null,F,l),l.dispatch=n,l=Fo(!1),i=ac.bind(null,F,!1,l.queue),l=tt(),a={state:t,dispatch:null,action:e,pending:null},l.queue=a,n=wp.bind(null,F,a,i,n),a.dispatch=n,l.memoizedState=e,[t,n,!1]}function jf(e){var t=_e();return Ef(t,Se,e)}function Ef(e,t,n){if(t=Io(e,t,Df)[0],e=Ii(hn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=ka(t)}catch(u){throw u===ql?qi:u}else l=t;t=_e();var a=t.queue,i=a.dispatch;return n!==t.memoizedState&&(F.flags|=2048,Vl(9,{destroy:void 0},Ap.bind(null,a,n),null)),[l,i,e]}function Ap(e,t){e.action=t}function wf(e){var t=_e(),n=Se;if(n!==null)return Ef(t,n,e);_e(),t=t.memoizedState,n=_e();var l=n.queue.dispatch;return n.memoizedState=e,[t,l,!1]}function Vl(e,t,n,l){return e={tag:e,create:n,deps:l,inst:t,next:null},t=F.updateQueue,t===null&&(t=Zi(),F.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(l=n.next,n.next=e,e.next=l,t.lastEffect=e),e}function Af(){return _e().memoizedState}function Ji(e,t,n,l){var a=tt();F.flags|=e,a.memoizedState=Vl(1|t,{destroy:void 0},n,l===void 0?null:l)}function Fi(e,t,n,l){var a=_e();l=l===void 0?null:l;var i=a.memoizedState.inst;Se!==null&&l!==null&&Vo(l,Se.memoizedState.deps)?a.memoizedState=Vl(t,i,n,l):(F.flags|=e,a.memoizedState=Vl(1|t,i,n,l))}function _f(e,t){Ji(8390656,8,e,t)}function Po(e,t){Fi(2048,8,e,t)}function _p(e){F.flags|=4;var t=F.updateQueue;if(t===null)t=Zi(),F.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Of(e){var t=_e().memoizedState;return _p({ref:t,nextImpl:e}),function(){if((pe&2)!==0)throw Error(r(440));return t.impl.apply(void 0,arguments)}}function Bf(e,t){return Fi(4,2,e,t)}function Rf(e,t){return Fi(4,4,e,t)}function Uf(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Hf(e,t,n){n=n!=null?n.concat([e]):null,Fi(4,4,Uf.bind(null,t,e),n)}function ec(){}function kf(e,t){var n=_e();t=t===void 0?null:t;var l=n.memoizedState;return t!==null&&Vo(t,l[1])?l[0]:(n.memoizedState=[e,t],e)}function qf(e,t){var n=_e();t=t===void 0?null:t;var l=n.memoizedState;if(t!==null&&Vo(t,l[1]))return l[0];if(l=e(),ml){Nn(!0);try{e()}finally{Nn(!1)}}return n.memoizedState=[l,t],l}function tc(e,t,n){return n===void 0||(mn&1073741824)!==0&&(ue&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=Id(),F.lanes|=e,qn|=e,n)}function Lf(e,t,n,l){return pt(n,t)?n:On.current!==null?(e=tc(e,n,l),pt(e,t)||(Re=!0),e):(mn&106)===0||(mn&1073741824)!==0&&(ue&261930)===0?(Re=!0,e.memoizedState=n):(e=Id(),F.lanes|=e,qn|=e,t)}function Gf(e,t,n,l,a){var i=K.p;K.p=i!==0&&8>i?i:8;var u=k.T,c={};c.types=u!==null?u.types:null,k.T=c,ac(e,!1,t,n);try{var f=a(),x=k.S;if(x!==null&&x(c,f),f!==null&&typeof f=="object"&&typeof f.then=="function"){var S=Cp(f,l);qa(e,t,S,bt(e))}else qa(e,t,l,bt(e))}catch(z){qa(e,t,{then:function(){},status:"rejected",reason:z},bt())}finally{K.p=i,u!==null&&c.types!==null&&(u.types=c.types),k.T=u}}function Op(){}function nc(e,t,n,l){if(e.tag!==5)throw Error(r(476));var a=Yf(e).queue;Gf(e,a,t,nn,n===null?Op:function(){return Vf(e),n(l)})}function Yf(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:nn,baseState:nn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hn,lastRenderedState:nn},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Vf(e){var t=Yf(e);t.next===null&&(t=e.alternate.memoizedState),qa(e,t.next.queue,{},bt())}function lc(){return Xe(ca)}function Qf(){return _e().memoizedState}function Xf(){return _e().memoizedState}function Bp(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=bt();e=An(n);var l=_n(t,e,n);l!==null&&(st(l,t,n),Oa(l,t,n)),t={cache:Ao()},e.payload=t;return}t=t.return}}function Rp(e,t,n){var l=bt();n={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Wi(e)?Zf(t,n):(n=No(e,t,n,l),n!==null&&(st(n,e,l),Kf(n,t,l)))}function $f(e,t,n){var l=bt();qa(e,t,n,l)}function qa(e,t,n,l){var a={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Wi(e))Zf(t,a);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var u=t.lastRenderedState,c=i(u,n);if(a.hasEagerState=!0,a.eagerState=c,pt(c,u))return Ei(e,t,a,0),ze===null&&ji(),!1}catch{}finally{}if(n=No(e,t,a,l),n!==null)return st(n,e,l),Kf(n,t,l),!0}return!1}function ac(e,t,n,l){if(l={lane:2,revertLane:Kc(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Wi(e)){if(t)throw Error(r(479))}else t=No(e,n,l,2),t!==null&&st(t,e,2)}function Wi(e){var t=e.alternate;return e===F||t!==null&&t===F}function Zf(e,t){Gl=Xi=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Kf(e,t,n){if((n&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,n|=l,t.lanes=n,Ks(e,n)}}var Pi={readContext:Xe,use:Ki,useCallback:we,useContext:we,useEffect:we,useImperativeHandle:we,useLayoutEffect:we,useInsertionEffect:we,useMemo:we,useReducer:we,useRef:we,useState:we,useDebugValue:we,useDeferredValue:we,useTransition:we,useSyncExternalStore:we,useId:we,useHostTransitionStatus:we,useFormState:we,useActionState:we,useOptimistic:we,useMemoCache:we,useCacheRefresh:we,useEffectEvent:we},If={readContext:Xe,use:Ki,useCallback:function(e,t){return tt().memoizedState=[e,t===void 0?null:t],e},useContext:Xe,useEffect:_f,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Ji(4194308,4,Uf.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ji(4194308,4,e,t)},useInsertionEffect:function(e,t){Ji(4,2,e,t)},useMemo:function(e,t){var n=tt();t=t===void 0?null:t;var l=e();if(ml){Nn(!0);try{e()}finally{Nn(!1)}}return n.memoizedState=[l,t],l},useReducer:function(e,t,n){var l=tt();if(n!==void 0){var a=n(t);if(ml){Nn(!0);try{n(t)}finally{Nn(!1)}}}else a=t;return l.memoizedState=l.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},l.queue=e,e=e.dispatch=Rp.bind(null,F,e),[l.memoizedState,e]},useRef:function(e){var t=tt();return e={current:e},t.memoizedState=e},useState:function(e){e=Fo(e);var t=e.queue,n=$f.bind(null,F,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:ec,useDeferredValue:function(e,t){var n=tt();return tc(n,e,t)},useTransition:function(){var e=Fo(!1);return e=Gf.bind(null,F,e.queue,!0,!1),tt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var l=F,a=tt();if(ee){if(n===void 0)throw Error(r(407));n=n()}else{if(n=t(),ze===null)throw Error(r(349));(ue&127)!==0||gf(l,t,n)}a.memoizedState=n;var i={value:n,getSnapshot:t};return a.queue=i,_f(xf.bind(null,l,i,e),[e]),l.flags|=2048,Vl(9,{destroy:void 0},yf.bind(null,l,i,n,t),null),n},useId:function(){var e=tt(),t=ze.identifierPrefix;if(ee){var n=$t,l=Xt;n=(l&~(1<<32-mt(l)-1)).toString(32)+n,t="_"+t+"R_"+n,n=$i++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=jp++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:lc,useFormState:Cf,useActionState:Cf,useOptimistic:function(e){var t=tt();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=ac.bind(null,F,!0,n),n.dispatch=t,[e,t]},useMemoCache:Ko,useCacheRefresh:function(){return tt().memoizedState=Bp.bind(null,F)},useEffectEvent:function(e){var t=tt(),n={impl:e};return t.memoizedState=n,function(){if((pe&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}},Jf={readContext:Xe,use:Ki,useCallback:kf,useContext:Xe,useEffect:Po,useImperativeHandle:Hf,useInsertionEffect:Bf,useLayoutEffect:Rf,useMemo:qf,useReducer:Ii,useRef:Af,useState:function(){return Ii(hn)},useDebugValue:ec,useDeferredValue:function(e,t){var n=_e();return Lf(n,Se.memoizedState,e,t)},useTransition:function(){var e=Ii(hn)[0],t=_e().memoizedState;return[typeof e=="boolean"?e:ka(e),t]},useSyncExternalStore:pf,useId:Qf,useHostTransitionStatus:lc,useFormState:jf,useActionState:jf,useOptimistic:function(e,t){var n=_e();return Sf(n,Se,e,t)},useMemoCache:Ko,useCacheRefresh:Xf,useEffectEvent:Of},Up={readContext:Xe,use:Ki,useCallback:kf,useContext:Xe,useEffect:Po,useImperativeHandle:Hf,useInsertionEffect:Bf,useLayoutEffect:Rf,useMemo:qf,useReducer:Jo,useRef:Af,useState:function(){return Jo(hn)},useDebugValue:ec,useDeferredValue:function(e,t){var n=_e();return Se===null?tc(n,e,t):Lf(n,Se.memoizedState,e,t)},useTransition:function(){var e=Jo(hn)[0],t=_e().memoizedState;return[typeof e=="boolean"?e:ka(e),t]},useSyncExternalStore:pf,useId:Qf,useHostTransitionStatus:lc,useFormState:wf,useActionState:wf,useOptimistic:function(e,t){var n=_e();return Se!==null?Sf(n,Se,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Ko,useCacheRefresh:Xf,useEffectEvent:Of};function ic(e,t,n,l){t=e.memoizedState,n=n(l,t),n=n==null?t:P({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var uc={enqueueSetState:function(e,t,n){e=e._reactInternals;var l=bt(),a=An(l);a.payload=t,n!=null&&(a.callback=n),t=_n(e,a,l),t!==null&&(st(t,e,l),Oa(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var l=bt(),a=An(l);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=_n(e,a,l),t!==null&&(st(t,e,l),Oa(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=bt(),l=An(n);l.tag=2,t!=null&&(l.callback=t),t=_n(e,l,n),t!==null&&(st(t,e,n),Oa(t,e,n))}};function Ff(e,t,n,l,a,i,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,i,u):t.prototype&&t.prototype.isPureReactComponent?!Ma(n,l)||!Ma(a,i):!0}function Wf(e,t,n,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,l),t.state!==e&&uc.enqueueReplaceState(t,t.state,null)}function hl(e,t){var n=t;if("ref"in t){n={};for(var l in t)l!=="ref"&&(n[l]=t[l])}if(e=e.defaultProps){n===t&&(n=P({},n));for(var a in e)n[a]===void 0&&(n[a]=e[a])}return n}function Pf(e){Ci(e)}function ed(e){console.error(e)}function td(e){Ci(e)}function eu(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function nd(e,t,n){try{var l=e.onCaughtError;l(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function oc(e,t,n){return n=An(n),n.tag=3,n.payload={element:null},n.callback=function(){eu(e,t)},n}function ld(e){return e=An(e),e.tag=3,e}function ad(e,t,n,l){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var i=l.value;e.payload=function(){return a(i)},e.callback=function(){nd(t,n,l)}}var u=n.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){nd(t,n,l),typeof a!="function"&&(Ln===null?Ln=new Set([this]):Ln.add(this));var c=l.stack;this.componentDidCatch(l.value,{componentStack:c!==null?c:""})})}function Hp(e,t,n,l,a){if(n.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=n.alternate,t!==null&&ul(t,n,a,!0),n=$e.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Fe===null?Su():n.alternate===null&&Ae===0&&(Ae=3),n.flags&=-257,n.flags|=65536,n.lanes=a,l===Li?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([l]):t.add(l),Xc(e,l,a)),!1;case 22:return n.flags|=65536,l===Li?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([l]):n.add(l)),Xc(e,l,a)),!1}throw Error(r(435,n.tag))}return Xc(e,l,a),Su(),!1}if(ee)return t=$e.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,l!==Co&&(e=Error(r(422),{cause:l}),ja(Ct(e,n)))):(l!==Co&&(t=Error(r(423),{cause:l}),ja(Ct(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,l=Ct(l,n),a=oc(e.stateNode,l,a),Ho(e,a),Ae!==4&&(Ae=2)),!1;var i=Error(r(520),{cause:l});if(i=Ct(i,n),Za===null?Za=[i]:Za.push(i),Ae!==4&&(Ae=2),t===null)return!0;l=Ct(l,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=oc(n.stateNode,l,e),Ho(n,e),!1;case 1:if(t=n.type,i=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Ln===null||!Ln.has(i))))return n.flags|=65536,a&=-a,n.lanes|=a,a=ld(a),ad(a,e,n,l),Ho(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var cc=Error(r(461)),Re=!1;function He(e,t,n,l){t.child=e===null?cf(t,null,n,l):dl(t,e.child,n,l)}function id(e,t,n,l,a){n=n.render;var i=t.ref;if("ref"in l){var u={};for(var c in l)c!=="ref"&&(u[c]=l[c])}else u=l;return ol(t),l=Qo(e,t,n,u,i,a),c=Xo(),e!==null&&!Re?($o(e,t,a),pn(e,t,a)):(ee&&c&&Oi(t),t.flags|=1,He(e,t,l,a),t.child)}function ud(e,t,n,l,a){if(e===null){var i=n.type;return typeof i=="function"&&!To(i)&&i.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=i,od(e,t,i,l,a)):(e=Ai(n.type,null,l,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!gc(e,a)){var u=i.memoizedProps;if(n=n.compare,n=n!==null?n:Ma,n(u,l)&&e.ref===t.ref)return pn(e,t,a)}return t.flags|=1,e=sn(i,l),e.ref=t.ref,e.return=t,t.child=e}function od(e,t,n,l,a){if(e!==null){var i=e.memoizedProps;if(Ma(i,l)&&e.ref===t.ref)if(Re=!1,t.pendingProps=l=i,gc(e,a))(e.flags&131072)!==0&&(Re=!0);else return t.lanes=e.lanes,pn(e,t,a)}return sc(e,t,n,l,a)}function cd(e,t,n,l){var a=l.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|n:n,e!==null){for(l=t.child=e.child,a=0;l!==null;)a=a|l.lanes|l.childLanes,l=l.sibling;l=a&~i}else l=0,t.child=null;return sd(e,t,i,n,l)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&ki(t,i!==null?i.cachePool:null),i!==null?ff(t,i):qo(),df(t);else return l=t.lanes=536870912,sd(e,t,i!==null?i.baseLanes|n:n,n,l)}else i!==null?(ki(t,i.cachePool),ff(t,i),Rn(),t.memoizedState=null):(e!==null&&ki(t,null),qo(),Rn());return He(e,t,a,n),t.child}function La(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function sd(e,t,n,l,a){var i=Oo();return i=i===null?null:{parent:Oe._currentValue,pool:i},t.memoizedState={baseLanes:n,cachePool:i},e!==null&&ki(t,null),qo(),df(t),e!==null&&ul(e,t,l,!0),t.childLanes=a,null}function tu(e,t){return t=nu({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function rd(e,t,n){return dl(t,e.child,null,n),e=tu(t,t.pendingProps),e.flags|=2,gt(t),t.memoizedState=null,e}function kp(e,t,n){var l=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ee){if(l.mode==="hidden")return e=tu(t,l),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},La(null,e);if(Go(t),(e=De)?(e=Um(e,wt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Mn!==null?{id:Xt,overflow:$t}:null,retryLane:536870912,hydrationErrors:null},n=$r(e),n.return=t,t.child=n,Le=t,De=null)):e=null,e===null)throw Cn(t);return t.lanes=536870912,null}return tu(t,l)}var i=e.memoizedState;if(i!==null){var u=i.dehydrated;if(Go(t),a)if(t.flags&256)t.flags&=-257,t=rd(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(r(558));else if(Re||ul(e,t,n,!1),a=(n&e.childLanes)!==0,Re||a){if(On.current===null){if(l=ze,l!==null&&(u=Is(l,n),u!==0&&u!==i.retryLane))throw i.retryLane=u,nl(e,u),st(l,e,u),cc;Su()}t=rd(e,t,n)}else e=i.treeContext,De=_t(u.nextSibling),Le=t,ee=!0,Dn=null,wt=!1,e!==null&&Ir(t,e),t=tu(t,l),t.flags|=134221824;return t}return e=sn(e.child,{mode:l.mode,children:l.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Ql(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(r(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function sc(e,t,n,l,a){return ol(t),n=Qo(e,t,n,l,void 0,a),l=Xo(),e!==null&&!Re?($o(e,t,a),pn(e,t,a)):(ee&&l&&Oi(t),t.flags|=1,He(e,t,n,a),t.child)}function fd(e,t,n,l,a,i){return ol(t),t.updateQueue=null,n=hf(t,l,n,a),mf(e),l=Xo(),e!==null&&!Re?($o(e,t,i),pn(e,t,i)):(ee&&l&&Oi(t),t.flags|=1,He(e,t,n,i),t.child)}function dd(e,t,n,l,a){if(ol(t),t.stateNode===null){var i=Bl,u=n.contextType;typeof u=="object"&&u!==null&&(i=Xe(u)),i=new n(l,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=uc,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=l,i.state=t.memoizedState,i.refs={},Ro(t),u=n.contextType,i.context=typeof u=="object"&&u!==null?Xe(u):Bl,i.state=t.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(ic(t,n,u,l),i.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&uc.enqueueReplaceState(i,i.state,null),Ra(t,l,i,a),Ba(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){i=t.stateNode;var c=t.memoizedProps,f=hl(n,c);i.props=f;var x=i.context,S=n.contextType;u=Bl,typeof S=="object"&&S!==null&&(u=Xe(S));var z=n.getDerivedStateFromProps;S=typeof z=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=t.pendingProps!==c,S||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||x!==u)&&Wf(t,i,l,u),wn=!1;var p=t.memoizedState;i.state=p,Ra(t,l,i,a),Ba(),x=t.memoizedState,c||p!==x||wn?(typeof z=="function"&&(ic(t,n,z,l),x=t.memoizedState),(f=wn||Ff(t,n,f,l,p,x,u))?(S||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=x),i.props=l,i.state=x,i.context=u,l=f):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{i=t.stateNode,Uo(e,t),u=t.memoizedProps,S=hl(n,u),i.props=S,z=t.pendingProps,p=i.context,x=n.contextType,f=Bl,typeof x=="object"&&x!==null&&(f=Xe(x)),c=n.getDerivedStateFromProps,(x=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==z||p!==f)&&Wf(t,i,l,f),wn=!1,p=t.memoizedState,i.state=p,Ra(t,l,i,a),Ba();var b=t.memoizedState;u!==z||p!==b||wn||e!==null&&e.dependencies!==null&&Ui(e.dependencies)?(typeof c=="function"&&(ic(t,n,c,l),b=t.memoizedState),(S=wn||Ff(t,n,S,l,p,b,f)||e!==null&&e.dependencies!==null&&Ui(e.dependencies))?(x||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(l,b,f),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(l,b,f)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=b),i.props=l,i.state=b,i.context=f,l=S):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),l=!1)}return i=l,Ql(e,t),l=(t.flags&128)!==0,i||l?(i=t.stateNode,n=l&&typeof n.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&l?(t.child=dl(t,e.child,null,a),t.child=dl(t,null,n,a)):He(e,t,n,a),t.memoizedState=i.state,e=t.child):e=pn(e,t,a),e}function md(e,t,n,l){return al(),t.flags|=256,He(e,t,n,l),t.child}var rc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function fc(e){return{baseLanes:e,cachePool:tf()}}function dc(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=vt),e}function hd(e,t,n){var l=t.pendingProps,a=!1,i=(t.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(Ze.current&2)!==0),u&&(a=!0,t.flags&=-129),u=(t.flags&32)!==0,t.flags&=-33,e===null){if(ee){if(a?Bn(t):Rn(),(e=De)?(e=Um(e,wt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Mn!==null?{id:Xt,overflow:$t}:null,retryLane:536870912,hydrationErrors:null},n=$r(e),n.return=t,t.child=n,Le=t,De=null)):e=null,e===null)throw Cn(t);return fs(e)?t.lanes=32:t.lanes=536870912,null}return i=l.children,l=l.fallback,a?(Rn(),a=t.mode,i=nu({mode:"hidden",children:i},a),l=ll(l,a,n,null),i.return=t,l.return=t,i.sibling=l,t.child=i,l=t.child,l.memoizedState=fc(n),l.childLanes=dc(e,u,n),t.memoizedState=rc,La(null,l)):(Bn(t),mc(t,i))}var c=e.memoizedState;if(c!==null){var f=c.dehydrated;if(f!==null)return qp(e,t,i,u,l,f,c,n)}return a?(Rn(),a=l.fallback,i=t.mode,c=e.child,f=c.sibling,l=sn(c,{mode:"hidden",children:l.children}),l.subtreeFlags=c.subtreeFlags&1206910976,f!==null?a=sn(f,a):(a=ll(a,i,n,null),a.flags|=2),a.return=t,l.return=t,l.sibling=a,t.child=l,La(null,l),l=t.child,a=e.child.memoizedState,a===null?a=fc(n):(i=a.cachePool,i!==null?(c=Oe._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=tf(),a={baseLanes:a.baseLanes|n,cachePool:i}),l.memoizedState=a,l.childLanes=dc(e,u,n),t.memoizedState=rc,La(e.child,l)):(Bn(t),n=e.child,e=n.sibling,n=sn(n,{mode:"visible",children:l.children}),n.return=t,n.sibling=null,e!==null&&(u=t.deletions,u===null?(t.deletions=[e],t.flags|=16):u.push(e)),t.child=n,t.memoizedState=null,n)}function mc(e,t){return t=nu({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function nu(e,t){return e=it(22,e,null,t),e.lanes=0,e}function lu(e,t,n){return dl(t,e.child,null,n),e=mc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function qp(e,t,n,l,a,i,u,c){if(n)return t.flags&256?(Bn(t),t.flags&=-257,lu(e,t,c)):t.memoizedState!==null?(Rn(),t.child=e.child,t.flags|=128,null):(Rn(),i=a.fallback,u=t.mode,a=nu({mode:"visible",children:a.children},u),i=ll(i,u,c,null),i.flags|=2,a.return=t,i.return=t,a.sibling=i,t.child=a,dl(t,e.child,null,c),a=t.child,a.memoizedState=fc(c),a.childLanes=dc(e,l,c),t.memoizedState=rc,La(null,a));if(Bn(t),fs(i)){if(l=i.nextSibling&&i.nextSibling.dataset,l)var f=l.dgst;return l=f,l!==""&&(a=Error(r(419)),a.stack="",a.digest=l,ja({value:a,source:null,stack:null})),lu(e,t,c)}if(Re||ul(e,t,c,!1),l=(c&e.childLanes)!==0,Re||l){if(On.current!==null)return lu(e,t,c);if(l=ze,l!==null&&(a=Is(l,c),a!==0&&a!==u.retryLane))throw u.retryLane=a,nl(e,a),st(l,e,a),cc;return rs(i)||Su(),lu(e,t,c)}return rs(i)?(t.flags|=192,t.child=e.child,null):(e=u.treeContext,De=_t(i.nextSibling),Le=t,ee=!0,Dn=null,wt=!1,e!==null&&Ir(t,e),t=mc(t,a.children),t.flags|=134221824,t)}function pd(e,t,n){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),Ri(e.return,t,n)}function gd(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Qi(n)===null&&(t=e),e=e.sibling}return t}function au(e,t,n,l,a,i){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:n,tailMode:a,treeForkCount:i}:(u.isBackwards=t,u.rendering=null,u.renderingStartTime=0,u.last=l,u.tail=n,u.tailMode=a,u.treeForkCount=i)}function hc(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function pc(e,t,n){var l=t.pendingProps,a=l.revealOrder,i=l.tail;l=l.children;var u=Ze.current;if(t.flags&128)return Ua(t,u),null;var c=(u&2)!==0;if(c?(u=u&1|2,t.flags|=128):u&=1,Ua(t,u),a==="backwards"&&e!==null?(hc(e),He(e,t,l,n),hc(e)):He(e,t,l,n),l=ee?Ca:0,!c&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&pd(e,n,t);else if(e.tag===19)pd(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":n=gd(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null,hc(t)),au(t,!0,a,null,i,l);break;case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&Qi(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}au(t,!0,n,null,i,l);break;case"together":au(t,!1,null,null,void 0,l);break;case"independent":t.memoizedState=null;break;default:n=gd(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),au(t,!1,a,n,i,l)}return t.child}function yd(e,t,n){var l=t.pendingProps;return jn(t,t.type,l.value),He(e,t,l.children,n),t.child}function pn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),qn|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(ul(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(r(153));if(t.child!==null){for(e=t.child,n=sn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=sn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function gc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Ui(e)))}function Lp(e,t,n){switch(t.tag){case 3:si(t,t.stateNode.containerInfo),jn(t,Oe,e.memoizedState.cache),al();break;case 27:case 5:Yu(t);break;case 4:si(t,t.stateNode.containerInfo);break;case 10:jn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Go(t),null;break;case 13:var l=t.memoizedState;if(l!==null){if(l.dehydrated!==null)return Bn(t),t.flags|=128,null;l=ul(e,t,n,!1);var a=t.child.childLanes;return l||(n&a)!==0?hd(e,t,n):(Bn(t),e=pn(e,t,n),e!==null?e.sibling:null)}Bn(t);break;case 19:if(t.flags&128)return pc(e,t,n);if(a=(e.flags&128)!==0,l=(n&t.childLanes)!==0,l||(ul(e,t,n,!1),l=(n&t.childLanes)!==0),a){if(l)return pc(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Ua(t,Ze.current),l)break;return null;case 22:return t.lanes=0,cd(e,t,n,t.pendingProps);case 24:jn(t,Oe,e.memoizedState.cache)}return pn(e,t,n)}function xd(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Re=!0;else{if(!gc(e,n)&&(t.flags&128)===0)return Re=!1,Lp(e,t,n);Re=(e.flags&131072)!==0}else Re=!1,ee&&(t.flags&1048576)!==0&&Kr(t,Ca,t.index);switch(t.lanes=0,t.tag){case 16:e:{var l=t.pendingProps;if(e=rl(t.elementType),t.type=e,typeof e=="function")To(e)?(l=hl(e,l),t.tag=1,t=dd(null,t,e,l,n)):(t.tag=0,t=sc(null,t,e,l,n));else{if(e!=null){var a=e.$$typeof;if(a===_){t.tag=11,t=id(null,t,e,l,n);break e}else if(a===Te){t.tag=14,t=ud(null,t,e,l,n);break e}else if(a===ke){t.tag=10,t.type=e,t=yd(null,t,n);break e}}throw t=de(e)||e,Error(r(306,t,""))}}return t;case 0:return sc(e,t,t.type,t.pendingProps,n);case 1:return l=t.type,a=hl(l,t.pendingProps),dd(e,t,l,a,n);case 3:e:{if(si(t,t.stateNode.containerInfo),e===null)throw Error(r(387));l=t.pendingProps;var i=t.memoizedState;a=i.element,Uo(e,t),Ra(t,l,null,n);var u=t.memoizedState;if(l=u.cache,jn(t,Oe,l),l!==i.cache&&wo(t,[Oe],n,!0),Ba(),l=u.element,i.isDehydrated)if(i={element:l,isDehydrated:!1,cache:u.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=md(e,t,l,n);break e}else if(l!==a){a=Ct(Error(r(424)),t),ja(a),t=md(e,t,l,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(De=_t(e.firstChild),Le=t,ee=!0,Dn=null,wt=!0,n=cf(t,null,l,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(al(),l===a){t=pn(e,t,n);break e}He(e,t,l,n)}t=t.child}return t;case 26:return Ql(e,t),e===null?(n=Vm(t.type,null,t.pendingProps,null))?t.memoizedState=n:ee||(t.stateNode=Nm(t.type,t.pendingProps,bn.current,t)):t.memoizedState=Vm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Yu(t),e===null&&ee&&(l=t.stateNode=qm(t.type,t.pendingProps,bn.current),Le=t,wt=!0,a=De,Vn(t.type)?(ds=a,De=_t(l.firstChild)):De=a),He(e,t,t.pendingProps.children,n),Ql(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ee&&((a=l=De)&&(l=Bg(l,t.type,t.pendingProps,wt),l!==null?(t.stateNode=l,Le=t,De=_t(l.firstChild),wt=!1,a=!0):a=!1),a||Cn(t)),Yu(t),a=t.type,i=t.pendingProps,u=e!==null?e.memoizedProps:null,l=i.children,ls(a,i)?l=null:u!==null&&ls(a,u)&&(t.flags|=32),t.memoizedState!==null&&(a=Qo(e,t,Ep,null,null,n),ca._currentValue=a),Ql(e,t),He(e,t,l,n),t.child;case 6:return e===null&&ee&&((e=n=De)&&(n=Rg(n,t.pendingProps,wt),n!==null?(t.stateNode=n,Le=t,De=null,e=!0):e=!1),e||Cn(t)),null;case 13:return hd(e,t,n);case 4:return si(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=dl(t,null,l,n):He(e,t,l,n),t.child;case 11:return id(e,t,t.type,t.pendingProps,n);case 7:return l=t.pendingProps,Ql(e,t),He(e,t,l,n),t.child;case 8:return He(e,t,t.pendingProps.children,n),t.child;case 12:return He(e,t,t.pendingProps.children,n),t.child;case 10:return yd(e,t,n);case 9:return a=t.type._context,l=t.pendingProps.children,ol(t),a=Xe(a),l=l(a),t.flags|=1,He(e,t,l,n),t.child;case 14:return ud(e,t,t.type,t.pendingProps,n);case 15:return od(e,t,t.type,t.pendingProps,n);case 19:return pc(e,t,n);case 31:return kp(e,t,n);case 22:return cd(e,t,n,t.pendingProps);case 24:return ol(t),l=Xe(Oe),e===null?(a=Oo(),a===null&&(a=ze,i=Ao(),a.pooledCache=i,i.refCount++,i!==null&&(a.pooledCacheLanes|=n),a=i),t.memoizedState={parent:l,cache:a},Ro(t),jn(t,Oe,a)):((e.lanes&n)!==0&&(Uo(e,t),Ra(t,null,null,n),Ba()),a=e.memoizedState,i=t.memoizedState,a.parent!==l?(a={parent:l,cache:l},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),jn(t,Oe,l)):(l=i.cache,jn(t,Oe,l),l!==a.cache&&wo(t,[Oe],n,!0))),He(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=t.pendingProps,l.name!=null&&l.name!=="auto"?t.flags|=e===null?18882560:18874368:ee&&Oi(t),e!==null&&e.memoizedProps.name!==l.name?t.flags|=4194816:Ql(e,t),He(e,t,l.children,n),t.child;case 29:throw t.pendingProps}throw Error(r(156,t.tag))}function gn(e){e.flags|=4}function yc(e,t,n,l,a){var i;if((i=(e.mode&32)!==0)&&(i=n===null?Zm(t,l):Zm(t,l)&&(l.src!==n.src||l.srcSet!==n.srcSet)),i){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(Pd())e.flags|=8192;else throw fl=Li,Bo}else e.flags&=-16777217}function vd(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Km(t))if(Pd())e.flags|=8192;else throw fl=Li,Bo}function iu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?$s():536870912,e.lanes|=t,Il|=t)}function Ga(e,t){if(!ee)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,l=null;n!==null;)n.alternate!==null&&(l=n),n=n.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ce(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,l=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,l|=a.subtreeFlags&1206910976,l|=a.flags&1206910976,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,l|=a.subtreeFlags,l|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=l,e.childLanes=n,t}function Gp(e,t,n){var l=t.pendingProps;switch(Do(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ce(t),null;case 1:return Ce(t),null;case 3:return n=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),dn(Oe),Sl(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Hl(t)?gn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,jo())),Ce(t),null;case 26:var a=t.type,i=t.memoizedState;return e===null?(gn(t),i!==null?(Ce(t),vd(t,i)):(Ce(t),yc(t,a,null,l,n))):i?i!==e.memoizedState?(gn(t),Ce(t),vd(t,i)):(Ce(t),t.flags&=-16777217):(e=e.memoizedProps,e!==l&&gn(t),Ce(t),yc(t,a,e,l,n)),null;case 27:if(ri(t),n=bn.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&gn(t);else{if(!l){if(t.stateNode===null)throw Error(r(166));return Ce(t),t.subtreeFlags&=-33554433,null}e=Vt.current,Hl(t)?Jr(t):(e=qm(a,l,n),t.stateNode=e,gn(t))}return Ce(t),t.subtreeFlags&=-33554433,null;case 5:if(ri(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&gn(t);else{if(!l){if(t.stateNode===null)throw Error(r(166));return Ce(t),t.subtreeFlags&=-33554433,null}if(i=Vt.current,Hl(t))Jr(t);else{var u=Wa(bn.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof l.is=="string"?u.createElement("select",{is:l.is}):u.createElement("select"),l.multiple?i.multiple=!0:l.size&&(i.size=l.size);break;default:i=typeof l.is=="string"?u.createElement(a,{is:l.is}):u.createElement(a)}}i[Qe]=t,i[at]=l;e:for(u=t.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}t.stateNode=i;e:switch(Ie(i,a,l),a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&gn(t)}}return Ce(t),t.subtreeFlags&=-33554433,yc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&gn(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(r(166));if(e=bn.current,Hl(t)){if(e=t.stateNode,n=t.memoizedProps,l=null,a=Le,a!==null)switch(a.tag){case 27:case 5:l=a.memoizedProps}e[Qe]=t,e=!!(e.nodeValue===n||l!==null&&l.suppressHydrationWarning===!0||xm(e.nodeValue,n)),e||Cn(t,!0)}else e=Wa(e).createTextNode(l),e[Qe]=t,t.stateNode=e}return Ce(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(l=Hl(t),n!==null){if(e===null){if(!l)throw Error(r(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[Qe]=t}else al(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ce(t),e=!1}else n=jo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(gt(t),t):(gt(t),null);if((t.flags&128)!==0)throw Error(r(558))}return Ce(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Hl(t),l!==null&&l.dehydrated!==null){if(e===null){if(!a)throw Error(r(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(r(317));a[Qe]=t}else al(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ce(t),a=!1}else a=jo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(gt(t),t):(gt(t),null)}return gt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=l!==null,e=e!==null&&e.memoizedState!==null,n&&(l=t.child,a=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(a=l.alternate.memoizedState.cachePool.pool),i=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(i=l.memoizedState.cachePool.pool),i!==a&&(l.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),iu(t,t.updateQueue),Ce(t),null);case 4:return Sl(),e===null&&Wc(t.stateNode.containerInfo),t.flags|=67108864,Ce(t),null;case 10:return dn(t.type),Ce(t),null;case 19:if(Yo(t),l=t.memoizedState,l===null)return Ce(t),null;if(a=(t.flags&128)!==0,i=l.rendering,i===null)if(a)Ga(l,!1);else{if(Ae!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Qi(e),i!==null){for(t.flags|=128,Ga(l,!1),e=i.updateQueue,t.updateQueue=e,iu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Xr(n,e),n=n.sibling;return Ua(t,Ze.current&1|2),ee&&rn(t,l.treeForkCount),t.child}e=e.sibling}l.tail!==null&&ft()>yu&&(t.flags|=128,a=!0,Ga(l,!1),t.lanes=4194304)}else{if(!a)if(e=Qi(i),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,iu(t,e),Ga(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!i.alternate&&!ee)return Ce(t),null}else 2*ft()-l.renderingStartTime>yu&&n!==536870912&&(t.flags|=128,a=!0,Ga(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(e=l.last,e!==null?e.sibling=i:t.child=i,l.last=i)}if(l.tail!==null){e=l.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=ft(),e.sibling=null,i=Ze.current,i=a?i&1|2:i&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!n||ee?Ua(t,i):(n=i,Me($e,t),Me(Ze,n),Fe===null&&(Fe=t)),ee&&rn(t,l.treeForkCount),e}return Ce(t),null;case 22:case 23:return gt(t),Lo(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(n&536870912)!==0&&(t.flags&128)===0&&(Ce(t),t.subtreeFlags&6&&(t.flags|=8192)):Ce(t),n=t.updateQueue,n!==null&&iu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==n&&(t.flags|=2048),e!==null&&Ve(sl),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),dn(Oe),Ce(t),null;case 25:return null;case 30:return t.flags|=33554432,Ce(t),null}throw Error(r(156,t.tag))}function Yp(e,t){switch(Do(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return dn(Oe),Sl(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ri(t),null;case 31:if(t.memoizedState!==null){if(gt(t),t.alternate===null)throw Error(r(340));al()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(gt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(r(340));al()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Yo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Sl(),null;case 10:return dn(t.type),null;case 22:case 23:return gt(t),Lo(),e!==null&&Ve(sl),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return dn(Oe),null;case 25:return null;default:return null}}function bd(e,t){switch(Do(t),t.tag){case 3:dn(Oe),Sl();break;case 26:case 27:case 5:ri(t);break;case 4:Sl();break;case 31:t.memoizedState!==null&&gt(t);break;case 13:gt(t);break;case 19:Yo(t);break;case 10:dn(t.type);break;case 22:case 23:gt(t),Lo(),e!==null&&Ve(sl);break;case 24:dn(Oe)}}function Ya(e,t){try{var n=t.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var a=l.next;n=a;do{if((n.tag&e)===e){l=void 0;var i=n.create,u=n.inst;l=i(),u.destroy=l}n=n.next}while(n!==a)}}catch(c){ve(t,t.return,c)}}function Un(e,t,n){try{var l=t.updateQueue,a=l!==null?l.lastEffect:null;if(a!==null){var i=a.next;l=i;do{if((l.tag&e)===e){var u=l.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,a=t;var f=n,x=c;try{x()}catch(S){ve(a,f,S)}}}l=l.next}while(l!==i)}}catch(S){ve(t,t.return,S)}}function Sd(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{rf(t,n)}catch(l){ve(e,e.return,l)}}}function Nd(e,t,n){n.props=hl(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(l){ve(e,t,l)}}function Zt(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var a=e.stateNode,i=on(e.memoizedProps,a);(a.ref===null||a.ref.name!==i)&&(a.ref=Em(i)),l=a.ref;break;case 7:if(e.stateNode===null){var u=new St(e);g(e.child,!1,_g,u,void 0,void 0),e.stateNode=u}l=e.stateNode;break;default:l=e.stateNode}typeof n=="function"?e.refCleanup=n(l):n.current=l}}catch(c){ve(e,t,c)}}function Ke(e,t){var n=e.ref,l=e.refCleanup;if(n!==null)if(typeof l=="function")try{l()}catch(a){ve(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){ve(e,t,a)}else n.current=null}function uu(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)Rm(e.stateNode,t[n])}function Td(e){for(var t=e.return;t!==null&&(vc(t)&&Rm(e.stateNode,t.stateNode),!xc(t));)t=t.return}function Va(e){for(var t=e.return;t!==null&&(vc(t)&&Og(e.stateNode,t.stateNode),!xc(t));)t=t.return}function xc(e){return e.tag===5||e.tag===3||e.tag===27}function vc(e){return e&&e.tag===7&&e.stateNode!==null}function bc(e){var t=e.type,n=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&l.focus();break e;case"img":n.src?l.src=n.src:n.srcSet&&(l.srcset=n.srcSet)}}catch(a){ve(e,e.return,a)}}function Sc(e,t,n){try{var l=e.stateNode;hg(l,e.type,n,t),l[at]=t}catch(a){ve(e,e.return,a)}}function zd(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Vn(e.type)||e.tag===4}function Nc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||zd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Vn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Tc(e,t,n,l){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(a),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Qt)),uu(e,l),me=!0;else if(a!==4&&(a===27&&(uu(e,l),l=null,Vn(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Tc(e,t,n,l),e=e.sibling;e!==null;)Tc(e,t,n,l),e=e.sibling}function ou(e,t,n,l){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?n.insertBefore(a,t):n.appendChild(a),uu(e,l),me=!0;else if(a!==4&&(a===27&&(uu(e,l),l=null,Vn(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(ou(e,t,n,l),e=e.sibling;e!==null;)ou(e,t,n,l),e=e.sibling}function Md(e){var t=e.stateNode,n=e.memoizedProps;try{for(var l=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);Ie(t,l,n),t[Qe]=e,t[at]=n}catch(i){ve(e,e.return,i)}}var cu=!1,yt=null;function Dd(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(cu=!0)}var Kt=null;function Cd(){var e=Kt;return Kt=null,e}var ut=0;function Xl(e,t,n,l,a){return ut=0,jd(e.child,t,n,l,a)}function jd(e,t,n,l,a){for(var i=!1;e!==null;){if(e.tag===5){var u=e.stateNode;if(l!==null){var c=us(u);l.push(c),c.view&&(i=!0)}else i||us(u).view&&(i=!0);cu=!0,Cm(u,ut===0?t:t+"_"+ut,n),ut++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||jd(e.child,t,n,l,a)&&(i=!0));e=e.sibling}return i}function It(e,t){for(;e!==null;)e.tag===5?jm(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||It(e.child,t)),e=e.sibling}function su(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(su(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(r(544));var n=t.name;t=cn(t.default,t.share),t!=="none"&&(Xl(e,n,t,null,!1)||It(e.child,!1))}e=e.sibling}}function zc(e,t){if(e.tag===30){var n=e.stateNode,l=e.memoizedProps,a=on(l,n),i=cn(l.default,n.paired?l.share:l.enter);i!=="none"?Xl(e,a,i,null,!1)?(su(e),n.paired||t||Pl(e,l.onEnter)):It(e.child,!1):su(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)zc(e,t),e=e.sibling;else su(e)}function Mc(e){if(yt!==null&&yt.size!==0){var t=yt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,l=n.name;if(l!=null&&l!=="auto"){var a=t.get(l);if(a!==void 0){var i=cn(n.default,n.share);if(i!=="none"&&(Xl(e,l,i,null,!1)?(i=e.stateNode,a.paired=i,i.paired=a,Pl(e,n.onShare)):It(e.child,!1)),t.delete(l),t.size===0)break}}}Mc(e)}e=e.sibling}}}function Dc(e){if(e.tag===30){var t=e.memoizedProps,n=on(t,e.stateNode),l=yt!==null?yt.get(n):void 0,a=cn(t.default,l!==void 0?t.share:t.exit);a!=="none"&&(Xl(e,n,a,null,!1)?l!==void 0?(a=e.stateNode,l.paired=a,a.paired=l,yt.delete(n),Pl(e,t.onShare)):Pl(e,t.onExit):It(e.child,!1)),yt!==null&&Mc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Dc(e),e=e.sibling;else yt!==null&&Mc(e)}function Ed(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=on(t,e.stateNode);t=cn(t.default,t.update),e.flags&=-5,t!=="none"&&Xl(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Ed(e);e=e.sibling}}function Cc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,It(e.child,!1))}Cc(e)}e=e.sibling}}function ru(e){if(e.tag===30)e.stateNode.paired=null,It(e.child,!1),Cc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ru(e),e=e.sibling;else Cc(e)}function wd(e){for(e=e.child;e!==null;)e.tag===30?It(e.child,!1):(e.subtreeFlags&33554432)!==0&&wd(e),e=e.sibling}function jc(e,t,n,l,a,i,u){for(var c=!1;t!==null;){if(t.tag===5){var f=t.stateNode;if(i!==null&&ut<i.length){var x=i[ut],S=us(f);(x.view||S.view)&&(c=!0);var z;if(z=(e.flags&4)===0)if(S.clip)z=!0;else{z=x.rect;var p=S.rect;z=z.y!==p.y||z.x!==p.x||z.height!==p.height||z.width!==p.width}z&&(e.flags|=4),S.abs?S=!x.abs:(x=x.rect,S=S.rect,S=x.height!==S.height||x.width!==S.width),S&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Cm(f,ut===0?n:n+"_"+ut,a),c&&(e.flags&4)!==0||(Kt===null&&(Kt=[]),Kt.push(f,ut===0?l:l+"_"+ut,t.memoizedProps)),ut++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u?e.flags|=t.flags&32:jc(e,t.child,n,l,a,i,u)&&(c=!0));t=t.sibling}return c}function Ad(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,l=e.stateNode,a=on(n,l),i=cn(n.default,n.update),u;u=e.memoizedState,e.memoizedState=null,l=e;var c=e.child;ut=0,a=jc(l,c,a,a,i,u,!1),(e.flags&4)!==0&&a&&Pl(e,n.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Ad(e);e=e.sibling}}var Ge=!1,ye=!1,Jt=!1,Ec=!1,_d=typeof WeakSet=="function"?WeakSet:Set,Ye=null,Ft=!1,Qa=!1,fu=!1,wc=!1;function Vp(e,t,n){if(e=e.containerInfo,ts=sa,e=Rr(e),go(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var a=l.getSelection&&l.getSelection();if(a&&a.rangeCount!==0){l=a.anchorNode;var i=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{l.nodeType,u.nodeType}catch{l=null;break e}var c=0,f=-1,x=-1,S=0,z=0,p=e,b=null;t:for(;;){for(var A;p!==l||i!==0&&p.nodeType!==3||(f=c+i),p!==u||a!==0&&p.nodeType!==3||(x=c+a),p.nodeType===3&&(c+=p.nodeValue.length),(A=p.firstChild)!==null;)b=p,p=A;for(;;){if(p===e)break t;if(b===l&&++S===i&&(f=c),b===u&&++z===a&&(x=c),(A=p.nextSibling)!==null)break;p=b,b=p.parentNode}p=A}l=f===-1||x===-1?null:{start:f,end:x}}else l=null}l=l||{start:0,end:0}}else l=null;for(ns={focusedElem:e,selectionRange:l},sa=!1,n=(n&335544064)===n,Ye=t,t=n?9270:1024;Ye!==null;){if(e=Ye,n&&(l=e.deletions,l!==null))for(i=0;i<l.length;i++)n&&Dc(l[i]);if(e.alternate===null&&(e.flags&2)!==0)n&&Dd(e),du(n);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&n&&Dc(l),du(n);continue}else if(l!==null&&l.memoizedState!==null){n&&Dd(e),du(n);continue}}l=e.child,(e.subtreeFlags&t)!==0&&l!==null?(l.return=e,Ye=l):(n&&Ed(e),du(n))}}yt=null}function du(e){for(;Ye!==null;){var t=Ye,n=e,l=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((a&1024)!==0&&l!==null){n=void 0,a=l.memoizedProps,l=l.memoizedState;var i=t.stateNode;try{var u=hl(t.type,a);n=i.getSnapshotBeforeUpdate(u,l),i.__reactInternalSnapshotBeforeUpdate=n}catch(c){ve(t,t.return,c)}}break;case 3:if((a&1024)!==0){if(l=t.stateNode.containerInfo,n=l.nodeType,n===9)ss(l);else if(n===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":ss(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&l!==null&&(n=on(l.memoizedProps,l.stateNode),a=t.memoizedProps,a=cn(a.default,a.update),a!=="none"&&Xl(l,n,a,l.memoizedState=[],!0));break;default:if((a&1024)!==0)throw Error(r(163))}if(l=t.sibling,l!==null){l.return=t.return,Ye=l;break}Ye=t.return}}function Od(e,t,n){var l=n.flags;switch(n.tag){case 0:case 11:case 15:Wt(e,n),l&4&&Ya(5,n);break;case 1:if(Wt(e,n),l&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(u){ve(n,n.return,u)}else{var a=hl(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(u){ve(n,n.return,u)}}l&64&&Sd(n),l&512&&Zt(n,n.return);break;case 3:if(Wt(e,n),l&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{rf(e,t)}catch(u){ve(n,n.return,u)}}break;case 27:t===null&&l&4&&Md(n);case 26:case 5:Wt(e,n),t===null&&l&4&&bc(n),l&512&&Zt(n,n.return);break;case 12:Wt(e,n);break;case 31:Wt(e,n),l&4&&Hd(e,n);break;case 13:Wt(e,n),l&4&&kd(e,n),l&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=tg.bind(null,n),Ug(e,n))));break;case 22:if(l=n.memoizedState!==null||Ge,!l){var i=t!==null&&t.memoizedState!==null||ye;t=Ge,a=ye,Ge=l,(ye=i)&&!a?(l=2,(n.subtreeFlags&8772)!==0&&(l|=1),kt(e,n,l)):Wt(e,n),Ge=t,ye=a}break;case 30:Wt(e,n),l&512&&Zt(n,n.return);break;case 7:l&512&&Zt(n,n.return);default:Wt(e,n)}}function Ac(e,t){for(e=e.child;e!==null;)Bd(e,t),e=e.sibling}function Bd(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var l=n.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var a=e.stateNode,i=e.memoizedProps.style,u=i!=null&&i.hasOwnProperty("display")?i.display:null;a.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(f){ve(e,e.return,f)}_c(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,me=!0}catch(f){ve(e,e.return,f)}break;case 18:try{var c=e.stateNode;t?Dm(c,!0):Dm(e.stateNode,!1)}catch(f){ve(e,e.return,f)}break;case 22:case 23:e.memoizedState===null&&Ac(e,t);break;default:Ac(e,t)}}function _c(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,l=t;switch(n.tag){case 4:Bd(n,l);break e;case 22:n.memoizedState===null&&_c(n,l);break e;default:_c(n,l)}}e=e.sibling}}function Rd(e){var t=e.alternate;t!==null&&(e.alternate=null,Rd(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&yi(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var je=null,ot=!1;function Ut(e,t,n){for(n=n.child;n!==null;)Ud(e,t,n),n=n.sibling}function Ud(e,t,n){if(dt&&typeof dt.onCommitFiberUnmount=="function")try{dt.onCommitFiberUnmount(ma,n)}catch{}switch(n.tag){case 26:ye||Ke(n,t),Ut(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!ye&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:ye||Ke(n,t),Va(n);var l=je,a=ot;Vn(n.type)&&(je=n.stateNode,ot=!1),Ut(e,t,n),Lm(n.stateNode,n.type,n.memoizedProps),je=l,ot=a;break;case 5:ye||Ke(n,t),Va(n);case 6:if(n.tag===6&&Va(n),l=je,a=ot,je=null,Ut(e,t,n),je=l,ot=a,je!==null)if(ot)try{(je.nodeType===9?je.body:je.nodeName==="HTML"?je.ownerDocument.body:je).removeChild(n.stateNode),me=!0}catch(i){ve(n,t,i)}else try{je.removeChild(n.stateNode),me=!0}catch(i){ve(n,t,i)}break;case 18:je!==null&&(ot?(e=je,Mm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),ra(e)):Mm(je,n.stateNode));break;case 4:l=je,a=ot,je=n.stateNode.containerInfo,ot=!0,Ut(e,t,n),je=l,ot=a;break;case 0:case 11:case 14:case 15:Un(2,n,t),ye||Un(4,n,t),Ut(e,t,n);break;case 1:ye||(Ke(n,t),l=n.stateNode,typeof l.componentWillUnmount=="function"&&Nd(n,t,l)),Ut(e,t,n);break;case 21:Ut(e,t,n);break;case 22:ye=(l=ye)||n.memoizedState!==null,Ut(e,t,n),ye=l;break;case 30:Ke(n,t),Ut(e,t,n);break;case 7:ye||Ke(n,t),Ut(e,t,n);break;default:Ut(e,t,n)}}function Hd(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ra(e)}catch(n){ve(t,t.return,n)}}}function kd(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ra(e)}catch(n){ve(t,t.return,n)}}function Qp(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new _d),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new _d),t;default:throw Error(r(435,e.tag))}}function mu(e,t){var n=Qp(e);t.forEach(function(l){if(!n.has(l)){n.add(l);var a=ng.bind(null,e,l);l.then(a,a)}})}function nt(e,t,n){var l=t.deletions;if(l!==null)for(var a=0;a<l.length;a++){var i=l[a],u=e,c=t,f=c;e:for(;f!==null;){switch(f.tag){case 27:if(Vn(f.type)){je=f.stateNode,ot=!1;break e}break;case 5:je=f.stateNode,ot=!1;break e;case 3:case 4:je=f.stateNode.containerInfo,ot=!0;break e}f=f.return}if(je===null)throw Error(r(160));Ud(u,c,i),je=null,ot=!1,u=i.alternate,u!==null&&(u.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)qd(t,e,n),t=t.sibling}var Ht=null;function qd(e,t,n){var l=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var i=0;i<l.length;i++){var u=l[i];u.ref.impl=u.nextImpl}nt(t,e,n),lt(e),a&4&&(Un(3,e,e.return),Ya(3,e),Un(5,e,e.return));break;case 1:nt(t,e,n),lt(e),a&512&&(ye||l===null||Ke(l,l.return)),a&64&&Ge&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(i=Ht,nt(t,e,n),lt(e),a&512&&(ye||l===null||Ke(l,l.return)),a&4)if(a=l!==null?l.memoizedState:null,n=e.memoizedState,l===null)if(n===null)if(e.stateNode===null)if(Ge)e.stateNode=Nm(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=i.ownerDocument||i;t:switch(t){case"title":l=a.getElementsByTagName("title")[0],(!l||l[ga]||l[Qe]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=a.createElement(t),a.head.insertBefore(l,a.querySelector("head > title"))),Ie(l,t,n),l[Qe]=e,qe(l),t=l;break e;case"link":if(i=$m("link","href",a).get(t+(n.href||""))){for(u=0;u<i.length;u++)if(l=i[u],l.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&l.getAttribute("rel")===(n.rel==null?null:n.rel)&&l.getAttribute("title")===(n.title==null?null:n.title)&&l.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){i.splice(u,1);break t}}l=a.createElement(t),Ie(l,t,n),a.head.appendChild(l);break;case"meta":if(i=$m("meta","content",a).get(t+(n.content||""))){for(u=0;u<i.length;u++)if(l=i[u],l.getAttribute("content")===(n.content==null?null:""+n.content)&&l.getAttribute("name")===(n.name==null?null:n.name)&&l.getAttribute("property")===(n.property==null?null:n.property)&&l.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&l.getAttribute("charset")===(n.charSet==null?null:n.charSet)){i.splice(u,1);break t}}l=a.createElement(t),Ie(l,t,n),a.head.appendChild(l);break;default:throw Error(r(468,t))}l[Qe]=e,qe(l),t=l}e.stateNode=t}else Ge||gs(i,e.type,e.stateNode);else e.stateNode=Xm(i,n,e.memoizedProps);else a!==n?(a===null?(t=l.stateNode,t===null||ye||t.parentNode.removeChild(t)):a.count--,n===null?Ge||gs(i,e.type,e.stateNode):Xm(i,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Sc(e,e.memoizedProps,l.memoizedProps);break;case 27:nt(t,e,n),lt(e),a&512&&(ye||l===null||Ke(l,l.return)),l!==null&&a&4&&Sc(e,e.memoizedProps,l.memoizedProps);break;case 5:if(i=Jt,Jt=!1,nt(t,e,n),Jt=i,lt(e),a&512&&(ye||l===null||Ke(l,l.return)),e.flags&32){t=e.stateNode;try{Cl(t,""),me=!0}catch(S){ve(e,e.return,S)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Sc(e,t,l!==null?l.memoizedProps:t)),a&1024&&(Ec=!0);break;case 6:if(nt(t,e,n),lt(e),a&4){if(e.stateNode===null)throw Error(r(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,me=!0}catch(S){ve(e,e.return,S)}}break;case 3:if(me=!1,ju=null,i=Ht,Ht=Pa(t.containerInfo),nt(t,e,n),Ht=i,lt(e),a&4&&l!==null&&l.memoizedState.isDehydrated)try{ra(t.containerInfo)}catch(S){ve(e,e.return,S)}Ec&&(Ec=!1,Ld(e)),me=!1;break;case 4:a=Jt,Jt=Ge,l=ir(),i=Ht,Ht=Pa(e.stateNode.containerInfo),nt(t,e,n),lt(e),Ht=i,me&&Qa&&(fu=!0),me=l,Jt=a;break;case 12:nt(t,e,n),lt(e);break;case 31:nt(t,e,n),lt(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,mu(e,t)));break;case 13:nt(t,e,n),lt(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(gu=ft()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,mu(e,t)));break;case 22:i=e.memoizedState!==null,u=l!==null&&l.memoizedState!==null;var c=Ge,f=ye,x=Jt;Ge=c||i,Jt=x||i,ye=f||u,nt(t,e,n),ye=f,Jt=x,Ge=c,lt(e),a&8192&&(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,!i||l===null||u||Ge||ye||(t=u||ye,n=Ge,l=ye,Ge=i||Ge,ye=t,Hn(e,2),Ge=n,ye=l),!i&&Jt||Ac(e,i)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,mu(e,n))));break;case 19:nt(t,e,n),lt(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,mu(e,t)));break;case 30:a&512&&(ye||l===null||Ke(l,l.return)),a=ir(),i=Qa,u=(n&335544064)===n,c=e.memoizedProps,Qa=u&&cn(c.default,c.update)!=="none",nt(t,e,n),lt(e),u&&l!==null&&me&&(e.flags|=4),Qa=i,me=a;break;case 21:break;case 7:a&512&&(ye||l===null||Ke(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:nt(t,e,n),lt(e)}}function lt(e){var t=e.flags;if(t&2){try{for(var n,l=e.return;l!==null;){if(zd(l)){n=l;break}l=l.return}l=null;for(var a=e.return;a!==null;){if(vc(a)){var i=a.stateNode;l===null?l=[i]:l.push(i)}if(xc(a))break;a=a.return}var u=l;if(n==null)throw Error(r(160));switch(n.tag){case 27:var c=n.stateNode,f=Nc(e);ou(e,f,c,u);break;case 5:var x=n.stateNode;n.flags&32&&(Cl(x,""),n.flags&=-33);var S=Nc(e);ou(e,S,x,u);break;case 3:case 4:var z=n.stateNode.containerInfo,p=Nc(e);Tc(e,p,z,u);break;default:throw Error(r(161))}}catch(b){ve(e,e.return,b)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Ld(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Ld(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,sa=!0,t.reset(),sa=!1),e=e.sibling}}function $l(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Gd(t,e),t=t.sibling;else Ad(t)}function Gd(e,t){var n=e.alternate;if(n===null)zc(e,!1);else switch(e.tag){case 3:if(wc=Ft=!1,Cd(),$l(t,e),!Ft&&!fu){if(e=Kt,e!==null)for(var l=0;l<e.length;l+=3){n=e[l];var a=e[l+1];jm(n,e[l+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),wc=!0}Kt=null;break;case 5:$l(t,e);break;case 4:l=Ft,Ft=!1,$l(t,e),Ft&&(fu=!0),Ft=l;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?zc(e,!1):$l(t,e));break;case 30:l=Ft,a=Cd(),Ft=!1,$l(t,e),Ft&&(e.flags|=4);var i=e.memoizedProps,u=e.stateNode;t=on(i,u),u=on(n.memoizedProps,u);var c=cn(i.default,i.update);c==="none"?t=!1:(i=n.memoizedState,n.memoizedState=null,n=e.child,ut=0,t=jc(e,n,t,u,c,i,!0),ut!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Pl(e,e.memoizedProps.onUpdate),Kt=a):a!==null&&(a.push.apply(a,Kt),Kt=a),Ft=(e.flags&32)!==0?!0:l;break;default:$l(t,e)}}function Wt(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Od(e,t.alternate,t),t=t.sibling}function Hn(e,t){for(e=e.child;e!==null;){var n=e,l=t;switch(n.tag){case 0:case 11:case 14:case 15:Un(4,n,n.return),Hn(n,l);break;case 1:Ke(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&Nd(n,n.return,a),Hn(n,l);break;case 27:(l&2)!==0&&Lm(n.stateNode,n.type,n.memoizedProps);case 5:Ke(n,n.return),n.tag!==5&&n.tag!==27||Va(n),Hn(n,l);break;case 6:Va(n);break;case 26:Ke(n,n.return),a=n.stateNode,n.memoizedState!==null||a===null||ye||a.parentNode.removeChild(a),Hn(n,l);break;case 22:n.memoizedState===null&&Hn(n,l);break;case 30:Ke(n,n.return),Hn(n,l);break;case 7:Ke(n,n.return);default:Hn(n,l)}e=e.sibling}}function kt(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var l=t.alternate,a=e,i=t,u=i.flags,c=(n&1)!==0;switch(i.tag){case 0:case 11:case 15:kt(a,i,n),Ya(4,i);break;case 1:if(kt(a,i,n),l=i,a=l.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(S){ve(l,l.return,S)}if(l=i,a=l.updateQueue,a!==null){var f=l.stateNode;try{var x=a.shared.hiddenCallbacks;if(x!==null)for(a.shared.hiddenCallbacks=null,a=0;a<x.length;a++)sf(x[a],f)}catch(S){ve(l,l.return,S)}}c&&u&64&&Sd(i),Zt(i,i.return);break;case 27:(n&2)!==0&&Md(i);case 5:i.tag!==5&&i.tag!==27||Td(i),kt(a,i,n),c&&l===null&&u&4&&bc(i),Zt(i,i.return);break;case 6:Td(i);break;case 26:f=i.stateNode,i.memoizedState!==null||f===null||Ge||gs(Pa(f.ownerDocument),i.type,f),kt(a,i,n),c&&l===null&&u&4&&bc(i),Zt(i,i.return);break;case 12:kt(a,i,n);break;case 31:kt(a,i,n),c&&u&4&&Hd(a,i);break;case 13:kt(a,i,n),c&&u&4&&kd(a,i);break;case 22:i.memoizedState===null&&kt(a,i,n),Zt(i,i.return);break;case 30:kt(a,i,n),Zt(i,i.return);break;case 7:Zt(i,i.return);default:kt(a,i,n)}t=t.sibling}}function Oc(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ea(n))}function Bc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ea(e))}function At(e,t,n,l){var a=(n&335544064)===n;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;t!==null;)Yd(e,t,n,l),t=t.sibling;else a&&wd(t)}function Yd(e,t,n,l){var a=(n&335544064)===n;a&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ru(t);var i=t.flags;switch(t.tag){case 0:case 11:case 15:At(e,t,n,l),i&2048&&Ya(9,t);break;case 1:At(e,t,n,l);break;case 3:At(e,t,n,l),a&&wc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,t.alternate!==null&&(i=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==i&&(t.refCount++,i!=null&&Ea(i)));break;case 12:if(i&2048){At(e,t,n,l),i=t.stateNode;try{var u=t.memoizedProps,c=u.id,f=u.onPostCommit;typeof f=="function"&&f(c,t.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(x){ve(t,t.return,x)}}else At(e,t,n,l);break;case 31:At(e,t,n,l);break;case 13:At(e,t,n,l);break;case 23:break;case 22:u=t.stateNode,c=t.alternate,t.memoizedState!==null?(a&&c!==null&&c.memoizedState===null&&ru(c),u._visibility&2?At(e,t,n,l):Xa(e,t)):(a&&c!==null&&c.memoizedState!==null&&ru(t),u._visibility&2?At(e,t,n,l):(u._visibility|=2,Zl(e,t,n,l,(t.subtreeFlags&10256)!==0||!1))),i&2048&&Oc(c,t);break;case 24:At(e,t,n,l),i&2048&&Bc(t.alternate,t);break;case 30:a&&(i=t.alternate,i!==null&&(It(i.child,!0),It(t.child,!0))),At(e,t,n,l);break;default:At(e,t,n,l)}}function Zl(e,t,n,l,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,u=t,c=n,f=l,x=u.flags;switch(u.tag){case 0:case 11:case 15:Zl(i,u,c,f,a),Ya(8,u);break;case 23:break;case 22:var S=u.stateNode;u.memoizedState!==null?S._visibility&2?Zl(i,u,c,f,a):Xa(i,u):(S._visibility|=2,Zl(i,u,c,f,a)),a&&x&2048&&Oc(u.alternate,u);break;case 24:Zl(i,u,c,f,a),a&&x&2048&&Bc(u.alternate,u);break;default:Zl(i,u,c,f,a)}t=t.sibling}}function Xa(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,l=t,a=l.flags;switch(l.tag){case 22:Xa(n,l),a&2048&&Oc(l.alternate,l);break;case 24:Xa(n,l),a&2048&&Bc(l.alternate,l);break;default:Xa(n,l)}t=t.sibling}}var pl=8192;function gl(e,t,n){if(e.subtreeFlags&pl)for(e=e.child;e!==null;)Vd(e,t,n),e=e.sibling}function Vd(e,t,n){switch(e.tag){case 26:gl(e,t,n),e.flags&pl&&(e.memoizedState!==null?Jg(n,Ht,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Jm(n,e)));break;case 5:gl(e,t,n),e.flags&pl&&(e=e.stateNode,(t&335544128)===t&&Jm(n,e));break;case 3:case 4:var l=Ht;Ht=Pa(e.stateNode.containerInfo),gl(e,t,n),Ht=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=pl,pl=16777216,gl(e,t,n),pl=l):gl(e,t,n));break;case 30:if((e.flags&pl)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var a=e.stateNode;a.paired=null,yt===null&&(yt=new Map),yt.set(l,a)}gl(e,t,n);break;default:gl(e,t,n)}}function Qd(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function $a(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var l=t[n];Ye=l,$d(l,e)}Qd(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Xd(e),e=e.sibling}function Xd(e){switch(e.tag){case 0:case 11:case 15:$a(e),e.flags&2048&&Un(9,e,e.return);break;case 3:$a(e);break;case 12:$a(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,hu(e)):$a(e);break;default:$a(e)}}function hu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var l=t[n];Ye=l,$d(l,e)}Qd(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Un(8,t,t.return),hu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,hu(t));break;default:hu(t)}e=e.sibling}}function $d(e,t){for(;Ye!==null;){var n=Ye;switch(n.tag){case 0:case 11:case 15:Un(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var l=n.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Ea(n.memoizedState.cache)}if(l=n.child,l!==null)l.return=n,Ye=l;else e:for(n=e;Ye!==null;){l=Ye;var a=l.sibling,i=l.return;if(Rd(l),l===n){Ye=null;break e}if(a!==null){a.return=i,Ye=a;break e}Ye=i}}}var Xp={getCacheForType:function(e){var t=Xe(Oe),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Xe(Oe).controller.signal}},$p=typeof WeakMap=="function"?WeakMap:Map,pe=0,ze=null,le=null,ue=0,xe=0,xt=null,kn=!1,Kl=!1,Rc=!1,yn=0,Ae=0,qn=0,yl=0,pu=0,vt=0,Il=0,Za=null,ct=null,Uc=!1,gu=0,Zd=0,yu=1/0,xu=null,Ln=null,Ee=0,qt=null,xl=null,Pt=0,Hc=0,kc=null,Kd=null,Jl=null,Fl=null,Wl=null,Ka=0,vu=null;function bt(){return(pe&2)!==0&&ue!==0?ue&-ue:k.T!==null?Kc():Js()}function Id(){if(vt===0)if((ue&536870912)===0||ee){var e=mi;mi<<=1,(mi&3932160)===0&&(mi=262144),vt=e}else vt=536870912;return e=$e.current,e!==null&&(e.flags|=32),vt}function Pl(e,t){if(t!=null){var n=e.stateNode,l=n.ref;l===null&&(l=n.ref=Em(on(e.memoizedProps,n))),Fl===null&&(Fl=[]),Fl.push(t.bind(null,l))}}function st(e,t,n){(e===ze&&(xe===2||xe===9)||e.cancelPendingCommit!==null)&&(ea(e,0),Gn(e,ue,vt,!1)),pa(e,n),((pe&2)===0||e!==ze)&&(e===ze&&((pe&2)===0&&(yl|=n),Ae===4&&Gn(e,ue,vt,!1)),en(e))}function Jd(e,t,n){if((pe&6)!==0)throw Error(r(327));var l=!n&&(t&127)===0&&(t&e.expiredLanes)===0||ha(e,t),a=l?Ip(e,t):Lc(e,t,!0),i=l;do{if(a===0){Kl&&!l&&Gn(e,t,0,!1);break}else{if(n=e.current.alternate,i&&!Zp(n)){a=Lc(e,t,!1),i=!1;continue}if(a===2){if(i=t,e.errorRecoveryDisabledLanes&i)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){t=u;e:{var c=e;a=Za;var f=c.current.memoizedState.isDehydrated;if(f&&(ea(c,u).flags|=256),u=Lc(c,u,!1),u!==2&&u!==6){if(Rc&&!f){c.errorRecoveryDisabledLanes|=i,yl|=i,a=4;break e}i=ct,ct=a,i!==null&&(ct===null?ct=i:ct.push.apply(ct,i))}a=u}if(i=!1,a!==2)continue}}if(a===1){ea(e,0),Gn(e,t,0,!0);break}e:{switch(l=e,i=a,i){case 0:case 1:throw Error(r(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Gn(l,t,vt,!kn);break e;case 2:ct=null;break;case 3:case 5:break;default:throw Error(r(329))}if((t&62914560)===t&&(a=gu+300-ft(),10<a)){if(Gn(l,t,vt,!kn),pi(l,0,!0)!==0)break e;Pt=t,l.timeoutHandle=is(Fd.bind(null,l,n,ct,xu,Uc,t,vt,yl,Il,kn,i,"Throttled",-0,0),a);break e}Fd(l,n,ct,xu,Uc,t,vt,yl,Il,kn,i,null,-0,0)}}break}while(!0);en(e)}function Fd(e,t,n,l,a,i,u,c,f,x,S,z,p,b){e.timeoutHandle=-1;var A=t.subtreeFlags,U=(i&335544064)===i;if(z=null,(U||A&8192||(A&16785408)===16785408)&&(z={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Qt},yt=null,Vd(t,i,z),U&&(A=z,U=e.containerInfo,U=(U.nodeType===9?U:U.ownerDocument).__reactViewTransition,U!=null&&(A.count++,A.waitingForViewTransition=!0,A=ni.bind(A),U.finished.then(A,A))),A=(i&62914560)===i?gu-ft():(i&4194048)===i?Zd-ft():0,A=Fg(z,A),A!==null)){Pt=i,e.cancelPendingCommit=A(im.bind(null,e,t,i,n,l,a,u,c,f,x,S,z,null,p,b)),Gn(e,i,u,!x);return}im(e,t,i,n,l,a,u,c,f,x,S,z)}function Zp(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var l=0;l<n.length;l++){var a=n[l],i=a.getSnapshot;a=a.value;try{if(!pt(i(),a))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Gn(e,t,n,l){t=Xs(e,t),t&=~pu,t&=~yl,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var a=t;0<a;){var i=31-mt(a),u=1<<i;l[i]=-1,a&=~u}n!==0&&Zs(e,n,t)}function bu(){return(pe&6)===0?(Ia(0),!1):!0}function qc(){if(le!==null){if(xe===0)var e=le.return;else e=le,fn=il=null,Zo(e),Ll=null,_a=0,e=le;for(;e!==null;)bd(e.alternate,e),e=e.return;le=null}}function ea(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,yg(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Pt=0,qc(),ze=e,le=n=sn(e.current,null),ue=t,xe=0,xt=null,kn=!1,Kl=ha(e,t),Rc=!1,Il=vt=pu=yl=qn=Ae=0,ct=Za=null,Uc=!1,yn=Xs(e,t),ji(),n}function Wd(e,t){F=null,k.H=Pi,t===ql||t===qi?(t=af(),xe=3):t===Bo?(t=af(),xe=4):xe=t===cc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,xt=t,le===null&&(Ae=1,eu(e,Ct(t,e.current)))}function Pd(){var e=$e.current;return e===null?!0:(ue&4194048)===ue?Fe===null:(ue&62914560)===ue||(ue&536870912)!==0?e===Fe:!1}function em(){var e=k.H;return k.H=Pi,e===null?Pi:e}function tm(){var e=k.A;return k.A=Xp,e}function Su(){Ae=4,kn||(ue&4194048)!==ue&&$e.current!==null||(Kl=!0),(qn&134217727)===0&&(yl&134217727)===0||ze===null||Gn(ze,ue,vt,!1)}function Lc(e,t,n){var l=pe;pe|=2;var a=em(),i=tm();(ze!==e||ue!==t)&&(xu=null,ea(e,t)),t=!1;var u=Ae;e:do try{if(xe!==0&&le!==null){var c=le,f=xt;switch(xe){case 8:qc(),u=6;break e;case 3:case 2:case 9:case 6:$e.current===null&&(t=!0);var x=xe;if(xe=0,xt=null,ta(e,c,f,x),n&&Kl){u=0;break e}break;default:x=xe,xe=0,xt=null,ta(e,c,f,x)}}Kp(),u=Ae;break}catch(S){Wd(e,S)}while(!0);return t&&e.shellSuspendCounter++,fn=il=null,pe=l,k.H=a,k.A=i,le===null&&(ze=null,ue=0,ji()),u}function Kp(){for(;le!==null;)nm(le)}function Ip(e,t){var n=pe;pe|=2;var l=em(),a=tm();ze!==e||ue!==t?(xu=null,yu=ft()+500,ea(e,t)):Kl=ha(e,t);e:do try{if(xe!==0&&le!==null){t=le;var i=xt;t:switch(xe){case 1:xe=0,xt=null,ta(e,t,i,1);break;case 2:case 9:if(nf(i)){xe=0,xt=null,lm(t);break}t=function(){xe!==2&&xe!==9||ze!==e||(xe=7),en(e)},i.then(t,t);break e;case 3:xe=7;break e;case 4:xe=5;break e;case 7:nf(i)?(xe=0,xt=null,lm(t)):(xe=0,xt=null,ta(e,t,i,7));break;case 5:var u=null;switch(le.tag){case 26:u=le.memoizedState;case 5:case 27:var c=le;if(u?Km(u):c.stateNode.complete){xe=0,xt=null;var f=c.sibling;if(f!==null)le=f;else{var x=c.return;x!==null?(le=x,Nu(x)):le=null}break t}}xe=0,xt=null,ta(e,t,i,5);break;case 6:xe=0,xt=null,ta(e,t,i,6);break;case 8:qc(),Ae=6;break e;default:throw Error(r(462))}}Jp();break}catch(S){Wd(e,S)}while(!0);return fn=il=null,k.H=l,k.A=a,pe=n,le!==null?0:(ze=null,ue=0,ji(),Ae)}function Jp(){for(;le!==null&&!mh();)nm(le)}function nm(e){var t=xd(e.alternate,e,yn);e.memoizedProps=e.pendingProps,t===null?Nu(e):le=t}function lm(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=fd(n,t,t.pendingProps,t.type,void 0,ue);break;case 11:t=fd(n,t,t.pendingProps,t.type.render,t.ref,ue);break;case 5:Zo(t);var l=t;l===Le&&(ee?(Bi(l),l.tag===5&&l.stateNode!=null&&(De=l.stateNode)):(Bi(l),ee=!0));default:bd(n,t),t=le=Xr(t,yn),t=xd(n,t,yn)}e.memoizedProps=e.pendingProps,t===null?Nu(e):le=t}function ta(e,t,n,l){fn=il=null,Zo(t),Ll=null,_a=0;var a=t.return;try{if(Hp(e,a,t,n,ue)){Ae=1,eu(e,Ct(n,e.current)),le=null;return}}catch(i){if(a!==null)throw le=a,i;Ae=1,eu(e,Ct(n,e.current)),le=null;return}t.flags&32768?(ee||l===1?e=!0:Kl||(ue&536870912)!==0?e=!1:(kn=e=!0,(l===2||l===9||l===3||l===6)&&(l=$e.current,l!==null&&l.tag===13&&(l.flags|=16384))),am(t,e)):Nu(t)}function Nu(e){var t=e;do{if((t.flags&32768)!==0){am(t,kn);return}e=t.return;var n=Gp(t.alternate,t,yn);if(n!==null){le=n;return}if(t=t.sibling,t!==null){le=t;return}le=t=e}while(t!==null);Ae===0&&(Ae=5)}function am(e,t){do{var n=Yp(e.alternate,e);if(n!==null){n.flags&=32767,le=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){le=e;return}le=e=n}while(e!==null);Ae=6,le=null}function im(e,t,n,l,a,i,u,c,f,x,S,z){e.cancelPendingCommit=null;do Tu();while(Ee!==0);if((pe&6)!==0)throw Error(r(327));if(t!==null){if(t===e.current)throw Error(r(177));e===ze&&(le=ze=null,ue=0),xl=t,qt=e,Pt=n,kc=a,Kd=l,Fp(e,t,n,u,c,f,z)}}function Fp(e,t,n,l,a,i,u){var c=t.lanes|t.childLanes;if(Hc=c,c|=So,Th(e,n,c,l,a,i),Fl=null,(n&335544064)===n?(Wl=Mp(e),l=10262):(Wl=null,l=10256),(t.subtreeFlags&l)!==0||(t.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,lg(fi,function(){return Qc(),null})):(e.callbackNode=null,e.callbackPriority=0),cu=!1,l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=k.T,k.T=null,a=K.p,K.p=2,i=pe,pe|=4;try{Vp(e,t,n)}finally{pe=i,K.p=a,k.T=l}}Ee=1,cu?Jl=Tg(u,e.containerInfo,Wl,Gc,Yc,Pp,Vc,Qc,Wp):(Gc(),Yc(),Vc())}function Wp(e){if(Ee!==0){var t=qt.onRecoverableError;t(e,{componentStack:null})}}function Pp(){Ee===3&&(Ee=0,Gd(xl,qt),Ee=4)}function Gc(){if(Ee===1){Ee=0;var e=qt,t=xl,n=Pt,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=k.T,k.T=null;var a=K.p;K.p=2;var i=pe;pe|=4;try{Qa=fu=!1,qd(t,e,n),n=ns;var u=Rr(e.containerInfo),c=n.focusedElem,f=n.selectionRange;if(u!==c&&c&&c.ownerDocument&&Br(c.ownerDocument.documentElement,c)){if(f!==null&&go(c)){var x=f.start,S=f.end;if(S===void 0&&(S=x),"selectionStart"in c)c.selectionStart=x,c.selectionEnd=Math.min(S,c.value.length);else{var z=c.ownerDocument||document,p=z&&z.defaultView||window;if(p.getSelection){var b=p.getSelection(),A=c.textContent.length,U=Math.min(f.start,A),W=f.end===void 0?U:Math.min(f.end,A);!b.extend&&U>W&&(u=W,W=U,U=u);var y=Or(c,U),d=Or(c,W);if(y&&d&&(b.rangeCount!==1||b.anchorNode!==y.node||b.anchorOffset!==y.offset||b.focusNode!==d.node||b.focusOffset!==d.offset)){var v=z.createRange();v.setStart(y.node,y.offset),b.removeAllRanges(),U>W?(b.addRange(v),b.extend(d.node,d.offset)):(v.setEnd(d.node,d.offset),b.addRange(v))}}}}for(z=[],b=c;b=b.parentNode;)b.nodeType===1&&z.push({element:b,left:b.scrollLeft,top:b.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<z.length;c++){var T=z[c];T.element.scrollLeft=T.left,T.element.scrollTop=T.top}}sa=!!ts,ns=ts=null}finally{pe=i,K.p=a,k.T=l}}e.current=t,Ee=2}}function Yc(){if(Ee===2){Ee=0;var e=qt,t=xl,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=k.T,k.T=null;var l=K.p;K.p=2;var a=pe;pe|=4;try{Od(e,t.alternate,t)}finally{pe=a,K.p=l,k.T=n}}Ee=3}}function Vc(){if(Ee===4||Ee===3){Ee=0;var e=Jl;Jl=null,hh();var t=qt,n=xl,l=Pt,a=Kd,i=(l&335544064)===l?10262:10256;if((n.subtreeFlags&i)!==0||(n.flags&i)!==0?Ee=5:(Ee=0,xl=qt=null,um(t,t.pendingLanes)),i=t.pendingLanes,i===0&&(Ln=null),Fu(l),n=n.stateNode,dt&&typeof dt.onCommitFiberRoot=="function")try{dt.onCommitFiberRoot(ma,n,void 0,(n.current.flags&128)===128)}catch{}if(a!==null){n=k.T,i=K.p,K.p=2,k.T=null;try{for(var u=t.onRecoverableError,c=0;c<a.length;c++){var f=a[c];u(f.value,{componentStack:f.stack})}}finally{k.T=n,K.p=i}}if(a=Fl,u=Wl,Wl=null,a!==null&&(Fl=null,u===null&&(u=[]),e!==null))for(f=0;f<a.length;f++)n=(0,a[f])(u),n!==void 0&&e.finished.finally(n);(Pt&3)!==0&&Tu(),en(t),i=t.pendingLanes,(l&261930)!==0&&(i&42)!==0?t===vu?Ka++:(Ka=0,vu=t):(Ka=0,vu=null),Ia(0)}}function um(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ea(t)))}function Tu(){return Jl!==null&&(Jl.skipTransition(),Jl=null),Gc(),Yc(),Vc(),Qc()}function Qc(){if(Ee!==5)return!1;var e=qt,t=Hc;Hc=0;var n=Fu(Pt),l=k.T,a=K.p;try{K.p=32>n?32:n,k.T=null,n=kc,kc=null;var i=qt,u=Pt;if(Ee=0,xl=qt=null,Pt=0,(pe&6)!==0)throw Error(r(331));var c=pe;if(pe|=4,Xd(i.current),Yd(i,i.current,u,n),pe=c,Ia(0,!1),dt&&typeof dt.onPostCommitFiberRoot=="function")try{dt.onPostCommitFiberRoot(ma,i)}catch{}return!0}finally{K.p=a,k.T=l,um(e,t)}}function om(e,t,n){t=Ct(n,t),t=oc(e.stateNode,t,2),e=_n(e,t,2),e!==null&&(pa(e,2),en(e))}function ve(e,t,n){if(e.tag===3)om(e,e,n);else for(;t!==null;){if(t.tag===3){om(t,e,n);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Ln===null||!Ln.has(l))){e=Ct(n,e),n=ld(2),l=_n(t,n,2),l!==null&&(ad(n,l,t,e),pa(l,2),en(l));break}}t=t.return}}function Xc(e,t,n){var l=e.pingCache;if(l===null){l=e.pingCache=new $p;var a=new Set;l.set(t,a)}else a=l.get(t),a===void 0&&(a=new Set,l.set(t,a));a.has(n)||(Rc=!0,a.add(n),e=eg.bind(null,e,t,n),t.then(e,e))}function eg(e,t,n){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,ze===e&&(ue&n)===n&&((Ae===4||Ae===3&&(ue&62914560)===ue&&300>ft()-gu)&&(pe&2)===0?ea(e,0):pu|=n,Il===ue&&(Il=0)),en(e)}function cm(e,t){t===0&&(t=$s()),e=nl(e,t),e!==null&&(pa(e,t),en(e))}function tg(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),cm(e,n)}function ng(e,t){var n=0;switch(e.tag){case 31:case 13:var l=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(r(314))}l!==null&&l.delete(t),cm(e,n)}function lg(e,t){return Zu(e,t)}var na=null,la=null,$c=!1,zu=!1,Zc=!1,Yn=0;function en(e){e!==la&&e.next===null&&(la===null?na=la=e:la=la.next=e),zu=!0,$c||($c=!0,ig())}function Ia(e,t){if(!Zc&&zu){Zc=!0;do for(var n=!1,l=na;l!==null;){if(e!==0){var a=l.pendingLanes;if(a===0)var i=0;else{var u=l.suspendedLanes,c=l.pingedLanes;i=(1<<31-mt(42|e)+1)-1,i&=a&~(u&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,dm(l,i))}else i=ue,i=pi(l,l===ze?i:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(i&3)===0||ha(l,i)||(n=!0,dm(l,i));l=l.next}while(n);Zc=!1}}function ag(){sm()}function sm(){zu=$c=!1;var e=0;Yn!==0&&gg()&&(e=Yn);for(var t=ft(),n=null,l=na;l!==null;){var a=l.next,i=rm(l,t);i===0?(l.next=null,n===null?na=a:n.next=a,a===null&&(la=n)):(n=l,(e!==0||(i&3)!==0)&&(zu=!0)),l=a}Ee!==0&&Ee!==5||Ia(e),Yn!==0&&(Yn=0)}function rm(e,t){for(var n=e.suspendedLanes,l=e.pingedLanes,a=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var u=31-mt(i),c=1<<u,f=a[u];f===-1?((c&n)===0||(c&l)!==0)&&(a[u]=Nh(c,t)):f<=t&&(e.expiredLanes|=c),i&=~c}if(t=ze,n=ue,n=pi(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,n===0||e===t&&(xe===2||xe===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Ku(l),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||ha(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(l!==null&&Ku(l),Fu(n)){case 2:case 8:n=Vs;break;case 32:n=fi;break;case 268435456:n=Qs;break;default:n=fi}return l=fm.bind(null,e),n=Zu(n,l),e.callbackPriority=t,e.callbackNode=n,t}return l!==null&&l!==null&&Ku(l),e.callbackPriority=2,e.callbackNode=null,2}function fm(e,t){if(Ee!==0&&Ee!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Tu()&&e.callbackNode!==n)return null;var l=ue;return l=pi(e,e===ze?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(Jd(e,l,t),rm(e,ft()),e.callbackNode!=null&&e.callbackNode===n?fm.bind(null,e):null)}function dm(e,t){if(Tu())return null;Jd(e,t,!0)}function ig(){xg(function(){(pe&6)!==0?Zu(Ys,ag):sm()})}function Kc(){if(Yn===0){var e=cl;e===0&&(e=di,di<<=1,(di&261888)===0&&(di=256)),Yn=e}return Yn}function mm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:bi(e)}function ug(e,t,n,l,a){if(t==="submit"&&n&&n.stateNode===a){var i=mm((a[at]||null).action),u=l.submitter;u&&(t=(t=u[at]||null)?mm(t.formAction):u.getAttribute("formAction"),t!==null&&(i=t,u=null));var c=new zi("action","action",null,l,a);e.push({event:c,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Yn!==0){var f=new FormData(a,u);nc(n,{pending:!0,data:f,method:a.method,action:i},null,f)}}else typeof i=="function"&&(c.preventDefault(),f=new FormData(a,u),nc(n,{pending:!0,data:f,method:a.method,action:i},i,f))},currentTarget:a}]})}}for(var Ic=0;Ic<bo.length;Ic++){var Jc=bo[Ic],og=Jc.toLowerCase(),cg=Jc[0].toUpperCase()+Jc.slice(1);Rt(og,"on"+cg)}Rt(kr,"onAnimationEnd"),Rt(qr,"onAnimationIteration"),Rt(Lr,"onAnimationStart"),Rt("dblclick","onDoubleClick"),Rt("focusin","onFocus"),Rt("focusout","onBlur"),Rt(yp,"onTransitionRun"),Rt(xp,"onTransitionStart"),Rt(vp,"onTransitionCancel"),Rt(Gr,"onTransitionEnd"),Ml("onMouseEnter",["mouseout","mouseover"]),Ml("onMouseLeave",["mouseout","mouseover"]),Ml("onPointerEnter",["pointerout","pointerover"]),Ml("onPointerLeave",["pointerout","pointerover"]),Pn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Pn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Pn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Pn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Pn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Pn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ja="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),sg=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ja));function hm(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var l=e[n],a=l.event;l=l.listeners;e:{var i=void 0;if(t)for(var u=l.length-1;0<=u;u--){var c=l[u],f=c.instance,x=c.currentTarget;if(c=c.listener,f!==i&&a.isPropagationStopped())break e;i=c,a.currentTarget=x;try{i(a)}catch(S){Ci(S)}a.currentTarget=null,i=f}else for(u=0;u<l.length;u++){if(c=l[u],f=c.instance,x=c.currentTarget,c=c.listener,f!==i&&a.isPropagationStopped())break e;i=c,a.currentTarget=x;try{i(a)}catch(S){Ci(S)}a.currentTarget=null,i=f}}}}function ae(e,t){var n=t[Ws];n===void 0&&(n=t[Ws]=new Set);var l=e+"__bubble";n.has(l)||(pm(t,e,2,!1),n.add(l))}function Fc(e,t,n){var l=0;t&&(l|=4),pm(n,e,l,t)}var Mu="_reactListening"+Math.random().toString(36).slice(2);function Wc(e){if(!e[Mu]){e[Mu]=!0,tr.forEach(function(n){n!=="selectionchange"&&(sg.has(n)||Fc(n,!1,e),Fc(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Mu]||(t[Mu]=!0,Fc("selectionchange",!1,t))}}function pm(e,t,n,l){switch(a0(t)){case 2:var a=ty;break;case 8:a=ny;break;default:a=xs}n=a.bind(null,t,n,e),a=void 0,!io||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),l?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function Pc(e,t,n,l,a){var i=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var u=l.tag;if(u===3||u===4){var c=l.stateNode.containerInfo;if(c===a)break;if(u===4)for(u=l.return;u!==null;){var f=u.tag;if((f===3||f===4)&&u.stateNode.containerInfo===a)return;u=u.return}for(;c!==null;){if(u=Wn(c),u===null)return;if(f=u.tag,f===5||f===6||f===26||f===27){l=i=u;continue e}c=c.parentNode}}l=l.return}hr(function(){var x=i,S=lo(n),z=[];e:{var p=Yr.get(e);if(p!==void 0){var b=zi,A=e;switch(e){case"keypress":if(Ni(n)===0)break e;case"keydown":case"keyup":b=Zh;break;case"focusin":A="focus",b=so;break;case"focusout":A="blur",b=so;break;case"beforeblur":case"afterblur":b=so;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":b=yr;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":b=Rh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":b=Wh;break;case kr:case qr:case Lr:b=kh;break;case Gr:b=ep;break;case"scroll":case"scrollend":b=Oh;break;case"wheel":b=np;break;case"copy":case"cut":case"paste":b=Lh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":b=vr;break;case"submit":b=Jh;break;case"toggle":case"beforetoggle":b=ap}var U=(t&4)!==0,W=!U&&(e==="scroll"||e==="scrollend"),y=U?p!==null?p+"Capture":null:p;U=[];for(var d=x,v;d!==null;){var T=d;if(v=T.stateNode,T=T.tag,T!==5&&T!==26&&T!==27||v===null||y===null||(T=xa(d,y),T!=null&&U.push(Fa(d,T,v))),W)break;d=d.return}0<U.length&&(p=new b(p,A,null,n,S),z.push({event:p,listeners:U}))}}if((t&7)===0){e:{if(b=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",b&&n!==no&&(A=n.relatedTarget||n.fromElement)&&(Wn(A)||A[Nl]))break e;(p||b)&&(A=S.window===S?S:(b=S.ownerDocument)?b.defaultView||b.parentWindow:window,p?(b=n.relatedTarget||n.toElement,p=x,b=b?Wn(b):null,b!==null&&(W=j(b),U=b.tag,b!==W||U!==5&&U!==27&&U!==6)&&(b=null)):(p=null,b=x),p!==b&&(U=yr,T="onMouseLeave",y="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(U=vr,T="onPointerLeave",y="onPointerEnter",d="pointer"),W=p==null?A:ya(p),v=b==null?A:ya(b),A=new U(T,d+"leave",p,n,S),A.target=W,A.relatedTarget=v,T=null,Wn(S)===x&&(U=new U(y,d+"enter",b,n,S),U.target=v,U.relatedTarget=W,T=U),W=T,U=p&&b?Pe(p,b,rg):null,p!==null&&gm(z,A,p,U,!1),b!==null&&W!==null&&gm(z,W,b,U,!0)))}e:{if(p=x?ya(x):window,b=p.nodeName&&p.nodeName.toLowerCase(),b==="select"||b==="input"&&p.type==="file")var R=Cr;else if(Mr(p))if(jr)R=hp;else{R=dp;var oe=fp}else b=p.nodeName,!b||b.toLowerCase()!=="input"||p.type!=="checkbox"&&p.type!=="radio"?x&&to(x.elementType)&&(R=Cr):R=mp;if(R&&(R=R(e,x))){Dr(z,R,n,S);break e}oe&&oe(e,p,x)}switch(oe=x?ya(x):window,e){case"focusin":(Mr(oe)||oe.contentEditable==="true")&&(Al=oe,yo=x,Da=null);break;case"focusout":Da=yo=Al=null;break;case"mousedown":xo=!0;break;case"contextmenu":case"mouseup":case"dragend":xo=!1,Ur(z,n,S);break;case"selectionchange":if(gp)break;case"keydown":case"keyup":Ur(z,n,S)}var q;if(fo)e:{switch(e){case"compositionstart":var X="onCompositionStart";break e;case"compositionend":X="onCompositionEnd";break e;case"compositionupdate":X="onCompositionUpdate";break e}X=void 0}else wl?Tr(e,n)&&(X="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(X="onCompositionStart");X&&(br&&n.locale!=="ko"&&(wl||X!=="onCompositionStart"?X==="onCompositionEnd"&&wl&&(q=pr()):(Tn=S,uo="value"in Tn?Tn.value:Tn.textContent,wl=!0)),oe=Du(x,X),0<oe.length&&(X=new xr(X,e,null,n,S),z.push({event:X,listeners:oe}),q?X.data=q:(q=zr(n),q!==null&&(X.data=q)))),(q=up?op(e,n):cp(e,n))&&(X=Du(x,"onBeforeInput"),0<X.length&&(oe=new xr("onBeforeInput","beforeinput",null,n,S),z.push({event:oe,listeners:X}),oe.data=q)),ug(z,e,x,n,S)}hm(z,t)})}function Fa(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Du(e,t){for(var n=t+"Capture",l=[];e!==null;){var a=e,i=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||i===null||(a=xa(e,n),a!=null&&l.unshift(Fa(e,a,i)),a=xa(e,t),a!=null&&l.push(Fa(e,a,i))),e.tag===3)return l;e=e.return}return[]}function rg(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function gm(e,t,n,l,a){for(var i=t._reactName,u=[];n!==null&&n!==l;){var c=n,f=c.alternate,x=c.stateNode;if(c=c.tag,f!==null&&f===l)break;c!==5&&c!==26&&c!==27||x===null||(f=x,a?(x=xa(n,i),x!=null&&u.unshift(Fa(n,x,f))):a||(x=xa(n,i),x!=null&&u.push(Fa(n,x,f)))),n=n.return}u.length!==0&&e.push({event:t,listeners:u})}var fg=/\r\n?/g,dg=/\u0000|\uFFFD/g;function ym(e){return(typeof e=="string"?e:""+e).replace(fg,`
`).replace(dg,"")}function xm(e,t){return t=ym(t),ym(e)===t}function be(e,t,n,l,a,i){switch(n){case"children":if(typeof l=="string")t==="body"||t==="textarea"&&l===""||Cl(e,l);else if(typeof l=="number"||typeof l=="bigint")t!=="body"&&Cl(e,""+l);else return;break;case"className":vi(e,"class",l);break;case"tabIndex":vi(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":vi(e,n,l);break;case"style":dr(e,l,i);return;case"data":if(t!=="object"){vi(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(n);break}l=bi(l),e.setAttribute(n,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(n==="formAction"?(t!=="input"&&be(e,t,"name",a.name,a,null),be(e,t,"formEncType",a.formEncType,a,null),be(e,t,"formMethod",a.formMethod,a,null),be(e,t,"formTarget",a.formTarget,a,null)):(be(e,t,"encType",a.encType,a,null),be(e,t,"method",a.method,a,null),be(e,t,"target",a.target,a,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(n);break}l=bi(l),e.setAttribute(n,l);break;case"onClick":l!=null&&(e.onclick=Qt);return;case"onScroll":l!=null&&ae("scroll",e);return;case"onScrollEnd":l!=null&&ae("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(r(61));if(n=l.__html,n!=null){if(a.children!=null)throw Error(r(60));(i!=null?i.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}n=bi(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,l):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":l===!0?e.setAttribute(n,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,l):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(n,l):e.removeAttribute(n);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(n):e.setAttribute(n,l);break;case"popover":ae("beforetoggle",e),ae("toggle",e),xi(e,"popover",l);break;case"xlinkActuate":an(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":an(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":an(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":an(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":an(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":an(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":an(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":an(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":an(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":xi(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=Ah.get(n)||n,xi(e,n,l);else return}me=!0}function es(e,t,n,l,a,i){switch(n){case"style":dr(e,l,i);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(r(61));if(n=l.__html,n!=null){if(a.children!=null)throw Error(r(60));(i!=null?i.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"children":if(typeof l=="string")Cl(e,l);else if(typeof l=="number"||typeof l=="bigint")Cl(e,""+l);else return;break;case"onScroll":l!=null&&ae("scroll",e);return;case"onScrollEnd":l!=null&&ae("scrollend",e);return;case"onClick":l!=null&&(e.onclick=Qt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!nr.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),i=n.slice(2,a?n.length-7:void 0),t=e[at]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(i,t,a),typeof l=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(i,l,a);break e}me=!0,n in e?e[n]=l:l===!0?e.setAttribute(n,""):xi(e,n,l)}return}me=!0}function Ie(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ae("error",e),ae("load",e);var l=!1,a=!1,i;for(i in n)if(n.hasOwnProperty(i)){var u=n[i];if(u!=null)switch(i){case"src":l=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,t));default:be(e,t,i,u,n,null)}}a&&be(e,t,"srcSet",n.srcSet,n,null),l&&be(e,t,"src",n.src,n,null);return;case"input":ae("invalid",e);var c=i=u=a=null,f=null,x=null;for(l in n)if(n.hasOwnProperty(l)){var S=n[l];if(S!=null)switch(l){case"name":a=S;break;case"type":u=S;break;case"checked":f=S;break;case"defaultChecked":x=S;break;case"value":i=S;break;case"defaultValue":c=S;break;case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(r(137,t));break;default:be(e,t,l,S,n,null)}}cr(e,i,c,f,x,u,a,!1);return;case"select":ae("invalid",e),l=u=i=null;for(a in n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case"value":i=c;break;case"defaultValue":u=c;break;case"multiple":l=c;default:be(e,t,a,c,n,null)}t=i,n=u,e.multiple=!!l,t!=null?Dl(e,!!l,t,!1):n!=null&&Dl(e,!!l,n,!0);return;case"textarea":ae("invalid",e),i=a=l=null;for(u in n)if(n.hasOwnProperty(u)&&(c=n[u],c!=null))switch(u){case"value":l=c;break;case"defaultValue":a=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(r(91));break;default:be(e,t,u,c,n,null)}rr(e,l,a,i);return;case"option":for(f in n)if(n.hasOwnProperty(f)&&(l=n[f],l!=null))switch(f){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:be(e,t,f,l,n,null)}return;case"dialog":ae("beforetoggle",e),ae("toggle",e),ae("cancel",e),ae("close",e);break;case"iframe":case"object":ae("load",e);break;case"video":case"audio":for(l=0;l<Ja.length;l++)ae(Ja[l],e);break;case"image":ae("error",e),ae("load",e);break;case"details":ae("toggle",e);break;case"embed":case"source":case"link":ae("error",e),ae("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(x in n)if(n.hasOwnProperty(x)&&(l=n[x],l!=null))switch(x){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,t));default:be(e,t,x,l,n,null)}return;default:if(to(t)){for(S in n)n.hasOwnProperty(S)&&(l=n[S],l!==void 0&&es(e,t,S,l,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(l=n[c],l!=null&&be(e,t,c,l,n,null))}var mg={};function hg(e,t,n,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,i=null,u=null,c=null,f=null,x=null,S=null;for(b in n){var z=n[b];if(n.hasOwnProperty(b)&&z!=null)switch(b){case"checked":break;case"value":break;case"defaultValue":f=z;default:l.hasOwnProperty(b)||be(e,t,b,null,l,z)}}for(var p in l){var b=l[p];if(z=n[p],l.hasOwnProperty(p)&&(b!=null||z!=null))switch(p){case"type":b!==z&&(me=!0),i=b;break;case"name":b!==z&&(me=!0),a=b;break;case"checked":b!==z&&(me=!0),x=b;break;case"defaultChecked":b!==z&&(me=!0),S=b;break;case"value":b!==z&&(me=!0),u=b;break;case"defaultValue":b!==z&&(me=!0),c=b;break;case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(r(137,t));break;default:b!==z&&be(e,t,p,b,l,z)}}Pu(e,u,c,f,x,S,i,a);return;case"select":b=u=c=p=null;for(i in n)if(f=n[i],n.hasOwnProperty(i)&&f!=null)switch(i){case"value":break;case"multiple":b=f;default:l.hasOwnProperty(i)||be(e,t,i,null,l,f)}for(a in l)if(i=l[a],f=n[a],l.hasOwnProperty(a)&&(i!=null||f!=null))switch(a){case"value":i!==f&&(me=!0),p=i;break;case"defaultValue":i!==f&&(me=!0),c=i;break;case"multiple":i!==f&&(me=!0),u=i;default:i!==f&&be(e,t,a,i,l,f)}t=c,n=u,l=b,p!=null?Dl(e,!!n,p,!1):!!l!=!!n&&(t!=null?Dl(e,!!n,t,!0):Dl(e,!!n,n?[]:"",!1));return;case"textarea":b=p=null;for(c in n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!l.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:be(e,t,c,null,l,a)}for(u in l)if(a=l[u],i=n[u],l.hasOwnProperty(u)&&(a!=null||i!=null))switch(u){case"value":a!==i&&(me=!0),p=a;break;case"defaultValue":a!==i&&(me=!0),b=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(r(91));break;default:a!==i&&be(e,t,u,a,l,i)}sr(e,p,b);return;case"option":for(var A in n)if(p=n[A],n.hasOwnProperty(A)&&p!=null&&!l.hasOwnProperty(A))switch(A){case"selected":e.selected=!1;break;default:be(e,t,A,null,l,p)}for(f in l)if(p=l[f],b=n[f],l.hasOwnProperty(f)&&p!==b&&(p!=null||b!=null))switch(f){case"selected":p!==b&&(me=!0),e.selected=p&&typeof p!="function"&&typeof p!="symbol";break;default:be(e,t,f,p,l,b)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var U in n)p=n[U],n.hasOwnProperty(U)&&p!=null&&!l.hasOwnProperty(U)&&be(e,t,U,null,l,p);for(x in l)if(p=l[x],b=n[x],l.hasOwnProperty(x)&&p!==b&&(p!=null||b!=null))switch(x){case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(r(137,t));break;default:be(e,t,x,p,l,b)}return;default:if(to(t)){for(var W in n)p=n[W],n.hasOwnProperty(W)&&p!==void 0&&!l.hasOwnProperty(W)&&es(e,t,W,void 0,l,p);for(S in l)p=l[S],b=n[S],!l.hasOwnProperty(S)||p===b||p===void 0&&b===void 0||es(e,t,S,p,l,b);return}}for(var y in n)p=n[y],n.hasOwnProperty(y)&&p!=null&&!l.hasOwnProperty(y)&&be(e,t,y,null,l,p);for(z in l)p=l[z],b=n[z],!l.hasOwnProperty(z)||p===b||p==null&&b==null||be(e,t,z,p,l,b)}function vm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function pg(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),l=0;l<n.length;l++){var a=n[l],i=a.transferSize,u=a.initiatorType,c=a.duration;if(i&&c&&vm(u)){for(u=0,c=a.responseEnd,l+=1;l<n.length;l++){var f=n[l],x=f.startTime;if(x>c)break;var S=f.transferSize,z=f.initiatorType;S&&vm(z)&&(f=f.responseEnd,u+=S*(f<c?1:(c-x)/(f-x)))}if(--l,t+=8*(i+u)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var ts=null,ns=null;function Wa(e){return e.nodeType===9?e:e.ownerDocument}function bm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Sm(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Nm(e,t,n,l){return n=Wa(n).createElement(e),n[Qe]=l,n[at]=t,Ie(n,e,t),qe(n),n}function ls(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var as=null;function gg(){var e=window.event;return e&&e.type==="popstate"?e===as?!1:(as=e,!0):(as=null,!1)}var is=typeof setTimeout=="function"?setTimeout:void 0,yg=typeof clearTimeout=="function"?clearTimeout:void 0,Tm=typeof Promise=="function"?Promise:void 0,zm=typeof requestAnimationFrame=="function"?requestAnimationFrame:is,xg=typeof queueMicrotask=="function"?queueMicrotask:typeof Tm<"u"?function(e){return Tm.resolve(null).then(e).catch(vg)}:is;function vg(e){setTimeout(function(){throw e})}function Vn(e){return e==="head"}function Mm(e,t){var n=t,l=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(l===0){e.removeChild(a),ra(t);return}l--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")l++;else if(n==="html")ms(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,ms(n);for(var i=n.firstChild;i;){var u=i.nextSibling,c=i.nodeName;i[ga]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||n.removeChild(i),i=u}}else n==="body"&&ms(e.ownerDocument.body);n=a}while(n);ra(t)}function Dm(e,t){var n=e;e=0;do{var l=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=l}while(n)}function Cm(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var l=1;else for(var a=l=0;a<t.length;a++){var i=t[a];0<i.width&&0<i.height&&l++}l===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function jm(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function bg(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function us(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return bg(t,n,e)}function Sg(e){return e.documentElement.clientHeight}function Ng(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Tg(e,t,n,l,a,i,u,c,f){var x=t.nodeType===9?t:t.ownerDocument;try{var S=x.startViewTransition({update:function(){var p=x.defaultView,b=p.navigation&&p.navigation.transition,A=x.fonts.status;l();var U=[];if(A==="loaded"&&(Sg(x),x.fonts.status==="loading"&&U.push(x.fonts.ready)),A=U.length,e!==null)for(var W=e.suspenseyImages,y=0,d=0;d<W.length;d++){var v=W[d];if(!v.complete){var T=v.getBoundingClientRect();if(0<T.bottom&&0<T.right&&T.top<p.innerHeight&&T.left<p.innerWidth){if(y+=Im(v),y>Eu){U.length=A;break}v=new Promise(Ng.bind(v)),U.push(v)}}}if(0<U.length)return p=Promise.race([Promise.all(U),new Promise(function(R){return setTimeout(R,500)})]).then(a,a),(b?Promise.allSettled([b.finished,p]):p).then(i,i);if(a(),b)return b.finished.then(i,i);i()},types:n});x.__reactViewTransition=S;var z=[];return S.ready.then(function(){for(var p=x.documentElement.getAnimations({subtree:!0}),b=0;b<p.length;b++){var A=p[b],U=A.effect,W=U.pseudoElement;if(W!=null&&W.startsWith("::view-transition")){z.push(A),A=U.getKeyframes();for(var y=W=void 0,d=!0,v=0;v<A.length;v++){var T=A[v],R=T.width;if(W===void 0)W=R;else if(W!==R){d=!1;break}if(R=T.height,y===void 0)y=R;else if(y!==R){d=!1;break}delete T.width,delete T.height,T.transform==="none"&&delete T.transform}d&&W!==void 0&&y!==void 0&&(U.setKeyframes(A),d=getComputedStyle(U.target,U.pseudoElement),d.width!==W||d.height!==y)&&(d=A[0],d.width=W,d.height=y,d=A[A.length-1],d.width=W,d.height=y,U.setKeyframes(A))}}u()},function(p){x.__reactViewTransition===S&&(x.__reactViewTransition=null);try{if(typeof p=="object"&&p!==null)switch(p.name){case"InvalidStateError":(p.message==="View transition was skipped because document visibility state is hidden."||p.message==="Skipping view transition because document visibility state has become hidden."||p.message==="Skipping view transition because viewport size changed."||p.message==="Transition was aborted because of invalid state")&&(p=null)}p!==null&&f(p)}finally{l(),a(),u()}}),S.finished.finally(function(){for(var p=0;p<z.length;p++)z[p].cancel();x.__reactViewTransition===S&&(x.__reactViewTransition=null),c()}),S}catch{return l(),a(),u(),null}}function vl(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}vl.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:P({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},vl.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),l=[],a=0;a<n.length;a++){var i=n[a].effect;i!==null&&i.target===e&&i.pseudoElement===t&&l.push(n[a])}return l},vl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Em(e){return{name:e,group:new vl("group",e),imagePair:new vl("image-pair",e),old:new vl("old",e),new:new vl("new",e)}}function St(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}St.prototype.addEventListener=function(e,t,n){var l=null,a=null;if(!(n!=null&&typeof n!="boolean"&&(l=n.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(Am(i,e,t,n)===-1){var u=this,c=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(c=function(f){u.removeEventListener(e,t,n),typeof t=="function"?t.call(this,f):t.handleEvent(f)}),l!==null&&(a=u.removeEventListener.bind(u,e,t,n),l.addEventListener("abort",a,{once:!0}),a=l.removeEventListener.bind(l,"abort",a)),l=aa(n),i.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:c,cleanup:a}),g(this._fragmentFiber.child,!1,zg,e,c,l)}this._eventListeners=i}};function zg(e,t,n,l){return B(e).addEventListener(t,n,l),!1}St.prototype.removeEventListener=function(e,t,n){var l=this._eventListeners;if(l!==null&&(t=Am(l,e,t,n),t!==-1)){var a=l[t];n=a.attachedListener;var i=a.cleanup;a=aa(a.optionsOrUseCapture),g(this._fragmentFiber.child,!1,Mg,e,n,a),l.splice(t,1),i!==null&&i()}};function Mg(e,t,n,l){return B(e).removeEventListener(t,n,l),!1}function aa(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function wm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Am(e,t,n,l){if(e.length===0)return-1;l=wm(l);for(var a=0;a<e.length;a++){var i=e[a];if(i.type===t&&i.listener===n&&wm(i.optionsOrUseCapture)===l)return a}return-1}St.prototype.dispatchEvent=function(e){var t=O(this._fragmentFiber);if(t===null)return!0;t=B(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var l=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var a=0;a<n.length;a++){var i=n[a];l.addEventListener(i.type,i.attachedListener,aa(i.optionsOrUseCapture))}if(t.appendChild(l),e=l.dispatchEvent(e),n)for(a=0;a<n.length;a++)i=n[a],l.removeEventListener(i.type,i.attachedListener,aa(i.optionsOrUseCapture));return t.removeChild(l),e}return t.dispatchEvent(e)},St.prototype.focus=function(e){g(this._fragmentFiber.child,!0,_m,e,void 0,void 0)};function _m(e,t){return e.tag===6?!1:(e=B(e),Hg(e,t))}St.prototype.focusLast=function(e){var t=[];g(this._fragmentFiber.child,!0,os,t,void 0,void 0);for(var n=t.length-1;0<=n&&!_m(t[n],e);n--);};function os(e,t){return t.push(e),!1}St.prototype.blur=function(){var e=O(this._fragmentFiber);e!==null&&(e=B(e),e=Wa(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,Dg,e,void 0,void 0))};function Dg(e,t){return e.tag===6?!1:(e=B(e),e===t||e.contains(t)?(t.blur(),!0):!1)}St.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,Cg,e,void 0,void 0)};function Cg(e,t){return e.tag===6||(e=B(e),t.observe(e)),!1}St.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),g(this._fragmentFiber.child,!1,jg,e,void 0,void 0);for(var n=t=0;n<Lt.length;n++){var l=Lt[n];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):Lt[t++]=l}Lt.length=t}};function jg(e,t){return e.tag===6||(e=B(e),t.unobserve(e)),!1}var Lt=[],cs=!1;function Eg(e,t,n){Lt.push({fragmentInstance:e,observer:t,instance:n}),cs||(cs=!0,kg(function(){cs=!1;var l=Lt;Lt=[];for(var a=0;a<l.length;a++){var i=l[a];i.observer.unobserve(i.instance)}}))}St.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,wg,e,void 0,void 0),e};function wg(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=B(e),t.push.apply(t,e.getClientRects());return!1}St.prototype.getRootNode=function(e){var t=O(this._fragmentFiber);return t===null?this:B(t).getRootNode(e)},St.prototype.compareDocumentPosition=function(e){var t=O(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];g(this._fragmentFiber.child,!1,os,n,void 0,void 0);var l=B(t);if(n.length===0){if(n=l,te(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var a=l=n.compareDocumentPosition(e);return n===e?a=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=Q(t)[1],n===null?a=Node.DOCUMENT_POSITION_PRECEDING:(e=B(n).compareDocumentPosition(e),a=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=B(n[0]),a=B(n[n.length-1]);var i=te(this._fragmentFiber)?t.parentElement:l;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=i.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=t.compareDocumentPosition(e),c=a.compareDocumentPosition(e),f=u&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=l&&i&&u&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,t=l&&t===e||i&&a===e||f||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&t===e||!i&&a===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Ag(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Ag(e,t,n,l,a){var i=Wn(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===t||i.alternate===t)){n=!0;break e}i=i.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=a.ownerDocument,a===i||a===i.documentElement||a===i.body;e:{for(i=t,t=O(t);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==t&&i.alternate!==t)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!i)&&!(t=i===n)&&(t=Pe(n,i,Nt),t===null?t=!1:(g(t,!0,Ne,i,n),i=N,N=null,t=i!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!i)&&!(t=i===l)&&(t=Pe(l,i,Nt),t===null?t=!1:(g(t,!0,We,i,l),i=N,w=N=null,t=i!==null)),t):!1}function Om(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}St.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(r(566));var t=[];g(this._fragmentFiber.child,!1,os,t,void 0,void 0);var n=e!==!1;if(t.length===0){var l=Q(this._fragmentFiber);if(l=n?l[1]||l[0]||O(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=B(l),Om(e,n);return}if(l=B(l),l.nodeType!==9){if(l.nodeType===11){n="host"in l?l.host:null,n!==null&&n.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=n?t.length-1:0;l!==(n?-1:t.length);){var a=t[l];a.tag===6?(a=B(a),Om(a,n)):B(a).scrollIntoView(e),l+=n?-1:1}};function _g(e,t){return e=B(e),Bm(e,t),!1}function Bm(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Rm(e,t){var n=t._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];e.addEventListener(a.type,a.attachedListener,aa(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(i){for(var u=0,c=0;c<Lt.length;c++){var f=Lt[c];(f.fragmentInstance!==t||f.observer!==i||f.instance!==e)&&(Lt[u++]=f)}Lt.length=u,i.observe(e)}),Bm(e,t))}function Og(e,t){var n=t._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];e.removeEventListener(a.type,a.attachedListener,aa(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(i){typeof i.rootMargin=="string"?Eg(t,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function ss(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":ss(n),yi(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Bg(e,t,n,l){for(;e.nodeType===1;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[ga])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=_t(e.nextSibling),e===null)break}return null}function Rg(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=_t(e.nextSibling),e===null))return null;return e}function Um(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=_t(e.nextSibling),e===null))return null;return e}function rs(e){return e.data==="$?"||e.data==="$~"}function fs(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Ug(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var l=function(){t(),n.removeEventListener("DOMContentLoaded",l)};n.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function _t(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var ds=null;function Hm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return _t(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function km(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Hg(e,t){function n(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return l}function kg(e){zm(function(){zm(function(t){return e(t)})})}function qm(e,t,n){switch(t=Wa(n),e){case"html":if(e=t.documentElement,!e)throw Error(r(452));return e;case"head":if(e=t.head,!e)throw Error(r(453));return e;case"body":if(e=t.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function Lm(e,t,n){for(var l in n){var a=n[l];n.hasOwnProperty(l)&&a!=null&&be(e,t,l,null,mg,a)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Qt&&(e.onclick=null),yi(e)}function ms(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);yi(e)}var Ot=new Map,Gm=new Set;function Pa(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xn=K.d;K.d={f:qg,r:Lg,D:Gg,C:Yg,L:Vg,m:Qg,X:$g,S:Xg,M:Zg};function qg(){var e=xn.f(),t=bu();return e||t}function Lg(e){var t=Tl(e);t!==null&&t.tag===5&&t.type==="form"?Vf(t):xn.r(e)}var ia=typeof document>"u"?null:document;function Ym(e,t,n){var l=ia;if(l&&typeof t=="string"&&t){var a=Mt(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),Gm.has(a)||(Gm.add(a),e={rel:e,crossOrigin:n,href:t},l.querySelector(a)===null&&(t=l.createElement("link"),Ie(t,"link",e),qe(t),l.head.appendChild(t)))}}function Gg(e){xn.D(e),Ym("dns-prefetch",e,null)}function Yg(e,t){xn.C(e,t),Ym("preconnect",e,t)}function Vg(e,t,n){xn.L(e,t,n);var l=ia;if(l&&e&&t){var a='link[rel="preload"][as="'+Mt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+Mt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+Mt(n.imageSizes)+'"]')):a+='[href="'+Mt(e)+'"]';var i=a;switch(t){case"style":i=ua(e);break;case"script":i=oa(e)}if(!(Ot.has(i)||(e=P({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Ot.set(i,e),l.querySelector(a)!==null||t==="style"&&l.querySelector(ei(i))||t==="script"&&l.querySelector(ti(i))))){var u=l.createElement("link");Ie(u,"link",e),t==="style"&&(u[gi]=!0,u.onload=u.onerror=function(){er(u)}),qe(u),l.head.appendChild(u)}}}function Qg(e,t){xn.m(e,t);var n=ia;if(n&&e){var l=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+Mt(l)+'"][href="'+Mt(e)+'"]',i=a;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=oa(e)}if(!Ot.has(i)&&(e=P({rel:"modulepreload",href:e},t),Ot.set(i,e),n.querySelector(a)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(ti(i)))return}l=n.createElement("link"),Ie(l,"link",e),qe(l),n.head.appendChild(l)}}}function Xg(e,t,n){xn.S(e,t,n);var l=ia;if(l&&e){var a=zl(l).hoistableStyles,i=ua(e);t=t||"default";var u=a.get(i);if(!u){var c={loading:0,preload:null};if(u=l.querySelector(ei(i)))c.loading=5;else{e=P({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Ot.get(i))&&hs(e,n);var f=u=l.createElement("link");qe(f),Ie(f,"link",e),f._p=new Promise(function(x,S){f.onload=x,f.onerror=S}),f.addEventListener("load",function(){c.loading|=1}),f.addEventListener("error",function(){c.loading|=2}),c.loading|=4,Cu(u,t,l)}u={type:"stylesheet",instance:u,count:1,state:c},a.set(i,u)}}}function $g(e,t){xn.X(e,t);var n=ia;if(n&&e){var l=zl(n).hoistableScripts,a=oa(e),i=l.get(a);i||(i=n.querySelector(ti(a)),i||(e=P({src:e,async:!0},t),(t=Ot.get(a))&&ps(e,t),i=n.createElement("script"),qe(i),Ie(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(a,i))}}function Zg(e,t){xn.M(e,t);var n=ia;if(n&&e){var l=zl(n).hoistableScripts,a=oa(e),i=l.get(a);i||(i=n.querySelector(ti(a)),i||(e=P({src:e,async:!0,type:"module"},t),(t=Ot.get(a))&&ps(e,t),i=n.createElement("script"),qe(i),Ie(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(a,i))}}function Vm(e,t,n,l){var a=(a=bn.current)?Pa(a):null;if(!a)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=ua(n.href),t=zl(a).hoistableStyles,l=t.get(n),l||(l={type:"style",instance:null,count:0,state:null},t.set(n,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=ua(n.href);var i=zl(a).hoistableStyles,u=i.get(e);if(u||(a=a.ownerDocument||a,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,u),(i=a.querySelector(ei(e)))?i._p||(u.instance=i,u.state.loading=5):(i=Ot.get(e),i||(i={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ot.set(e,i)),Kg(a,e,i,u.state))),t&&l===null)throw Error(r(528,""));return u}if(t&&l!==null)throw Error(r(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=oa(n),t=zl(a).hoistableScripts,l=t.get(n),l||(l={type:"script",instance:null,count:0,state:null},t.set(n,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function ua(e){return'href="'+Mt(e)+'"'}function ei(e){return'link[rel="stylesheet"]['+e+"]"}function Qm(e){return P({},e,{"data-precedence":e.precedence,precedence:null})}function Kg(e,t,n,l){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[gi]!==!0){l.loading=1;return}}else t=e.createElement("link"),t[gi]=!0,t.onload=t.onerror=er.bind(null,t),Ie(t,"link",n),qe(t),e.head.appendChild(t);l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2})}function oa(e){return'[src="'+Mt(e)+'"]'}function ti(e){return"script[async]"+e}function Xm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+Mt(n.href)+'"]');if(l)return t.instance=l,qe(l),l;var a=P({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),qe(l),Ie(l,"style",a),Cu(l,n.precedence,e),t.instance=l;case"stylesheet":a=ua(n.href);var i=e.querySelector(ei(a));if(i)return t.state.loading|=4,t.instance=i,qe(i),i;l=Qm(n),(a=Ot.get(a))&&hs(l,a),i=(e.ownerDocument||e).createElement("link"),qe(i);var u=i;return u._p=new Promise(function(c,f){u.onload=c,u.onerror=f}),Ie(i,"link",l),t.state.loading|=4,Cu(i,n.precedence,e),t.instance=i;case"script":return i=oa(n.src),(a=e.querySelector(ti(i)))?(t.instance=a,qe(a),a):(l=n,(a=Ot.get(i))&&(l=P({},n),ps(l,a)),e=e.ownerDocument||e,a=e.createElement("script"),qe(a),Ie(a,"link",l),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(r(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,Cu(l,n.precedence,e));return t.instance}function Cu(e,t,n){for(var l=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=l.length?l[l.length-1]:null,i=a,u=0;u<l.length;u++){var c=l[u];if(c.dataset.precedence===t)i=c;else if(i!==a)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function hs(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function ps(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var ju=null;function $m(e,t,n){if(ju===null){var l=new Map,a=ju=new Map;a.set(n,l)}else a=ju,l=a.get(n),l||(l=new Map,a.set(n,l));if(l.has(e))return l;for(l.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var i=n[a];if(!(i[ga]||i[Qe]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(t)||"";u=e+u;var c=l.get(u);c?c.push(i):l.set(u,[i])}}return l}function gs(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Ig(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Zm(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Km(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Im(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Jm(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Im(t),e.suspenseyImages.push(t)),e=Wg.bind(e),t.decode().then(e,e))}function Jg(e,t,n,l){if(n.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var a=ua(l.href),i=t.querySelector(ei(a));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=ni.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=i,qe(i);return}i=t.ownerDocument||t,l=Qm(l),(a=Ot.get(a))&&hs(l,a),i=i.createElement("link"),qe(i);var u=i;u._p=new Promise(function(c,f){u.onload=c,u.onerror=f}),Ie(i,"link",l),n.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=ni.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Eu=0;function Fg(e,t){return e.stylesheets&&e.count===0&&Au(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var l=setTimeout(function(){if(e.stylesheets&&Au(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&Eu===0&&(Eu=62500*pg());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Au(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>Eu?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(a)}}:null}function Fm(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Au(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function ni(){this.count--,Fm(this)}function Wg(){this.imgCount--,Fm(this)}var wu=null;function Au(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,wu=new Map,t.forEach(Pg,e),wu=null,ni.call(e))}function Pg(e,t){if(!(t.state.loading&4)){var n=wu.get(e);if(n)var l=n.get(null);else{n=new Map,wu.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<a.length;i++){var u=a[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(n.set(u.dataset.precedence,u),l=u)}l&&n.set(null,l)}a=t.instance,u=a.getAttribute("data-precedence"),i=n.get(u)||l,i===l&&n.set(null,a),n.set(u,a),this.count++,l=ni.bind(this),a.addEventListener("load",l),a.addEventListener("error",l),i?i.parentNode.insertBefore(a,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var ca={$$typeof:ke,Provider:null,Consumer:null,_currentValue:nn,_currentValue2:nn,_threadCount:0};function ey(e,t,n,l,a,i,u,c,f){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Iu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Iu(0),this.hiddenUpdates=Iu(null),this.identifierPrefix=l,this.onUncaughtError=a,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=f,this.transitionTypes=null,this.incompleteTransitions=new Map}function Wm(e,t,n,l,a,i,u,c,f,x,S,z){return e=new ey(e,t,n,u,f,x,S,z,c),t=1,i===!0&&(t|=24),i=it(3,null,null,t),e.current=i,i.stateNode=e,t=Ao(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:l,isDehydrated:n,cache:t},Ro(i),e}function Pm(e){return e?(e=Bl,e):Bl}function e0(e,t,n,l,a,i){a=Pm(a),l.context===null?l.context=a:l.pendingContext=a,l=An(t),l.payload={element:n},i=i===void 0?null:i,i!==null&&(l.callback=i),n=_n(e,l,t),n!==null&&(st(n,e,t),Oa(n,e,t))}function t0(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ys(e,t){t0(e,t),(e=e.alternate)&&t0(e,t)}function n0(e){if(e.tag===13||e.tag===31){var t=nl(e,67108864);t!==null&&st(t,e,67108864),ys(e,67108864)}}function l0(e){if(e.tag===13||e.tag===31){var t=bt();t=Ju(t);var n=nl(e,t);n!==null&&st(n,e,t),ys(e,t)}}var sa=!0;function ty(e,t,n,l){var a=k.T;k.T=null;var i=K.p;try{K.p=2,xs(e,t,n,l)}finally{K.p=i,k.T=a}}function ny(e,t,n,l){var a=k.T;k.T=null;var i=K.p;try{K.p=8,xs(e,t,n,l)}finally{K.p=i,k.T=a}}function xs(e,t,n,l){if(sa){var a=vs(l);if(a===null)Pc(e,t,l,_u,n),i0(e,l);else if(ay(a,e,t,n,l))l.stopPropagation();else if(i0(e,l),t&4&&-1<ly.indexOf(e)){for(;a!==null;){var i=Tl(a);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=Fn(i.pendingLanes);if(u!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var f=1<<31-mt(u);c.entanglements[1]|=f,u&=~f}en(i),(pe&6)===0&&(yu=ft()+500,Ia(0))}}break;case 31:case 13:c=nl(i,2),c!==null&&st(c,i,2),bu(),ys(i,2)}if(i=vs(l),i===null&&Pc(e,t,l,_u,n),i===a)break;a=i}a!==null&&l.stopPropagation()}else Pc(e,t,l,null,n)}}function vs(e){return e=lo(e),bs(e)}var _u=null;function bs(e){if(_u=null,e=Wn(e),e!==null){var t=j(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=Y(t),e!==null)return e;e=null}else if(n===31){if(e=J(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return _u=e,null}function a0(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ph()){case Ys:return 2;case Vs:return 8;case fi:case gh:return 32;case Qs:return 268435456;default:return 32}default:return 32}}var Ss=!1,Qn=null,Xn=null,$n=null,li=new Map,ai=new Map,Zn=[],ly="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function i0(e,t){switch(e){case"focusin":case"focusout":Qn=null;break;case"dragenter":case"dragleave":Xn=null;break;case"mouseover":case"mouseout":$n=null;break;case"pointerover":case"pointerout":li.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ai.delete(t.pointerId)}}function ii(e,t,n,l,a,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:l,nativeEvent:i,targetContainers:[a]},t!==null&&(t=Tl(t),t!==null&&n0(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function ay(e,t,n,l,a){switch(t){case"focusin":return Qn=ii(Qn,e,t,n,l,a),!0;case"dragenter":return Xn=ii(Xn,e,t,n,l,a),!0;case"mouseover":return $n=ii($n,e,t,n,l,a),!0;case"pointerover":var i=a.pointerId;return li.set(i,ii(li.get(i)||null,e,t,n,l,a)),!0;case"gotpointercapture":return i=a.pointerId,ai.set(i,ii(ai.get(i)||null,e,t,n,l,a)),!0}return!1}function u0(e){var t=Wn(e.target);if(t!==null){var n=j(t);if(n!==null){if(t=n.tag,t===13){if(t=Y(n),t!==null){e.blockedOn=t,Fs(e.priority,function(){l0(n)});return}}else if(t===31){if(t=J(n),t!==null){e.blockedOn=t,Fs(e.priority,function(){l0(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ou(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=vs(e.nativeEvent);if(n===null){n=e.nativeEvent;var l=new n.constructor(n.type,n);no=l,n.target.dispatchEvent(l),no=null}else return t=Tl(n),t!==null&&n0(t),e.blockedOn=n,!1;t.shift()}return!0}function o0(e,t,n){Ou(e)&&n.delete(t)}function iy(){Ss=!1,Qn!==null&&Ou(Qn)&&(Qn=null),Xn!==null&&Ou(Xn)&&(Xn=null),$n!==null&&Ou($n)&&($n=null),li.forEach(o0),ai.forEach(o0)}function Bu(e,t){e.blockedOn===t&&(e.blockedOn=null,Ss||(Ss=!0,h.unstable_scheduleCallback(h.unstable_NormalPriority,iy)))}var Ru=null;function c0(e){Ru!==e&&(Ru=e,h.unstable_scheduleCallback(h.unstable_NormalPriority,function(){Ru===e&&(Ru=null);for(var t=0;t<e.length;t+=3){var n=e[t],l=e[t+1],a=e[t+2];if(typeof l!="function"){if(bs(l||n)===null)continue;break}var i=Tl(n);i!==null&&(e.splice(t,3),t-=3,nc(i,{pending:!0,data:a,method:n.method,action:l},l,a))}}))}function ra(e){function t(f){return Bu(f,e)}Qn!==null&&Bu(Qn,e),Xn!==null&&Bu(Xn,e),$n!==null&&Bu($n,e),li.forEach(t),ai.forEach(t);for(var n=0;n<Zn.length;n++){var l=Zn[n];l.blockedOn===e&&(l.blockedOn=null)}for(;0<Zn.length&&(n=Zn[0],n.blockedOn===null);)u0(n),n.blockedOn===null&&Zn.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(l=0;l<n.length;l+=3){var a=n[l],i=n[l+1],u=a[at]||null;if(typeof i=="function")u||c0(n);else if(u){var c=null;if(i&&i.hasAttribute("formAction")){if(a=i,u=i[at]||null)c=u.formAction;else if(bs(a)!==null)continue}else c=u.action;typeof c=="function"?n[l+1]=c:(n.splice(l,3),l-=3),c0(n)}}}function s0(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return a=u})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),l||setTimeout(n,20)}function n(){if(!l&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function Ns(e){this._internalRoot=e}Uu.prototype.render=Ns.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(r(409));var n=t.current,l=bt();e0(n,l,e,t,null,null)},Uu.prototype.unmount=Ns.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;e0(e.current,2,null,e,null,null),bu(),t[Nl]=null}};function Uu(e){this._internalRoot=e}Uu.prototype.unstable_scheduleHydration=function(e){if(e){var t=Js();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Zn.length&&t!==0&&t<Zn[n].priority;n++);Zn.splice(n,0,e),n===0&&u0(e)}};var r0=M.version;if(r0!=="19.3.1")throw Error(r(527,r0,"19.3.1"));K.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=V(t),e=e!==null?E(e):null,e=e===null?null:e.stateNode,e};var uy={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:k,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Hu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hu.isDisabled&&Hu.supportsFiber)try{ma=Hu.inject(uy),dt=Hu}catch{}}return oi.createRoot=function(e,t){if(!D(e))throw Error(r(299));var n=!1,l="",a=Pf,i=ed,u=td;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),t=Wm(e,1,!1,null,null,n,l,null,a,i,u,s0),e[Nl]=t.current,Wc(e),new Ns(t)},oi.hydrateRoot=function(e,t,n){if(!D(e))throw Error(r(299));var l=!1,a="",i=Pf,u=ed,c=td,f=null;return n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(i=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(c=n.onRecoverableError),n.formState!==void 0&&(f=n.formState)),t=Wm(e,1,!0,t,n??null,l,a,f,i,u,c,s0),t.context=Pm(null),n=t.current,l=bt(),l=Ju(l),a=An(l),a.callback=null,_n(n,a,l),n=l,t.current.lanes=n,pa(t,n),en(t),e[Nl]=t.current,Wc(e),new Uu(t)},oi.version="19.3.1",oi}var b0;function gy(){if(b0)return Ms.exports;b0=1;function h(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(h)}catch(M){console.error(M)}}return h(),Ms.exports=py(),Ms.exports}var yy=gy();const xy=h=>(h.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function vy(h,M,s=[]){if(M==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:xy(h),size:24,node:M,...s.length>0?{aliases:s}:{}}}const by=h=>{let M="",s=!1;for(const r of h){if(r==="-"||r==="_"||r<=" "){s=M.length>0;continue}M.length===0?M+=r.toLowerCase():M+=s?r.toUpperCase():r,s=!1}return M},Sy=h=>{const M=by(h);return M.charAt(0).toUpperCase()+M.slice(1)},As=(...h)=>{const M=new Set;for(const s of h)if(typeof s=="string")for(const r of s.split(/\s+/))r&&M.add(r);return[...M].join(" ")},fa={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function Es(h){return h!=null}function Ny(h,M={}){var O,te;const s=M.attributeNames??{},r=Q=>s[Q]??Q,D=h.size??h.width??fa.width,j=h.size??h.height??fa.height,Y=((O=h.aliases)==null?void 0:O.filter(Q=>typeof Q=="string"&&Q.trim()!=="").map(Q=>`lucide-${Q}`))??[],J=[...h.name?[`lucide-${h.name}`]:[],...Y],H=((te=M.className)==null?void 0:te.split(" ").filter(Boolean))??[],V=M.includeDefaultClasses===!1?As(...H):As("lucide",...J,...H);let E=M.strokeWidth??fa["stroke-width"];if(M.absoluteStrokeWidth){const Q=Number(E)*Number(h.size??h.width??fa.width)/Number(M.size??M.width??fa.width);Number.isFinite(Q)&&(E=Q)}return["svg",{...Object.entries(fa).reduce((Q,[ne,B])=>(Q[r(ne)]=B,Q),{}),..."color"in M&&M.color&&{[r("stroke")]:M.color},..."size"in M&&Es(M.size)&&{[r("width")]:M.size,[r("height")]:M.size},..."width"in M&&Es(M.width)&&{[r("width")]:M.width},..."height"in M&&Es(M.height)&&{[r("height")]:M.height},[r("stroke-width")]:E,...V&&{[r("class")]:V},[r("viewBox")]:`0 0 ${D} ${j}`,...M.hasA11yProp===!1?{[r("aria-hidden")]:"true"}:{},..."attributes"in M&&M.attributes},h.node.map(Q=>{const[ne,B,N]=Q,w=M.nonScalingStroke?{[r("vector-effect")]:"non-scaling-stroke",...B}:B;return N?[ne,w,N]:[ne,w]})]}function Ty(h,M={}){return Ny(h,{...M,attributeNames:{...M.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const zy=h=>{if(h==null||typeof h!="object")return!1;for(const M in h)if(Object.prototype.hasOwnProperty.call(h,M)&&(M.startsWith("aria-")||M==="role"||M==="title")&&h[M]!=null)return!0;return!1},My=ie.createContext({}),Dy=()=>ie.useContext(My),Cy=ie.forwardRef(({color:h,size:M,width:s,height:r,strokeWidth:D,absoluteStrokeWidth:j,nonScalingStroke:Y,className:J="",children:H,iconNode:V=[],icon:E={node:V,aliases:[],size:24},...g},O)=>{const{size:te=24,strokeWidth:Q=2,absoluteStrokeWidth:ne=!1,nonScalingStroke:B=!1,color:N="currentColor",className:w=""}=Dy()??{},Ne=!!H||zy(g),[We,Nt,Pe=[]]=Ty(E,{color:h??N,width:s??M??te,height:r??M??te,strokeWidth:D??Q,absoluteStrokeWidth:j??ne,nonScalingStroke:Y??B,className:As(w,J),hasA11yProp:Ne,attributes:g});return ie.createElement(We,{ref:O,...Nt},[...Pe.map(([P,re])=>ie.createElement(P,re)),...Array.isArray(H)?H:[H]])});function ce(h,M=[],s=[]){const r=typeof h=="string"?vy(h,M,s):h,D=ie.forwardRef(({className:j,...Y},J)=>ie.createElement(Cy,{ref:J,icon:r,className:j,...Y}));return r.name&&(D.displayName=Sy(r.name)),D}const S0={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};S0.node;const jy=ce(S0),N0={name:"bell",size:24,node:[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]]};N0.node;const Ey=ce(N0),T0={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};T0.node;const ku=ce(T0),z0={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};z0.node;const wy=ce(z0),M0={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};M0.node;const _s=ce(M0),D0={name:"circle-check",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16 9-5.5 5.5L8 12",key:"xofnsj"}]],aliases:["check-circle-2"]};D0.node;const Ay=ce(D0),C0={name:"cloud-upload",size:24,node:[["path",{d:"M12 13v8",key:"1l5pq0"}],["path",{d:"M5 16.75A7 7 0 1115.71 9h1.79a4.5 4.5 0 011.5 8.742",key:"3yx0o9"}],["path",{d:"m9 16 3-3 3 3",key:"1idcnm"}]],aliases:["upload-cloud"]};C0.node;const _y=ce(C0),j0={name:"code-xml",size:24,node:[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],aliases:["code-2"]};j0.node;const Oy=ce(j0),E0={name:"contrast",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 18a6 6 0 0 0 0-12v12z",key:"j4l70d"}]]};E0.node;const By=ce(E0),w0={name:"copy",size:24,node:[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]};w0.node;const qu=ce(w0),A0={name:"cpu",size:24,node:[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]]};A0.node;const Ry=ce(A0),_0={name:"eye-off",size:24,node:[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]};_0.node;const Uy=ce(_0),O0={name:"eye",size:24,node:[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};O0.node;const B0=ce(O0),R0={name:"folder-open",size:24,node:[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]};R0.node;const Hy=ce(R0),U0={name:"image",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]};U0.node;const ky=ce(U0),H0={name:"key-round",size:24,node:[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]]};H0.node;const k0=ce(H0),q0={name:"layers",size:24,node:[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],aliases:["layers-3"]};q0.node;const qy=ce(q0),L0={name:"lock",size:24,node:[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]};L0.node;const Ly=ce(L0),G0={name:"mail",size:24,node:[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]]};G0.node;const Gy=ce(G0),Y0={name:"maximize-2",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]]};Y0.node;const Yy=ce(Y0),V0={name:"monitor",size:24,node:[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]};V0.node;const Us=ce(V0),Q0={name:"moon",size:24,node:[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]]};Q0.node;const Hs=ce(Q0),X0={name:"refresh-cw",size:24,node:[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]};X0.node;const $0=ce(X0),Z0={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]]};Z0.node;const K0=ce(Z0),I0={name:"send",size:24,node:[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]};I0.node;const Vy=ce(I0),J0={name:"shield-check",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]};J0.node;const Qy=ce(J0),F0={name:"shopping-cart",size:24,node:[["path",{d:"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18",key:"uebgi3"}],["path",{d:"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25",key:"1j7c9p"}],["circle",{cx:"18",cy:"20",r:"2",key:"t9985n"}],["circle",{cx:"8",cy:"20",r:"2",key:"ckkr5m"}]]};F0.node;const Xy=ce(F0),W0={name:"sliders-horizontal",size:24,node:[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]]};W0.node;const $y=ce(W0),P0={name:"smartphone",size:24,node:[["rect",{x:"6",y:"2",width:"12",height:"20",rx:"2",ry:"2",key:"681lq1"}],["path",{d:"M12 18h.01",key:"mhygvu"}]]};P0.node;const ks=ce(P0),eh={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};eh.node;const th=ce(eh),nh={name:"sun",size:24,node:[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]};nh.node;const qs=ce(nh),lh={name:"tablet",size:24,node:[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",ry:"2",key:"76otgf"}],["line",{x1:"12",x2:"12.01",y1:"18",y2:"18",key:"1dp563"}]]};lh.node;const ah=ce(lh),ih={name:"trending-up",size:24,node:[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]]};ih.node;const Zy=ce(ih),uh={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};uh.node;const oh=ce(uh),ch={name:"zap",size:24,node:[["path",{d:"M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z",key:"1v7up4"}]]};ch.node;const Ky=ce(ch),sh=[{id:"inputs",name:"Inputs & Forms",count:240,batchStart:1,batchEnd:12,description:"Accessible inputs, OTP fields, media library pickers, dropzones, and multi-step controls.",iconName:"FormInput",archetypes:["Floating Label Input","OTP Verification Field","Media Gallery Dialog & Picker","File Dropzone Upload","Dual Range Slider","Multi-Tag Chip Input","Currency & Crypto Swap Input","Date Range Picker","Color Swatch Picker","Credit Card Checkout Input","Phone Country Input","Password Strength Meter","Inline Editable Field","Rich Text Mini-Toolbar","Mention Autocomplete Input","Schedule Time Slot Picker","Toggle Switch Card","Segmented Radio Pill","Stepper Quantity Counter","API Key Masked Input","Command Search Bar","Dimension-Locked Dropzone","Multi-File Upload Queue","Markdown Live Editor"]},{id:"buttons",name:"Buttons & Actions",count:200,batchStart:13,batchEnd:22,description:"Micro-interaction buttons, split dropdown triggers, async loaders, and floating action bars.",iconName:"MousePointerClick",archetypes:["Primary CTA Button","Split Action Dropdown","Async Loading Button","Copy to Clipboard Pill","Floating Action Trigger","Social OAuth Button","Keyboard Shortcut Button","Magnetic Shine Button","Destructive Hold Button","Toggle Bookmark Button","Icon Morph Action","Multi-Action Button Group","Voice Record Trigger","Download Progress Button","Theme Switcher Pill","Gradient Border Button","3D Tactile Push Button","Badge Counter Action","Slide-to-Confirm Button","Command Launcher Button"]},{id:"navigation",name:"Navigation & Menus",count:200,batchStart:23,batchEnd:32,description:"Responsive top navbars, collapsible sidebars, mobile bottom docks, and command palettes.",iconName:"Compass",archetypes:["Responsive Top Navbar","Collapsible App Sidebar","Mobile Bottom Tab Bar","Breadcrumb Trail","Mega Menu Popover","Cursor Pagination Bar","Command Palette (⌘K)","Multi-Step Wizard Header","Vertical Settings Tabs","Floating MacOS Dock","Contextual Action Bar","Workspace Switcher Menu","Notification Bell Menu","Anchor Table of Contents","Filter Pill Sub-Navbar","Split Dual-Tier Header","Collapsible Tree Sidebar","Quick Jump Floating Pill","Keyboard Tab Switcher","Mobile Drawer Menu"]},{id:"cards",name:"Cards & Containers",count:200,batchStart:33,batchEnd:42,description:"Bento grid cells, SaaS pricing cards, user profile headers, and interactive media containers.",iconName:"LayoutGrid",archetypes:["Bento Feature Cell","SaaS Tier Pricing Card","Developer Profile Card","Article Preview Card","Customer Testimonial Card","Remote Job Listing Card","Live Event Ticket Card","KPI Metric Summary Card","Interactive Audio/Video Card","Project Milestone Card","Integration App Card","Changelog Release Card","Team Member Bio Card","Digital Asset Vault Card","Collapsible Accordion Card","Tour Package Media Card","Hover Reveal Case Card","Split Comparison Card","Downloadable Resource Card","Status Incident Card"]},{id:"data-display",name:"Data Display & Tables",count:200,batchStart:43,batchEnd:52,description:"Sortable data tables, kanban lanes, VS Code tree explorers, activity timelines, and code diffs.",iconName:"Table2",archetypes:["Sortable Enterprise Table","Kanban Task Column","Git Commit Timeline","Key-Value Description List","VS Code File Tree Explorer","Feature Comparison Matrix","Real-Time Audit Log","Syntax Code Block","Interactive JSON Inspector","Monthly Schedule Grid","Leaderboard Ranking List","API Endpoint Reference","Diff Viewer Block","Environment Variable Table","Webhook Delivery Log","Expandable Row Data Grid","Virtual Log Streamer","Tag Matrix Directory","Permission Role Matrix","Database Schema Card"]},{id:"charts",name:"Charts & Micro-Viz",count:160,batchStart:53,batchEnd:60,description:"SVG sparklines, radial gauges, contribution heatmaps, usage quotas, and funnel metrics.",iconName:"BarChart3",archetypes:["Revenue Area Sparkline","KPI Delta Stat Card","Circular Quota Ring","Stacked Bar Breakdown","Latency Gauge Meter","Contribution Heatmap Grid","Conversion Funnel Bar","Storage Usage Bar","Live Ticker Tape","Multi-Axis Radar Widget","Uptime Status Strip","Cohort Retention Matrix","Real-Time RPS Histogram","Donut Allocation Card","Goal Milestone Progress","Cpu & Memory Spark Strip"]},{id:"overlays",name:"Overlays & Modals",count:160,batchStart:61,batchEnd:68,description:"Confirmation dialogs, slide-over drawers, stacked toasts, context menus, and mobile sheets.",iconName:"Layers",archetypes:["Glass Modal Dialog","Slide-Over Detail Drawer","Stacked Toast Notification","Rich Profile Popover","Keyboard Shortcut Tooltip","System Announcement Banner","Destructive Confirm Modal","Right-Click Context Menu","Mobile Pull Bottom Sheet","Feature Spotlight Tour","Cookie Consent Floating Bar","Share Link Dialog","Feedback Emoji Popover","Fullscreen Media Gallery Dialog","Command Action Sheet","Inline Rename Popover"]},{id:"marketing",name:"Hero & Marketing",count:200,batchStart:69,batchEnd:78,description:"High-converting SaaS heroes, bento grids, social proof clouds, FAQs, and newsletter footers.",iconName:"Sparkles",archetypes:["SaaS Split Hero Section","3-Column Feature Grid","Bento Product Showcase","Trusted Logo Cloud","Interactive FAQ Accordion","Gradient CTA Banner","Newsletter Capture Box","Multi-Column Mega Footer","Plan Comparison Section","Founder Quote Spotlight","Stats Counter Banner","Video Demo Showcase","Integration Ecosystem Ring","Customer Story Carousel","Launch Countdown Hero","Interactive ROI Calculator","Developer CLI Hero","Open-Source GitHub Banner","Case Study Metric Strip","Sticky Announcement Bar"]},{id:"auth",name:"Auth & Onboarding",count:120,batchStart:79,batchEnd:84,description:"Passkey logins, split sign-up screens, 2FA TOTP prompts, and workspace onboarding checklists.",iconName:"ShieldCheck",archetypes:["Passkey & OAuth Login","Split Screen Sign-Up","2FA Authenticator Prompt","Magic Link Sent View","Workspace Organization Picker","Onboarding Progress Checklist","Role & Permission Selector","Invite Team Members Modal","Session Device Manager","API Token Generator Card","Password Reset Flow","SSO Domain Discovery"]},{id:"ecommerce",name:"E-Commerce UI",count:120,batchStart:85,batchEnd:90,description:"Slide-out shopping carts, variant swatches, order tracking timelines, and verified review cards.",iconName:"ShoppingBag",archetypes:["Slide-Over Shopping Cart","Product Quick-View Card","Color & Size Swatch Picker","Order Summary Checkout","Shipment Tracking Timeline","Verified Review Breakdown","Flash Promo Countdown Bar","Saved Wishlist Grid","Bundle Discount Card","Tour Booking Date & Guest Box","Currency Selector Pill","One-Click Upsell Card"]},{id:"ai-chat",name:"AI & Chat Interfaces",count:120,batchStart:91,batchEnd:96,description:"Multimodal prompt composers, streaming markdown bubbles, model switchers, and reasoning traces.",iconName:"Bot",archetypes:["Multimodal Prompt Composer","Streaming Response Bubble","LLM Model Switcher Pill","Source Citation Chip List","Token & Cost Meter","Chain-of-Thought Accordion","Voice Waveform Visualizer","Agent Tool Call Card","Diff Patch Apply Card","Prompt Template Gallery","Context Window Usage Bar","AI Artifact Split Preview"]},{id:"feedback-states",name:"Empty & Skeleton States",count:80,batchStart:97,batchEnd:100,description:"Zero-data illustrations, shimmer loading skeletons, 404 recovery blocks, and permission locks.",iconName:"Loader",archetypes:["Zero-Data Empty State","Shimmer Card Skeleton","404 Diagnostic Recovery","Scheduled Maintenance Card","RBAC Permission Locked View","Offline Reconnect Banner","Rate Limit Quota Exceeded","First-Run Setup Guide"]}],rh=[{id:"v1",label:"Obsidian Glass",badge:"Glassmorphism",styleTone:"glass"},{id:"v2",label:"Minimal Studio",badge:"Ultra Clean",styleTone:"minimal"},{id:"v3",label:"Precision Border",badge:"1px Hairline",styleTone:"bordered"},{id:"v4",label:"Soft Elevated",badge:"Layered Shadow",styleTone:"elevated"},{id:"v5",label:"Aurora Mesh",badge:"Gradient Accent",styleTone:"gradient"},{id:"v6",label:"Neo-Brutalist",badge:"High Contrast",styleTone:"brutalist"},{id:"v7",label:"Tactile Matte",badge:"Soft Surface",styleTone:"soft"},{id:"v8",label:"Cyber Pulse",badge:"Glow Ring",styleTone:"neon"},{id:"v9",label:"Dual Split",badge:"Two-Tone Layout",styleTone:"split"},{id:"v10",label:"Micro-Interactive",badge:"Stateful Motion",styleTone:"interactive"}],Os=(()=>{const h=[];let M=1;for(const s of sh)s.archetypes.forEach((r,D)=>{rh.forEach((j,Y)=>{const J=String(M).padStart(4,"0"),H=Math.ceil(M/20),V=(M-1)%20+1,E=`${s.id}-${r.toLowerCase().replace(/[^a-z0-9]+/g,"-")}-${j.id}`;h.push({id:E,codeId:`NV-${J}`,numericId:M,batchNumber:H,batchSlot:V,name:`${r} — ${j.label}`,category:s.id,categoryName:s.name,archetype:r,archetypeIndex:D,variant:j,variantIndex:Y,description:`Batch #${H} (${V}/20) • Production-ready ${r.toLowerCase()} with ${j.label} (${j.badge}) styling, dark/light mode, and responsive container breakpoints.`,tags:[`batch-${H}`,s.name.split(" ")[0].toLowerCase(),j.styleTone,j.badge.toLowerCase(),"responsive","dark-mode"],responsiveFeatures:["Stacks vertically under 420px mobile container","Touch-friendly 44px hit targets on mobile","Adaptive typography & horizontal overflow protection"],a11yNotes:"WAI-ARIA compliant roles, keyboard focus-visible rings, and AA/AAA contrast ratios."}),M++})});return h})(),Iy=Array.from({length:100},(h,M)=>{const s=M+1,r=(s-1)*20+1,D=s*20,j=Os[r-1],Y=Os[D-1];return{batchNumber:s,codeRange:`NV-${String(r).padStart(4,"0")} – NV-${String(D).padStart(4,"0")}`,title:`Batch ${String(s).padStart(3,"0")}: ${(j==null?void 0:j.archetype)??""} & ${(Y==null?void 0:Y.archetype)??""}`,category:(j==null?void 0:j.category)??"inputs",categoryName:(j==null?void 0:j.categoryName)??"Inputs & Forms",handcraftedReady:s===1}}),Jy=({component:h,settings:M})=>{const s=Lu(h,M),r=h.batchSlot,[D,j]=ie.useState(""),[Y,J]=ie.useState(!1),[H,V]=ie.useState(!1),[E,g]=ie.useState(["4","8","2","9","",""]),[O,te]=ie.useState(4),[Q,ne]=ie.useState(!1),B=(N,w)=>{const Ne=w.replace(/[^0-9A-Za-z]/g,"").slice(-1).toUpperCase(),We=[...E];We[N]=Ne,g(We),Ne&&N<5&&te(N+1)};switch(r){case 1:return o.jsxs("div",{className:"w-full space-y-2",children:[o.jsxs("div",{className:"relative",children:[o.jsx("input",{type:"email",value:D,onFocus:()=>J(!0),onBlur:()=>J(!1),onChange:N=>j(N.target.value),placeholder:" ",className:`peer w-full px-3.5 pt-5 pb-2 text-xs border ${s.inputBg} ${s.buttonRadius} focus:outline-none focus:ring-2 ${s.accentRing}`}),o.jsx("label",{className:`absolute left-3.5 transition-all pointer-events-none ${Y||D?`top-1.5 text-[10px] font-semibold ${s.accentText}`:`top-3 text-xs ${s.textMuted}`}`,children:"Work Email Address"}),o.jsx(Gy,{className:`w-4 h-4 absolute right-3.5 top-3.5 ${Y?s.accentText:s.textMuted}`})]}),o.jsxs("div",{className:"flex justify-between text-[10px]",children:[o.jsx("span",{className:s.textMuted,children:"NV-0001 • Glass Floating Label"}),o.jsx("span",{className:D.includes("@")?"text-emerald-400":s.textMuted,children:D.includes("@")?"✓ Valid domain":"Enter @company.com"})]})]});case 2:return o.jsxs("div",{className:"w-full space-y-2",children:[o.jsxs("div",{className:"relative border-b-2 border-zinc-700 focus-within:border-indigo-500 transition-colors pt-3 pb-1",children:[o.jsx("span",{className:`block text-[10px] uppercase tracking-wider font-semibold ${s.accentText}`,children:"Full Legal Name"}),o.jsx("input",{type:"text",value:D,onChange:N=>j(N.target.value),placeholder:"Nimuthu Sipsara",className:`w-full bg-transparent text-xs py-1 focus:outline-none ${s.textPrimary}`})]}),o.jsx("p",{className:`text-[10px] ${s.textMuted}`,children:"NV-0002 • Minimal Bottom-Border Studio Input"})]});case 3:return o.jsx("div",{className:"w-full space-y-2 pt-1",children:o.jsxs("div",{className:"relative",children:[o.jsx("span",{className:`absolute -top-2 left-3 px-1.5 text-[10px] font-medium ${s.cardBg} ${s.accentText} border ${s.surfaceSubtle} rounded`,children:"Project Slug"}),o.jsxs("div",{className:`flex items-center border ${s.inputBg} ${s.buttonRadius} overflow-hidden`,children:[o.jsx("span",{className:`px-2.5 py-2 text-xs font-mono border-r ${s.surfaceSubtle} ${s.textMuted}`,children:"nvault.dev/"}),o.jsx("input",{type:"text",value:D,onChange:N=>j(N.target.value.toLowerCase().replace(/[^a-z0-9-]/g,"")),placeholder:"my-design-system",className:"flex-1 px-2.5 py-2 text-xs font-mono bg-transparent focus:outline-none"})]})]})});case 4:return o.jsxs("div",{className:"w-full space-y-2",children:[o.jsxs("div",{className:"relative",children:[o.jsx(Ly,{className:`w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 ${s.textMuted}`}),o.jsx("input",{type:H?"text":"password",value:D||"NvAULT#2026!",onChange:N=>j(N.target.value),className:`w-full pl-9 pr-9 py-2.5 text-xs border shadow-inner ${s.inputBg} ${s.buttonRadius} focus:outline-none`}),o.jsx("button",{type:"button",onClick:()=>V(!H),className:`absolute right-3 top-1/2 -translate-y-1/2 ${s.textMuted} hover:${s.textPrimary} cursor-pointer`,children:H?o.jsx(Uy,{className:"w-3.5 h-3.5"}):o.jsx(B0,{className:"w-3.5 h-3.5"})})]}),o.jsxs("div",{className:"flex items-center gap-1",children:[[1,2,3,4].map(N=>o.jsx("div",{className:`h-1 flex-1 rounded-full ${N<=3?s.accentBg:"bg-zinc-700"}`},N)),o.jsx("span",{className:"text-[10px] font-mono text-emerald-400 ml-1",children:"Strong"})]})]});case 5:return o.jsx("div",{className:"w-full space-y-2",children:o.jsx("div",{className:"p-[1.5px] rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400",children:o.jsxs("div",{className:`flex items-center justify-between px-3 py-2 rounded-[10px] ${s.cardBg}`,children:[o.jsxs("div",{className:"flex-1",children:[o.jsx("div",{className:"text-[10px] font-semibold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent",children:"AI Prompt Seed"}),o.jsx("input",{type:"text",value:D,onChange:N=>j(N.target.value),placeholder:"Generate glassmorphic dashboard...",className:`w-full text-xs bg-transparent focus:outline-none ${s.textPrimary}`})]}),o.jsx(th,{className:"w-4 h-4 text-cyan-400 shrink-0"})]})})});case 6:return o.jsxs("div",{className:"w-full space-y-1.5",children:[o.jsx("label",{className:`block text-[11px] font-black uppercase tracking-wider ${s.textPrimary}`,children:"06 // Brutalist Handle"}),o.jsxs("div",{className:"flex border-2 border-zinc-100 shadow-[3px_3px_0px_0px_#6366f1]",children:[o.jsx("span",{className:"px-2.5 py-2 bg-indigo-600 text-white font-mono font-bold text-xs",children:"@"}),o.jsx("input",{type:"text",value:D,onChange:N=>j(N.target.value),placeholder:"NIMUTHU_DEV",className:"w-full px-3 py-2 text-xs font-mono font-bold bg-zinc-950 text-white focus:outline-none"})]})]});case 7:return o.jsx("div",{className:"w-full space-y-2",children:o.jsxs("div",{className:`flex items-center gap-2 px-4 py-2 rounded-full border ${s.surfaceSubtle} shadow-inner`,children:[o.jsx("span",{className:`text-[11px] font-semibold shrink-0 ${s.textSecondary}`,children:" Tag:"}),o.jsx("input",{type:"text",value:D,onChange:N=>j(N.target.value),placeholder:"react-19-tailwind-v4",className:`w-full text-xs bg-transparent focus:outline-none ${s.textPrimary}`}),D&&o.jsx("button",{onClick:()=>j(""),className:"text-zinc-400 hover:text-white cursor-pointer",children:o.jsx(oh,{className:"w-3.5 h-3.5"})})]})});case 8:return o.jsx("div",{className:"w-full space-y-1.5",children:o.jsxs("div",{className:`flex items-center justify-between px-3 py-2 border ${s.accentBorder} ${s.buttonRadius} bg-zinc-950/90 shadow-md`,children:[o.jsxs("div",{children:[o.jsx("div",{className:`text-[10px] font-mono ${s.accentText}`,children:"WEBHOOK_ENDPOINT_URL"}),o.jsx("input",{type:"url",value:D||"https://api.nvault.dev/v1/hooks",onChange:N=>j(N.target.value),className:"w-full text-xs font-mono text-zinc-100 bg-transparent focus:outline-none"})]}),o.jsx("span",{className:"px-2 py-0.5 text-[10px] font-mono rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",children:"200 OK"})]})});case 9:return o.jsxs("div",{className:"w-full space-y-1.5",children:[o.jsx("label",{className:`block text-[11px] font-medium ${s.textSecondary}`,children:"SMS Recovery Number"}),o.jsxs("div",{className:`flex items-stretch border ${s.inputBg} ${s.buttonRadius} overflow-hidden`,children:[o.jsxs("select",{"aria-label":"Country code",className:`px-2.5 text-xs font-mono border-r ${s.surfaceSubtle} bg-transparent focus:outline-none`,children:[o.jsx("option",{children:"🇱🇰 +94"}),o.jsx("option",{children:"🇺🇸 +1"}),o.jsx("option",{children:"🇬🇧 +44"})]}),o.jsx("input",{type:"tel",value:D,onChange:N=>j(N.target.value),placeholder:"77 123 4567",className:"flex-1 px-3 py-2 text-xs font-mono bg-transparent focus:outline-none"})]})]});case 10:return o.jsxs("div",{className:"w-full space-y-1.5",children:[o.jsxs("div",{className:"flex justify-between text-[11px]",children:[o.jsx("span",{className:`font-medium ${s.textPrimary}`,children:"Bio Headline"}),o.jsxs("span",{className:"font-mono text-[10px] text-indigo-400",children:[D.length,"/40"]})]}),o.jsxs("div",{className:"relative flex items-center",children:[o.jsx("input",{type:"text",maxLength:40,value:D,onChange:N=>j(N.target.value),placeholder:"Staff UI Engineer building NvAULT...",className:`w-full pl-3 pr-16 py-2 text-xs border ${s.inputBg} ${s.buttonRadius} focus:outline-none`}),o.jsx("button",{type:"button",onClick:()=>ne(!Q),className:`absolute right-1.5 px-2.5 py-1 text-[10px] font-semibold text-white ${s.accentBg} ${s.buttonRadius} cursor-pointer`,children:Q?"Saved ✓":"Save"})]})]});case 11:return o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:"flex items-center justify-between text-xs",children:[o.jsx("span",{className:`font-semibold ${s.textPrimary}`,children:"6-Digit Authenticator"}),o.jsx("span",{className:`font-mono text-[11px] ${s.accentText}`,children:"00:29s"})]}),o.jsx("div",{className:"grid grid-cols-6 gap-1.5",children:E.map((N,w)=>o.jsx("input",{type:"text",maxLength:1,value:N,onFocus:()=>te(w),onChange:Ne=>B(w,Ne.target.value),"aria-label":`OTP digit ${w+1}`,className:`h-9 text-center font-mono text-sm font-bold border ${O===w?`${s.accentBorder} ring-2 ${s.accentRing}`:s.inputBg} ${s.buttonRadius} focus:outline-none`},w))})]});case 12:return o.jsxs("div",{className:"w-full space-y-2",children:[o.jsx("div",{className:"text-[11px] text-center font-medium opacity-80",children:"Enter 3-3 Security Code sent to your email"}),o.jsxs("div",{className:"flex items-center justify-center gap-1.5",children:[E.slice(0,3).map((N,w)=>o.jsx("input",{type:"text",maxLength:1,value:N,onChange:Ne=>B(w,Ne.target.value),"aria-label":`First group digit ${w+1}`,className:`w-8 h-9 text-center font-mono text-xs font-bold border-b-2 bg-transparent ${s.textPrimary} border-zinc-600 focus:border-indigo-500 focus:outline-none`},w)),o.jsx("span",{className:"px-1 font-mono text-zinc-500",children:"—"}),E.slice(3,6).map((N,w)=>o.jsx("input",{type:"text",maxLength:1,value:N,onChange:Ne=>B(w+3,Ne.target.value),"aria-label":`Second group digit ${w+1}`,className:`w-8 h-9 text-center font-mono text-xs font-bold border-b-2 bg-transparent ${s.textPrimary} border-zinc-600 focus:border-indigo-500 focus:outline-none`},w+3))]})]});case 13:return o.jsxs("div",{className:"w-full space-y-2",children:[o.jsxs("div",{className:"flex items-center justify-between text-xs",children:[o.jsxs("span",{className:"flex items-center gap-1.5 font-semibold",children:[o.jsx(k0,{className:`w-3.5 h-3.5 ${s.accentText}`})," Vault PIN"]}),o.jsx("button",{type:"button",onClick:()=>V(!H),className:"text-[11px] text-indigo-400 hover:underline cursor-pointer",children:H?"Mask PIN":"Show PIN"})]}),o.jsx("div",{className:"grid grid-cols-4 gap-2",children:E.slice(0,4).map((N,w)=>o.jsx("div",{onClick:()=>B(w,String((Number(N)+1)%10)),className:`h-10 flex items-center justify-center font-mono text-sm font-bold border ${s.inputBg} ${s.buttonRadius} cursor-pointer`,children:H?N||"0":"•"},w))})]});case 14:return o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("span",{className:"text-xs font-semibold",children:"Auto-Verify TOTP"}),o.jsxs("span",{className:"px-2 py-0.5 text-[10px] rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1",children:[o.jsx(ku,{className:"w-3 h-3"})," Verified"]})]}),o.jsx("div",{className:"grid grid-cols-6 gap-1",children:["4","8","2","9","1","7"].map((N,w)=>o.jsx("div",{className:`h-8 flex items-center justify-center font-mono text-xs font-bold border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 ${s.buttonRadius}`,children:N},w))})]});case 15:return o.jsxs("div",{className:"w-full space-y-2",children:[o.jsx("div",{className:"text-[11px] font-semibold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent",children:"Hardware YubiKey / Backup Code"}),o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsx("input",{type:"text",value:D||"NVLT-9482-X79B",onChange:N=>j(N.target.value.toUpperCase()),className:`flex-1 px-3 py-2 text-xs font-mono tracking-widest border ${s.inputBg} ${s.buttonRadius}`}),o.jsx("button",{type:"button",onClick:()=>ne(!Q),className:`px-3 py-2 text-xs font-semibold text-white ${s.accentBg} ${s.buttonRadius} cursor-pointer`,children:Q?"OK":"Verify"})]})]});case 16:return o.jsxs("div",{className:"w-full space-y-2",children:[o.jsx("div",{className:"text-[10px] font-mono font-black uppercase",children:"16 // ENTER ACCESS TOKEN"}),o.jsx("div",{className:"grid grid-cols-5 gap-1.5",children:["N","V","7","7","X"].map((N,w)=>o.jsx("div",{className:"h-9 flex items-center justify-center font-mono text-xs font-black bg-zinc-950 text-white border-2 border-white shadow-[2px_2px_0px_0px_#6366f1]",children:N},w))})]});case 17:return o.jsxs("div",{className:"w-full space-y-2",children:[o.jsx("div",{className:"grid grid-cols-6 gap-1.5",children:E.map((N,w)=>o.jsx("input",{type:"text",maxLength:1,value:N,onChange:Ne=>B(w,Ne.target.value),"aria-label":`SMS code digit ${w+1}`,className:`h-8 text-center font-mono text-xs border ${s.surfaceSubtle} ${s.buttonRadius}`},w))}),o.jsxs("div",{className:"flex items-center justify-between text-[11px]",children:[o.jsx("span",{className:s.textMuted,children:"Didn't receive SMS?"}),o.jsxs("button",{type:"button",onClick:()=>g(["5","1","9","0","3","8"]),className:`font-semibold flex items-center gap-1 ${s.accentText} cursor-pointer`,children:[o.jsx($0,{className:"w-3 h-3"})," Auto-Fill Demo Code"]})]})]});case 18:return o.jsxs("div",{className:"w-full flex items-center gap-3",children:[o.jsx("div",{className:"w-12 h-12 rounded-lg border border-indigo-500/40 bg-zinc-950 p-1.5 grid grid-cols-3 gap-0.5 shrink-0",children:[1,0,1,0,1,0,1,1,1].map((N,w)=>o.jsx("div",{className:N?"bg-indigo-400 rounded-[1px]":"bg-transparent"},w))}),o.jsxs("div",{className:"flex-1 space-y-1.5",children:[o.jsx("div",{className:"text-[11px] font-semibold",children:"Scan QR or enter 6-digit token"}),o.jsx("input",{type:"text",maxLength:6,value:D||"482910",onChange:N=>j(N.target.value),className:`w-full px-2.5 py-1 text-xs font-mono tracking-[0.35em] border ${s.inputBg} ${s.buttonRadius}`})]})]});case 19:return o.jsxs("div",{className:"w-full space-y-2",children:[o.jsxs("div",{className:"flex items-center justify-between text-[11px]",children:[o.jsx("span",{className:s.textSecondary,children:"nimuthu@nvault.dev"}),o.jsx("span",{className:"text-emerald-400 font-mono",children:"Code Sent ✓"})]}),o.jsxs("div",{className:"flex items-center gap-1.5",children:[E.slice(0,4).map((N,w)=>o.jsx("input",{type:"text",maxLength:1,value:N,onChange:Ne=>B(w,Ne.target.value),"aria-label":`Inline code digit ${w+1}`,className:`w-9 h-9 text-center font-mono text-xs font-bold border ${s.inputBg} ${s.buttonRadius}`},w)),o.jsx("button",{type:"button",onClick:()=>ne(!Q),className:`flex-1 h-9 text-xs font-semibold text-white ${s.accentBg} ${s.buttonRadius} cursor-pointer`,children:Q?"Unlocked ✓":"Unlock"})]})]});case 20:default:return o.jsxs("div",{className:"w-full space-y-2",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("span",{className:"text-xs font-semibold",children:"One-Click Clipboard OTP"}),o.jsxs("button",{type:"button",onClick:()=>{g(["9","2","4","7","3","1"]),ne(!0)},className:`px-2 py-0.5 text-[10px] font-mono border ${s.accentSoft} ${s.buttonRadius} flex items-center gap-1 cursor-pointer`,children:[o.jsx(qu,{className:"w-2.5 h-2.5"})," Paste 924731"]})]}),o.jsx("div",{className:"grid grid-cols-6 gap-1.5",children:E.map((N,w)=>o.jsx("div",{className:`h-8 flex items-center justify-center font-mono text-xs font-bold border ${Q?"border-emerald-500/50 text-emerald-300":s.inputBg} ${s.buttonRadius}`,children:N||"–"},w))})]})}};function Fy(h,M,s){const r=Lu(h,M),D=`Nv${h.codeId.replace("-","")}_${h.archetype.replace(/[^a-zA-Z0-9]/g,"")}`,j=s==="tsx";return h.batchSlot<=10?`import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Sparkles, Check } from 'lucide-react';

/**
 * ${h.codeId} — ${h.name} (Batch #001, Slot ${h.batchSlot}/20)
 * Theme: ${M.theme} | Viewport: ${M.viewport} | Accent: ${M.accent}
 */
export function ${D}() {
  const [value, setValue] = useState${j?"<string>":""}('');
  const [focused, setFocused] = useState${j?"<boolean>":""}(false);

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
            ${h.name}
          </label>
        </div>
        <div className="flex justify-between text-[10px] ${r.textMuted}">
          <span>${h.codeId} • ${h.variant.badge}</span>
          <span>{value.length} chars</span>
        </div>
      </div>
    </div>
  );
}
`:`import React, { useState } from 'react';
import { ShieldCheck, RefreshCw, Check } from 'lucide-react';

/**
 * ${h.codeId} — ${h.name} (Batch #001, Slot ${h.batchSlot}/20)
 * Handcrafted 6-Digit OTP Verification Component
 */
export function ${D}() {
  const [otp, setOtp] = useState${j?"<string[]>":""}(['4', '8', '2', '9', '', '']);
  const [activeIdx, setActiveIdx] = useState${j?"<number>":""}(4);

  const handleChange = (index${j?": number":""}, raw${j?": string":""}) => {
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
          <span className="font-semibold ${r.textPrimary}">${h.name}</span>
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
`}const Wy=`import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
`,Py=`import { useState, useEffect } from "react";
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
`,ex={indigo:{bg:"bg-indigo-600",hover:"hover:bg-indigo-500",text:"text-indigo-500",softDark:"bg-indigo-500/15 text-indigo-300 border-indigo-500/30",softLight:"bg-indigo-50 text-indigo-700 border-indigo-200",ring:"focus:ring-indigo-500/30",border:"border-indigo-500"},emerald:{bg:"bg-emerald-600",hover:"hover:bg-emerald-500",text:"text-emerald-500",softDark:"bg-emerald-500/15 text-emerald-300 border-emerald-500/30",softLight:"bg-emerald-50 text-emerald-700 border-emerald-200",ring:"focus:ring-emerald-500/30",border:"border-emerald-500"},rose:{bg:"bg-rose-600",hover:"hover:bg-rose-500",text:"text-rose-500",softDark:"bg-rose-500/15 text-rose-300 border-rose-500/30",softLight:"bg-rose-50 text-rose-700 border-rose-200",ring:"focus:ring-rose-500/30",border:"border-rose-500"},amber:{bg:"bg-amber-600",hover:"hover:bg-amber-500",text:"text-amber-500",softDark:"bg-amber-500/15 text-amber-300 border-amber-500/30",softLight:"bg-amber-50 text-amber-800 border-amber-200",ring:"focus:ring-amber-500/30",border:"border-amber-500"},violet:{bg:"bg-violet-600",hover:"hover:bg-violet-500",text:"text-violet-500",softDark:"bg-violet-500/15 text-violet-300 border-violet-500/30",softLight:"bg-violet-50 text-violet-700 border-violet-200",ring:"focus:ring-violet-500/30",border:"border-violet-500"},cyan:{bg:"bg-cyan-600",hover:"hover:bg-cyan-500",text:"text-cyan-500",softDark:"bg-cyan-500/15 text-cyan-300 border-cyan-500/30",softLight:"bg-cyan-50 text-cyan-700 border-cyan-200",ring:"focus:ring-cyan-500/30",border:"border-cyan-500"}},tx={none:{card:"rounded-none",btn:"rounded-none"},md:{card:"rounded-lg",btn:"rounded-md"},xl:{card:"rounded-2xl",btn:"rounded-xl"},full:{card:"rounded-3xl",btn:"rounded-full"}},nx={compact:{pad:"p-3.5",gap:"gap-2.5"},default:{pad:"p-5",gap:"gap-4"},spacious:{pad:"p-7",gap:"gap-6"}};function Lu(h,M){const s=M.theme==="light",r=M.theme==="contrast",D=ex[M.accent],j=tx[M.radius],Y=nx[M.density],J=h.variant.styleTone;let H=s?"bg-white":r?"bg-black":"bg-zinc-900/90",V=s?"border border-zinc-200/90":r?"border-2 border-white":"border border-zinc-800";return J==="glass"?(H=s?"bg-white/80 backdrop-blur-md shadow-sm":"bg-zinc-900/65 backdrop-blur-md",V=s?"border border-zinc-200/70":"border border-white/10"):J==="elevated"?H=s?"bg-white shadow-xl shadow-zinc-200/70":"bg-zinc-900 shadow-2xl shadow-black/70":J==="brutalist"?V=s?"border-2 border-zinc-900 shadow-[4px_4px_0px_0px_#18181b]":"border-2 border-zinc-100 shadow-[4px_4px_0px_0px_#f4f4f5]":J==="neon"?V=`border ${D.border} shadow-lg`:J==="minimal"&&(V=s?"border border-transparent":"border border-zinc-800/40"),{stageBg:s?"nv-preview-light bg-zinc-100/90 text-zinc-900":r?"nv-preview-contrast bg-black text-white":"nv-preview-dark bg-zinc-950 text-zinc-100",cardBg:H,cardBorder:V,textPrimary:s?"text-zinc-900":"text-zinc-100",textSecondary:s?"text-zinc-600":"text-zinc-300",textMuted:s?"text-zinc-400":"text-zinc-500",surfaceSubtle:s?"bg-zinc-100/80 border-zinc-200/80":"bg-zinc-800/60 border-zinc-700/60",inputBg:s?"bg-white border-zinc-300 text-zinc-900 placeholder:text-zinc-400":"bg-zinc-950/90 border-zinc-800 text-zinc-100 placeholder:text-zinc-500",accentBg:D.bg,accentHover:D.hover,accentText:D.text,accentSoft:s?D.softLight:D.softDark,accentRing:D.ring,accentBorder:D.border,radiusClass:j.card,buttonRadius:j.btn,padClass:Y.pad,gapClass:Y.gap}}function Bs(h,M,s){if(h.batchNumber===1)return Fy(h,M,s);if(h.archetype.includes("Media Gallery"))return h.variantIndex%2===0?Wy:Py;const r=Lu(h,M),D=h.name.replace(/[^a-zA-Z0-9]/g,""),j=s==="tsx",Y=j?"({ className = '' }: { className?: string })":"({ className = '' })";return`import React, { useState } from 'react';

/**
 * NvAULT Component: ${h.codeId} — ${h.name}
 * Category: ${h.categoryName} | Variant: ${h.variant.badge}
 * Pre-configured Settings:
 * - Theme: ${M.theme}
 * - Responsive: Mobile-first + Container Query ready (@container)
 * - Accent: ${M.accent} | Radius: ${M.radius} | Density: ${M.density}
 */
export function ${D}${Y} {
  const [active, setActive] = useState${j?"<boolean>":""}(false);

  return (
    <div className={\`@container w-full ${r.stageBg} p-4 \${className}\`}>
      <div className="mx-auto w-full max-w-xl ${r.cardBg} ${r.cardBorder} ${r.radiusClass} ${r.padClass} transition-all duration-200">
        <div className="flex flex-col @sm:flex-row @sm:items-center justify-between ${r.gapClass}">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium border ${r.accentSoft} ${r.buttonRadius}">
              <span>${h.codeId}</span>
              <span>•</span>
              <span>${h.variant.badge}</span>
            </div>
            <h3 className="text-base font-semibold tracking-tight ${r.textPrimary}">
              ${h.archetype}
            </h3>
            <p className="text-xs ${r.textSecondary}">
              ${h.description}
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
`}const fh=({component:h,settings:M})=>{const s=Lu(h,M),[r,D]=ie.useState(!1),[j,Y]=ie.useState(42),[J,H]=ie.useState(""),[V,E]=ie.useState(0),[g,O]=ie.useState(68),te=M.viewport==="mobile",Q=h.archetypeIndex%5,ne=()=>{if(h.batchNumber===1)return o.jsx(Jy,{component:h,settings:M});if(h.archetype.includes("Media Gallery"))return o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:"flex items-center justify-between text-xs",children:[o.jsxs("span",{className:`font-semibold flex items-center gap-1.5 ${s.textPrimary}`,children:[o.jsx(ky,{className:"w-3.5 h-3.5 text-[#1b74ff]"}),h.archetype]}),o.jsx("span",{className:"px-1.5 py-0.5 text-[10px] font-mono rounded bg-[#1b74ff]/15 text-[#1b74ff]",children:"1200 × 800 px"})]}),o.jsxs("div",{className:"grid grid-cols-3 gap-1.5",children:[o.jsxs("div",{onClick:()=>E(0),className:`aspect-[3/2] rounded-lg border ${s.surfaceSubtle} flex flex-col items-center justify-center gap-1 cursor-pointer`,children:[o.jsx(Hy,{className:"w-5 h-5 text-[#1b74ff]"}),o.jsx("span",{className:"text-[10px] font-medium",children:"Folders (4)"})]}),[{id:1,label:"hero-1200x800.jpg",fit:!0},{id:2,label:"banner-1920.jpg",fit:!1}].map((B,N)=>o.jsxs("div",{onClick:()=>E(N+1),className:`relative aspect-[3/2] rounded-lg border overflow-hidden cursor-pointer flex flex-col justify-end p-1.5 ${V===N+1?"border-[#1b74ff] ring-2 ring-[#1b74ff]/30":s.surfaceSubtle} ${B.fit?"":"opacity-50"}`,children:[o.jsx("span",{className:`absolute top-1 left-1 px-1 py-0.2 rounded text-[9px] font-mono ${B.fit?"bg-emerald-500/20 text-emerald-300":"bg-rose-600 text-white"}`,children:B.fit?"1200×800":"1920×600"}),o.jsx("span",{className:"text-[10px] truncate font-mono",children:B.label})]},B.id))]}),o.jsxs("div",{className:"flex items-center justify-between pt-1 text-[11px]",children:[o.jsx("span",{className:s.textMuted,children:"4 folders · 18 files"}),o.jsx("button",{type:"button",onClick:()=>D(!r),className:"px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#1b74ff] text-white cursor-pointer",children:r?"Inserted ✓":"Insert Media"})]})]});switch(h.category){case"inputs":return Q===0?o.jsxs("div",{className:"w-full space-y-3",children:[o.jsx("label",{className:`block text-xs font-medium ${s.textSecondary}`,children:h.archetype}),o.jsxs("div",{className:"relative flex items-center",children:[o.jsx(K0,{className:`w-4 h-4 absolute left-3 ${s.textMuted}`}),o.jsx("input",{type:"text",value:J,onChange:B=>H(B.target.value),placeholder:`Type to test ${h.variant.label.toLowerCase()}...`,className:`w-full pl-9 pr-16 py-2 text-xs border ${s.inputBg} ${s.buttonRadius} focus:outline-none focus:ring-2 ${s.accentRing}`}),o.jsx("span",{className:`absolute right-2.5 px-1.5 py-0.5 text-[10px] font-mono border ${s.surfaceSubtle} ${s.textMuted} rounded`,children:"⌘K"})]}),o.jsxs("div",{className:"flex items-center justify-between text-[11px]",children:[o.jsxs("span",{className:s.textMuted,children:["Variant: ",h.variant.badge]}),o.jsxs("span",{className:s.accentText,children:[J.length,"/64 chars"]})]})]}):Q===1?o.jsxs("div",{className:"w-full space-y-3",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("span",{className:`text-xs font-medium ${s.textPrimary}`,children:"6-Digit Security Code"}),o.jsx("span",{className:`text-[11px] ${s.accentText}`,children:"00:45s"})]}),o.jsx("div",{className:"grid grid-cols-6 gap-1.5",children:["4","8","2","9","•",""].map((B,N)=>o.jsx("div",{className:`h-9 flex items-center justify-center font-mono text-sm font-semibold border ${N===4?`${s.accentBorder} ring-2 ${s.accentRing}`:s.inputBg} ${s.buttonRadius}`,children:B},N))})]}):Q===2?o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:"flex justify-between text-xs",children:[o.jsx("span",{className:s.textSecondary,children:h.archetype}),o.jsxs("span",{className:`font-mono font-semibold ${s.accentText}`,children:[g,"%"]})]}),o.jsx("input",{type:"range",min:0,max:100,value:g,onChange:B=>O(Number(B.target.value)),className:"w-full accent-indigo-500 cursor-pointer"}),o.jsxs("div",{className:"flex justify-between text-[10px] font-mono opacity-60",children:[o.jsx("span",{children:"0%"}),o.jsx("span",{children:"50%"}),o.jsx("span",{children:"100%"})]})]}):Q===3?o.jsxs("div",{onClick:()=>D(!r),className:`w-full border-2 border-dashed ${s.surfaceSubtle} ${s.radiusClass} p-4 text-center cursor-pointer transition hover:opacity-90`,children:[o.jsx(_y,{className:`w-6 h-6 mx-auto mb-1.5 ${s.accentText}`}),o.jsx("p",{className:`text-xs font-medium ${s.textPrimary}`,children:r?"nvault-schema.json staged (14 KB)":"Drop React files or click to browse"}),o.jsx("p",{className:`text-[11px] ${s.textMuted}`,children:"SVG, PNG, JSON up to 25MB"})]}):o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("span",{className:`text-xs font-medium ${s.textPrimary}`,children:h.archetype}),o.jsx("button",{type:"button",onClick:()=>D(!r),className:`w-10 h-5 flex items-center rounded-full p-0.5 transition-colors cursor-pointer ${r?s.accentBg:"bg-zinc-600/50"}`,children:o.jsx("div",{className:`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${r?"translate-x-5":"translate-x-0"}`})})]}),o.jsx("div",{className:"flex flex-wrap gap-1.5",children:["React 19","Tailwind v4","A11y"].map(B=>o.jsx("span",{className:`px-2 py-0.5 text-[11px] font-medium border ${s.accentSoft} ${s.buttonRadius}`,children:B},B))})]});case"buttons":return o.jsxs("div",{className:"w-full flex flex-wrap items-center justify-between gap-2.5",children:[o.jsxs("button",{type:"button",onClick:()=>{D(!r),Y(B=>B+1)},className:`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white ${s.accentBg} ${s.accentHover} ${s.buttonRadius} shadow-sm transition-all active:scale-95 cursor-pointer`,children:[o.jsx(Ky,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:r?"Executed":h.archetype}),o.jsx("span",{className:"px-1.5 py-0.2 bg-black/25 rounded text-[10px] font-mono",children:j})]}),o.jsx("div",{className:"inline-flex items-center",children:o.jsxs("button",{type:"button",onClick:()=>D(!r),className:`px-3 py-2 text-xs font-medium border ${s.surfaceSubtle} ${s.textPrimary} ${s.buttonRadius} hover:opacity-80 cursor-pointer flex items-center gap-1.5`,children:[r?o.jsx(ku,{className:"w-3.5 h-3.5 text-emerald-400"}):o.jsx(qu,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:r?"Copied":"Trigger"})]})})]});case"navigation":{const B=te?["Home","Vault","Config"]:["Overview","Components","Tokens","Deploy"];return o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:`flex items-center justify-between p-1.5 border ${s.surfaceSubtle} ${s.buttonRadius}`,children:[o.jsx("div",{className:"flex items-center gap-1 overflow-x-auto",children:B.map((N,w)=>o.jsx("button",{type:"button",onClick:()=>E(w),className:`px-2.5 py-1 text-xs font-medium transition cursor-pointer ${s.buttonRadius} ${V===w?`${s.accentBg} text-white shadow-xs`:`${s.textSecondary} hover:opacity-80`}`,children:N},N))}),o.jsx("span",{className:`hidden sm:inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 ${s.accentSoft} border ${s.buttonRadius}`,children:"v4.2"})]}),o.jsxs("div",{className:`flex items-center gap-1.5 text-[11px] ${s.textMuted}`,children:[o.jsx("span",{children:"NvAULT"}),o.jsx(_s,{className:"w-3 h-3"}),o.jsx("span",{children:h.categoryName}),o.jsx(_s,{className:"w-3 h-3"}),o.jsx("span",{className:s.textPrimary,children:B[V]})]})]})}case"cards":return o.jsxs("div",{className:"w-full space-y-3",children:[o.jsxs("div",{className:"flex items-start justify-between gap-2",children:[o.jsxs("div",{className:"flex items-center gap-2.5",children:[o.jsx("div",{className:`w-9 h-9 flex items-center justify-center ${s.accentBg} text-white ${s.buttonRadius} font-bold text-xs shrink-0`,children:"NV"}),o.jsxs("div",{children:[o.jsx("h4",{className:`text-xs font-semibold ${s.textPrimary}`,children:h.archetype}),o.jsxs("p",{className:`text-[11px] ${s.textMuted}`,children:[h.variant.label," Edition"]})]})]}),o.jsx("span",{className:`px-2 py-0.5 text-[10px] font-medium border ${s.accentSoft} ${s.buttonRadius}`,children:h.variant.badge})]}),o.jsx("p",{className:`text-xs leading-relaxed ${s.textSecondary}`,children:"Adaptive layout card responds seamlessly to mobile (375px), tablet, and desktop containers."}),o.jsxs("div",{className:"flex items-center justify-between pt-1 border-t border-zinc-500/15 text-[11px]",children:[o.jsx("span",{className:s.textMuted,children:"Updated 2m ago"}),o.jsxs("button",{type:"button",onClick:()=>D(!r),className:`font-medium inline-flex items-center gap-1 ${s.accentText} cursor-pointer`,children:[o.jsx("span",{children:r?"Bookmarked ★":"Inspect"}),o.jsx(jy,{className:"w-3 h-3"})]})]})]});case"data-display":{const B=[{id:"NV-01",metric:"Bundle Size",val:"1.8 kB",status:"Optimal"},{id:"NV-02",metric:"A11y Score",val:"100%",status:"Verified"}];return o.jsxs("div",{className:"w-full overflow-hidden",children:[o.jsxs("div",{className:"flex items-center justify-between mb-2",children:[o.jsx("span",{className:`text-xs font-semibold ${s.textPrimary}`,children:h.archetype}),o.jsx("span",{className:`text-[10px] font-mono ${s.textMuted}`,children:"2 of 1,500 rows"})]}),o.jsx("div",{className:`border ${s.surfaceSubtle} ${s.buttonRadius} divide-y divide-zinc-500/15 text-xs`,children:B.map(N=>o.jsxs("div",{className:"flex items-center justify-between px-3 py-2",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:`font-mono text-[10px] ${s.textMuted}`,children:N.id}),o.jsx("span",{className:`font-medium ${s.textPrimary}`,children:N.metric})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"font-mono text-[11px]",children:N.val}),o.jsx("span",{className:`px-1.5 py-0.5 text-[10px] border ${s.accentSoft} rounded`,children:N.status})]})]},N.id))})]})}case"charts":{const B=[42,68,55,89,74,96,82];return o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:"flex items-baseline justify-between",children:[o.jsxs("div",{children:[o.jsx("span",{className:`text-[11px] ${s.textMuted}`,children:h.archetype}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:`text-lg font-bold tracking-tight ${s.textPrimary}`,children:"98.4%"}),o.jsxs("span",{className:"text-[11px] font-medium text-emerald-400 flex items-center",children:[o.jsx(Zy,{className:"w-3 h-3 mr-0.5"})," +14.2%"]})]})]}),o.jsx("span",{className:`text-[10px] font-mono px-2 py-0.5 border ${s.accentSoft} ${s.buttonRadius}`,children:"LIVE"})]}),o.jsx("div",{className:"h-14 flex items-end gap-1.5 pt-2",children:B.map((N,w)=>o.jsx("div",{onClick:()=>E(w),style:{height:`${N}%`},className:`flex-1 ${s.buttonRadius} transition-all cursor-pointer ${w===V||w===B.length-2?s.accentBg:"bg-zinc-500/25 hover:bg-zinc-500/40"}`},w))})]})}case"overlays":return o.jsx("div",{className:"w-full space-y-2.5",children:o.jsxs("div",{className:`flex items-start justify-between gap-3 p-3 border ${s.surfaceSubtle} ${s.buttonRadius}`,children:[o.jsxs("div",{className:"flex items-start gap-2.5",children:[o.jsx(Ey,{className:`w-4 h-4 mt-0.5 shrink-0 ${s.accentText}`}),o.jsxs("div",{children:[o.jsx("h5",{className:`text-xs font-semibold ${s.textPrimary}`,children:h.archetype}),o.jsx("p",{className:`text-[11px] ${s.textSecondary}`,children:"Instant theme & viewport synchronization enabled."})]})]}),o.jsx("button",{type:"button",onClick:()=>D(!r),className:`px-2.5 py-1 text-[11px] font-semibold text-white ${s.accentBg} ${s.buttonRadius} shrink-0 cursor-pointer`,children:r?"Dismissed":"Confirm"})]})});case"marketing":return o.jsxs("div",{className:"w-full text-center space-y-2.5 py-1",children:[o.jsxs("span",{className:`inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-semibold border ${s.accentSoft} rounded-full`,children:[o.jsx(th,{className:"w-3 h-3"})," ",h.variant.badge]}),o.jsx("h4",{className:`text-sm font-bold tracking-tight ${s.textPrimary}`,children:h.archetype}),o.jsx("p",{className:`text-[11px] max-w-xs mx-auto ${s.textSecondary}`,children:"Ship accessible React components 10× faster with zero lock-in."}),o.jsxs("div",{className:`flex ${te?"flex-col":"flex-row"} items-center justify-center gap-2 pt-1`,children:[o.jsx("button",{type:"button",onClick:()=>D(!r),className:`w-full sm:w-auto px-3.5 py-1.5 text-xs font-semibold text-white ${s.accentBg} ${s.buttonRadius} cursor-pointer`,children:"Get Started Free"}),o.jsx("button",{type:"button",className:`w-full sm:w-auto px-3 py-1.5 text-xs font-medium border ${s.surfaceSubtle} ${s.buttonRadius}`,children:"Live Demo"})]})]});case"auth":return o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx(Qy,{className:`w-4 h-4 ${s.accentText}`}),o.jsx("span",{className:`text-xs font-semibold ${s.textPrimary}`,children:h.archetype})]}),o.jsx("span",{className:`text-[10px] font-mono ${s.textMuted}`,children:"SSO / Passkey"})]}),o.jsx("input",{type:"email",placeholder:"developer@nvault.dev",className:`w-full px-3 py-1.5 text-xs border ${s.inputBg} ${s.buttonRadius}`}),o.jsxs("button",{type:"button",onClick:()=>D(!r),className:`w-full py-1.5 text-xs font-semibold text-white ${s.accentBg} ${s.buttonRadius} flex items-center justify-center gap-1.5 cursor-pointer`,children:[o.jsx(k0,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:r?"Authenticated ✓":"Continue with Passkey"})]})]});case"ecommerce":return o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsxs("div",{children:[o.jsx("span",{className:`text-[10px] uppercase tracking-wider font-semibold ${s.accentText}`,children:"In Stock"}),o.jsx("h4",{className:`text-xs font-bold ${s.textPrimary}`,children:h.archetype})]}),o.jsx("span",{className:`text-sm font-extrabold font-mono ${s.textPrimary}`,children:"$49.00"})]}),o.jsxs("div",{className:"flex items-center justify-between gap-2 pt-1",children:[o.jsx("div",{className:"flex items-center gap-1.5",children:["bg-indigo-500","bg-emerald-500","bg-rose-500"].map((B,N)=>o.jsx("button",{type:"button",onClick:()=>E(N),className:`w-4 h-4 rounded-full ${B} ${V===N?"ring-2 ring-offset-1 ring-white":"opacity-60"} cursor-pointer`},B))}),o.jsxs("button",{type:"button",onClick:()=>D(!r),className:`px-3 py-1.5 text-xs font-semibold text-white ${s.accentBg} ${s.buttonRadius} inline-flex items-center gap-1.5 cursor-pointer`,children:[o.jsx(Xy,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:r?"Added":"Add to Bag"})]})]})]});case"ai-chat":return o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:`p-2.5 border ${s.surfaceSubtle} ${s.buttonRadius} text-xs space-y-1`,children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsxs("span",{className:`text-[10px] font-semibold ${s.accentText} flex items-center gap-1`,children:[o.jsx(Ry,{className:"w-3 h-3"})," NvAULT AI Agent"]}),o.jsx("span",{className:`text-[10px] font-mono ${s.textMuted}`,children:"142 tok/s"})]}),o.jsxs("p",{className:`text-[11px] ${s.textSecondary}`,children:["Generated responsive ",h.archetype.toLowerCase()," with dark/light tokens."]})]}),o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsx("input",{type:"text",placeholder:"Ask AI to refine variant...",className:`flex-1 px-2.5 py-1.5 text-xs border ${s.inputBg} ${s.buttonRadius}`}),o.jsx("button",{type:"button",onClick:()=>D(!r),className:`p-1.5 text-white ${s.accentBg} ${s.buttonRadius} cursor-pointer`,children:o.jsx(Vy,{className:"w-3.5 h-3.5"})})]})]});case"feedback-states":default:return o.jsxs("div",{className:"w-full text-center py-2 space-y-2",children:[o.jsx("div",{className:`w-8 h-8 mx-auto flex items-center justify-center border ${s.accentSoft} ${s.buttonRadius}`,children:o.jsx(qy,{className:"w-4 h-4"})}),o.jsxs("div",{children:[o.jsx("h5",{className:`text-xs font-semibold ${s.textPrimary}`,children:h.archetype}),o.jsx("p",{className:`text-[11px] ${s.textMuted}`,children:"Ready for zero-data or skeleton fallback"})]}),o.jsxs("button",{type:"button",onClick:()=>D(!r),className:`px-3 py-1 text-[11px] font-medium border ${s.surfaceSubtle} ${s.buttonRadius} inline-flex items-center gap-1 cursor-pointer`,children:[o.jsx($0,{className:`w-3 h-3 ${r?"animate-spin":""}`}),o.jsx("span",{children:r?"Reloading...":"Retry Action"})]})]})}};return o.jsx("div",{className:`w-full ${s.stageBg} p-3.5 transition-colors duration-200 flex items-center justify-center min-h-[190px]`,children:o.jsx("div",{className:`w-full transition-all duration-300 ${M.viewport==="mobile"?"max-w-[320px]":M.viewport==="tablet"?"max-w-[520px]":"max-w-full"}`,children:o.jsx("div",{className:`w-full ${s.cardBg} ${s.cardBorder} ${s.radiusClass} ${s.padClass} transition-all`,children:ne()})})})},lx=({component:h,globalSettings:M,onInspect:s})=>{const[r,D]=ie.useState(null),[j,Y]=ie.useState(null),[J,H]=ie.useState(!1),[V,E]=ie.useState(!1),g={...M,theme:r??M.theme,viewport:j??M.viewport},O=g.theme==="light",te=g.viewport==="mobile",Q=()=>{const ne=Bs(h,g,"tsx");navigator.clipboard.writeText(ne),E(!0),setTimeout(()=>E(!1),1500)};return o.jsxs("div",{className:"group flex flex-col rounded-xl border border-zinc-800/70 bg-zinc-900/40 hover:border-zinc-700 transition-colors overflow-hidden",children:[o.jsxs("div",{className:"flex items-center justify-between gap-2 px-3.5 py-2 border-b border-zinc-800/60",children:[o.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[o.jsx("span",{className:"text-[11px] font-mono text-zinc-500 shrink-0",children:h.codeId}),o.jsx("h3",{className:"text-xs font-medium text-zinc-200 truncate",title:h.name,children:h.archetype})]}),o.jsxs("div",{className:"flex items-center gap-1 shrink-0",children:[o.jsx("button",{type:"button",onClick:()=>D(O?"dark":"light"),title:O?"Switch card to Dark":"Switch card to Light",className:"p-1.5 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/80 transition cursor-pointer",children:O?o.jsx(qs,{className:"w-3.5 h-3.5 text-amber-400"}):o.jsx(Hs,{className:"w-3.5 h-3.5"})}),o.jsx("button",{type:"button",onClick:()=>Y(te?"desktop":"mobile"),title:te?"Switch to Desktop width":"Switch to Mobile (375px)",className:`p-1.5 rounded-md transition cursor-pointer ${te?"text-indigo-400 bg-indigo-500/10":"text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/80"}`,children:te?o.jsx(ks,{className:"w-3.5 h-3.5"}):o.jsx(Us,{className:"w-3.5 h-3.5"})}),o.jsx("button",{type:"button",onClick:()=>H(!J),title:J?"Show Preview":"View React Code",className:`p-1.5 rounded-md transition cursor-pointer ${J?"text-indigo-400 bg-indigo-500/10":"text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/80"}`,children:J?o.jsx(B0,{className:"w-3.5 h-3.5"}):o.jsx(Oy,{className:"w-3.5 h-3.5"})}),o.jsxs("button",{type:"button",onClick:Q,title:"Copy TSX Code",className:"px-2 py-1 rounded-md text-[11px] font-medium text-zinc-300 hover:text-white hover:bg-zinc-800 flex items-center gap-1 transition cursor-pointer",children:[V?o.jsx(ku,{className:"w-3 h-3 text-emerald-400"}):o.jsx(qu,{className:"w-3 h-3"}),o.jsx("span",{children:V?"Copied":"Copy"})]}),o.jsx("button",{type:"button",onClick:()=>s(h,g),title:"Customize in Workbench",className:"p-1.5 rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800/80 transition cursor-pointer",children:o.jsx(Yy,{className:"w-3 h-3"})})]})]}),o.jsx("div",{className:"relative flex-1 flex flex-col justify-center overflow-hidden",children:J?o.jsx("div",{className:"bg-zinc-950 p-3.5 h-[190px] overflow-auto text-[11px] font-mono text-zinc-300 leading-relaxed",children:o.jsx("pre",{className:"whitespace-pre-wrap",children:Bs(h,g,"tsx")})}):o.jsx(fh,{component:h,settings:g})})]})},ax=["indigo","emerald","rose","amber","violet","cyan"],ix=["none","md","xl","full"],ux=["compact","default","spacious"],ox=({component:h,initialSettings:M,onClose:s})=>{if(!h)return null;const[r,D]=ie.useState(M),[j,Y]=ie.useState("tsx"),[J,H]=ie.useState(!1),V=Bs(h,r,j),E=()=>{navigator.clipboard.writeText(V),H(!0),setTimeout(()=>H(!1),1800)};return o.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto",children:o.jsxs("div",{className:"relative w-full max-w-5xl rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl overflow-hidden my-8",children:[o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-zinc-800 bg-zinc-900/50",children:[o.jsxs("div",{className:"flex items-center gap-3",children:[o.jsx("span",{className:"px-2.5 py-1 text-xs font-mono font-bold rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",children:h.codeId}),o.jsxs("div",{children:[o.jsx("h2",{className:"text-base font-bold text-white",children:h.name}),o.jsxs("p",{className:"text-xs text-zinc-400",children:[h.categoryName," • ",h.variant.badge," Preset"]})]})]}),o.jsx("button",{type:"button",onClick:s,className:"p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 cursor-pointer",children:o.jsx(oh,{className:"w-5 h-5"})})]}),o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 px-6 py-3 border-b border-zinc-800 bg-zinc-900/30 text-xs",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"text-zinc-400 font-medium",children:"Mode:"}),o.jsx("div",{className:"flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5",children:["light","dark","contrast"].map(g=>o.jsxs("button",{type:"button",onClick:()=>D({...r,theme:g}),className:`px-2.5 py-1 rounded-md capitalize font-medium flex items-center gap-1 cursor-pointer ${r.theme===g?"bg-indigo-600 text-white":"text-zinc-400 hover:text-zinc-200"}`,children:[g==="light"&&o.jsx(qs,{className:"w-3 h-3"}),g==="dark"&&o.jsx(Hs,{className:"w-3 h-3"}),g==="contrast"&&o.jsx(By,{className:"w-3 h-3"}),g]},g))})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"text-zinc-400 font-medium",children:"Viewport:"}),o.jsx("div",{className:"flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5",children:[{id:"mobile",label:"Mobile (375px)",icon:ks},{id:"tablet",label:"Tablet (768px)",icon:ah},{id:"desktop",label:"Desktop (100%)",icon:Us}].map(g=>{const O=g.icon;return o.jsxs("button",{type:"button",onClick:()=>D({...r,viewport:g.id}),className:`px-2.5 py-1 rounded-md font-medium flex items-center gap-1 cursor-pointer ${r.viewport===g.id?"bg-indigo-600 text-white":"text-zinc-400 hover:text-zinc-200"}`,children:[o.jsx(O,{className:"w-3 h-3"}),o.jsx("span",{children:g.label})]},g.id)})})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"text-zinc-400 font-medium",children:"Accent:"}),o.jsx("div",{className:"flex items-center gap-1.5",children:ax.map(g=>o.jsx("button",{type:"button",onClick:()=>D({...r,accent:g}),title:g,className:`w-4 h-4 rounded-full capitalize cursor-pointer transition-transform ${g==="indigo"?"bg-indigo-500":g==="emerald"?"bg-emerald-500":g==="rose"?"bg-rose-500":g==="amber"?"bg-amber-500":g==="violet"?"bg-violet-500":"bg-cyan-500"} ${r.accent===g?"ring-2 ring-white scale-110":"opacity-60 hover:opacity-100"}`},g))})]}),o.jsxs("div",{className:"flex items-center gap-3",children:[o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsx("span",{className:"text-zinc-400",children:"Radius:"}),o.jsx("select",{value:r.radius,onChange:g=>D({...r,radius:g.target.value}),className:"bg-zinc-900 border border-zinc-800 rounded-md px-2 py-1 text-zinc-200",children:ix.map(g=>o.jsx("option",{value:g,children:g.toUpperCase()},g))})]}),o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsx("span",{className:"text-zinc-400",children:"Density:"}),o.jsx("select",{value:r.density,onChange:g=>D({...r,density:g.target.value}),className:"bg-zinc-900 border border-zinc-800 rounded-md px-2 py-1 text-zinc-200",children:ux.map(g=>o.jsx("option",{value:g,children:g},g))})]})]})]}),o.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12",children:[o.jsxs("div",{className:"lg:col-span-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-800",children:[o.jsx("div",{className:"flex-1 flex items-center justify-center p-4 min-h-[280px]",children:o.jsx(fh,{component:h,settings:r})}),o.jsxs("div",{className:"p-4 border-t border-zinc-800/80 bg-zinc-900/30 space-y-2",children:[o.jsxs("div",{className:"text-xs font-semibold text-zinc-300 flex items-center gap-1.5",children:[o.jsx(Ay,{className:"w-3.5 h-3.5 text-emerald-400"}),"Responsive & Accessibility Guarantees"]}),o.jsx("ul",{className:"grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-zinc-400",children:h.responsiveFeatures.map(g=>o.jsxs("li",{className:"flex items-center gap-1.5",children:[o.jsx("span",{className:"w-1 h-1 rounded-full bg-indigo-400"}),g]},g))})]})]}),o.jsxs("div",{className:"lg:col-span-6 flex flex-col bg-zinc-950",children:[o.jsxs("div",{className:"flex items-center justify-between px-4 py-2.5 border-b border-zinc-800",children:[o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsx("button",{type:"button",onClick:()=>Y("tsx"),className:`px-2.5 py-1 rounded text-xs font-mono font-semibold cursor-pointer ${j==="tsx"?"bg-indigo-600 text-white":"text-zinc-400 hover:text-white"}`,children:"React TSX"}),o.jsx("button",{type:"button",onClick:()=>Y("jsx"),className:`px-2.5 py-1 rounded text-xs font-mono font-semibold cursor-pointer ${j==="jsx"?"bg-amber-600 text-white":"text-zinc-400 hover:text-white"}`,children:"React JSX"})]}),o.jsxs("button",{type:"button",onClick:E,className:"px-3 py-1 rounded-md text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-white flex items-center gap-1.5 cursor-pointer",children:[J?o.jsx(ku,{className:"w-3.5 h-3.5 text-emerald-400"}):o.jsx(qu,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:J?"Copied to Clipboard":"Copy Code"})]})]}),o.jsx("pre",{className:"p-4 text-xs font-mono text-zinc-300 overflow-auto max-h-[340px] leading-relaxed",children:V})]})]})]})})},cx=({size:h=30,showWordmark:M=!0})=>o.jsxs("div",{className:"inline-flex items-center gap-2.5 select-none group",children:[o.jsxs("svg",{width:h,height:h,viewBox:"0 0 64 64",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:"shrink-0 transition-transform duration-200 group-hover:scale-105",children:[o.jsxs("defs",{children:[o.jsxs("linearGradient",{id:"nv-bg-grad",x1:"0",y1:"0",x2:"64",y2:"64",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{offset:"0%",stopColor:"#18181b"}),o.jsx("stop",{offset:"100%",stopColor:"#09090b"})]}),o.jsxs("linearGradient",{id:"nv-n-grad",x1:"10",y1:"12",x2:"54",y2:"54",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{offset:"0%",stopColor:"#818cf8"}),o.jsx("stop",{offset:"50%",stopColor:"#6366f1"}),o.jsx("stop",{offset:"100%",stopColor:"#22d3ee"})]}),o.jsxs("linearGradient",{id:"nv-v-grad",x1:"30",y1:"16",x2:"52",y2:"48",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{offset:"0%",stopColor:"#22d3ee"}),o.jsx("stop",{offset:"100%",stopColor:"#a855f7"})]})]}),o.jsx("rect",{x:"2",y:"2",width:"60",height:"60",rx:"16",fill:"url(#nv-bg-grad)",stroke:"url(#nv-n-grad)",strokeWidth:"2.5"}),o.jsx("rect",{x:"7",y:"7",width:"50",height:"50",rx:"12",stroke:"#ffffff",strokeOpacity:"0.07",strokeWidth:"1"}),o.jsx("path",{d:"M15 46V18L31 44V18",stroke:"url(#nv-n-grad)",strokeWidth:"5.5",strokeLinecap:"round",strokeLinejoin:"round"}),o.jsx("path",{d:"M31 18L40.5 46L50 18",stroke:"url(#nv-v-grad)",strokeWidth:"5.5",strokeLinecap:"round",strokeLinejoin:"round"}),o.jsx("circle",{cx:"31",cy:"18",r:"3",fill:"#22d3ee"})]}),M&&o.jsx("div",{className:"flex items-baseline gap-1.5",children:o.jsxs("span",{className:"font-extrabold text-base tracking-tight text-white",children:["Nv",o.jsx("span",{className:"bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent",children:"AULT"})]})})]});function sx(h){return h.replace(/[\u0000-\u001F\u007F<>`"']/g,"").slice(0,120).trim()}const rx=[{id:"indigo",dot:"bg-indigo-500"},{id:"emerald",dot:"bg-emerald-500"},{id:"rose",dot:"bg-rose-500"},{id:"amber",dot:"bg-amber-500"},{id:"violet",dot:"bg-violet-500"},{id:"cyan",dot:"bg-cyan-500"}],ws=20;function fx(){const[h,M]=ie.useState("all"),[s,r]=ie.useState(1),[D,j]=ie.useState("all"),[Y,J]=ie.useState(""),[H,V]=ie.useState(1),[E,g]=ie.useState({theme:"dark",viewport:"desktop",accent:"indigo",radius:"xl",density:"default"}),[O,te]=ie.useState(null);ie.useEffect(()=>{const N=w=>{var Ne;(w.metaKey||w.ctrlKey)&&w.key.toLowerCase()==="k"&&(w.preventDefault(),(Ne=document.getElementById("nvault-search-input"))==null||Ne.focus())};return window.addEventListener("keydown",N),()=>window.removeEventListener("keydown",N)},[]);const Q=ie.useMemo(()=>{const N=sx(Y).toLowerCase();return Os.filter(w=>s!=="all"&&w.batchNumber!==s||h!=="all"&&w.category!==h||D!=="all"&&w.variant.id!==D?!1:N?w.name.toLowerCase().includes(N)||w.codeId.toLowerCase().includes(N)||w.categoryName.toLowerCase().includes(N)||w.variant.badge.toLowerCase().includes(N):!0)},[s,h,D,Y]),ne=Math.max(1,Math.ceil(Q.length/ws)),B=ie.useMemo(()=>{const N=(H-1)*ws;return Q.slice(N,N+ws)},[Q,H]);return ie.useEffect(()=>{V(1)},[h,D,Y]),o.jsxs("div",{className:"min-h-screen bg-zinc-950 text-zinc-100 flex flex-col",children:[o.jsxs("header",{className:"sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md",children:[o.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3",children:[o.jsxs("div",{className:"flex items-center gap-2.5 shrink-0",children:[o.jsx(cx,{size:30,showWordmark:!0}),o.jsx("span",{className:"hidden sm:inline-block text-[11px] font-mono text-zinc-500",children:"2,000 components (100 batches × 20)"})]}),o.jsxs("div",{className:"flex-1 max-w-sm relative",children:[o.jsx(K0,{className:"w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2"}),o.jsx("input",{id:"nvault-search-input",type:"text",value:Y,onChange:N=>J(N.target.value),placeholder:"Search components (⌘K)...",className:"w-full pl-8 pr-8 py-1.5 text-xs rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"}),Y&&o.jsx("button",{type:"button",onClick:()=>J(""),className:"absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] text-zinc-400 hover:text-white cursor-pointer",children:"×"})]}),o.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[o.jsxs("div",{className:"inline-flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5 text-xs",children:[o.jsxs("button",{type:"button",onClick:()=>g({...E,theme:"light"}),title:"Light Mode",className:`px-2 py-1 rounded-md flex items-center gap-1 transition cursor-pointer ${E.theme==="light"?"bg-zinc-100 text-zinc-900 font-medium":"text-zinc-400 hover:text-zinc-200"}`,children:[o.jsx(qs,{className:"w-3.5 h-3.5"}),o.jsx("span",{className:"hidden md:inline",children:"Light"})]}),o.jsxs("button",{type:"button",onClick:()=>g({...E,theme:"dark"}),title:"Dark Mode",className:`px-2 py-1 rounded-md flex items-center gap-1 transition cursor-pointer ${E.theme==="dark"?"bg-zinc-800 text-white font-medium":"text-zinc-400 hover:text-zinc-200"}`,children:[o.jsx(Hs,{className:"w-3.5 h-3.5"}),o.jsx("span",{className:"hidden md:inline",children:"Dark"})]})]}),o.jsx("div",{className:"inline-flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5 text-xs",children:[{id:"mobile",label:"Mobile",icon:ks},{id:"tablet",label:"Tablet",icon:ah},{id:"desktop",label:"Desktop",icon:Us}].map(N=>{const w=N.icon;return o.jsxs("button",{type:"button",onClick:()=>g({...E,viewport:N.id}),title:`${N.label} Viewport`,className:`px-2 py-1 rounded-md flex items-center gap-1 transition cursor-pointer ${E.viewport===N.id?"bg-indigo-600 text-white font-medium":"text-zinc-400 hover:text-zinc-200"}`,children:[o.jsx(w,{className:"w-3.5 h-3.5"}),o.jsx("span",{className:"hidden lg:inline",children:N.label})]},N.id)})}),o.jsx("div",{className:"hidden sm:flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1.5",children:rx.map(N=>o.jsx("button",{type:"button",onClick:()=>g({...E,accent:N.id}),title:`Accent: ${N.id}`,className:`w-3.5 h-3.5 rounded-full ${N.dot} transition-transform cursor-pointer ${E.accent===N.id?"ring-2 ring-white scale-110":"opacity-45 hover:opacity-90"}`},N.id))})]})]}),o.jsx("div",{className:"border-t border-zinc-900 bg-zinc-950",children:o.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-4 overflow-x-auto",children:[o.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[o.jsx("button",{type:"button",onClick:()=>{M("all"),r("all")},className:`px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${h==="all"&&s==="all"?"bg-zinc-100 text-zinc-950":"text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"}`,children:"All (2,000)"}),sh.map(N=>o.jsx("button",{type:"button",onClick:()=>{M(N.id),r("all")},className:`px-3 py-1 rounded-full text-xs font-medium transition whitespace-nowrap cursor-pointer ${h===N.id?"bg-zinc-100 text-zinc-950":"text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"}`,children:N.name},N.id))]}),o.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[o.jsxs("select",{value:s,onChange:N=>{const w=N.target.value;r(w==="all"?"all":Number(w)),w!=="all"&&M("all")},"aria-label":"Select Batch (1 to 100)",className:"bg-zinc-900 border border-indigo-500/40 rounded-lg px-2.5 py-1 text-xs font-mono text-indigo-300 focus:outline-none focus:border-indigo-500",children:[o.jsx("option",{value:"all",children:"All 100 Batches (2,000)"}),Iy.map(N=>o.jsxs("option",{value:N.batchNumber,children:[N.handcraftedReady?"✓ ":"","Batch #",String(N.batchNumber).padStart(3,"0")," (",N.codeRange,")"]},N.batchNumber))]}),o.jsx($y,{className:"w-3.5 h-3.5 text-zinc-500"}),o.jsxs("select",{value:D,onChange:N=>j(N.target.value),"aria-label":"Filter by style preset",className:"bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1 text-xs text-zinc-300 focus:outline-none focus:border-indigo-500",children:[o.jsx("option",{value:"all",children:"All 10 Styles"}),rh.map(N=>o.jsxs("option",{value:N.id,children:[N.label," (",N.badge,")"]},N.id))]})]})]})})]}),o.jsxs("main",{className:"max-w-7xl w-full mx-auto flex-1 px-4 sm:px-6 py-6 space-y-6",children:[o.jsxs("div",{className:"flex items-center justify-between text-xs text-zinc-400",children:[o.jsxs("span",{children:["Showing ",o.jsx("strong",{className:"text-zinc-200",children:Q.length.toLocaleString()})," components"]}),o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsx("button",{type:"button",disabled:H<=1,onClick:()=>V(N=>Math.max(1,N-1)),className:"p-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 disabled:opacity-30 hover:bg-zinc-800 cursor-pointer",children:o.jsx(wy,{className:"w-3.5 h-3.5"})}),o.jsxs("span",{className:"font-mono px-2 text-zinc-300",children:[H," / ",ne]}),o.jsx("button",{type:"button",disabled:H>=ne,onClick:()=>V(N=>Math.min(ne,N+1)),className:"p-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 disabled:opacity-30 hover:bg-zinc-800 cursor-pointer",children:o.jsx(_s,{className:"w-3.5 h-3.5"})})]})]}),B.length===0?o.jsxs("div",{className:"rounded-xl border border-zinc-800/80 bg-zinc-900/20 p-12 text-center space-y-3",children:[o.jsxs("p",{className:"text-sm text-zinc-300",children:['No components found for "',Y,'"']}),o.jsx("button",{type:"button",onClick:()=>{J(""),M("all"),j("all")},className:"px-3.5 py-1.5 rounded-lg text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-white cursor-pointer",children:"Clear filters"})]}):o.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",children:B.map(N=>o.jsx(lx,{component:N,globalSettings:E,onInspect:(w,Ne)=>te({component:w,settings:Ne})},N.id))}),ne>1&&o.jsxs("div",{className:"flex items-center justify-center gap-2 pt-2",children:[o.jsx("button",{type:"button",disabled:H<=1,onClick:()=>V(N=>Math.max(1,N-1)),className:"px-3 py-1.5 rounded-lg text-xs border border-zinc-800 bg-zinc-900 text-zinc-300 disabled:opacity-30 hover:bg-zinc-800 cursor-pointer",children:"Previous"}),o.jsxs("span",{className:"text-xs font-mono text-zinc-400 px-2",children:["Page ",H," of ",ne]}),o.jsx("button",{type:"button",disabled:H>=ne,onClick:()=>V(N=>Math.min(ne,N+1)),className:"px-3 py-1.5 rounded-lg text-xs border border-zinc-800 bg-zinc-900 text-zinc-300 disabled:opacity-30 hover:bg-zinc-800 cursor-pointer",children:"Next"})]})]}),o.jsx(ox,{component:(O==null?void 0:O.component)??null,initialSettings:(O==null?void 0:O.settings)??E,onClose:()=>te(null)})]})}yy.createRoot(document.getElementById("root")).render(o.jsx(ie.StrictMode,{children:o.jsx(fx,{})}));
