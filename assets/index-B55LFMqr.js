(function(){const T=document.createElement("link").relList;if(T&&T.supports&&T.supports("modulepreload"))return;for(const j of document.querySelectorAll('link[rel="modulepreload"]'))s(j);new MutationObserver(j=>{for(const R of j)if(R.type==="childList")for(const K of R.addedNodes)K.tagName==="LINK"&&K.rel==="modulepreload"&&s(K)}).observe(document,{childList:!0,subtree:!0});function f(j){const R={};return j.integrity&&(R.integrity=j.integrity),j.referrerPolicy&&(R.referrerPolicy=j.referrerPolicy),j.crossOrigin==="use-credentials"?R.credentials="include":j.crossOrigin==="anonymous"?R.credentials="omit":R.credentials="same-origin",R}function s(j){if(j.ep)return;j.ep=!0;const R=f(j);fetch(j.href,R)}})();var qs={exports:{}},wi={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var T0;function My(){if(T0)return wi;T0=1;var g=Symbol.for("react.transitional.element"),T=Symbol.for("react.fragment");function f(s,j,R){var K=null;if(R!==void 0&&(K=""+R),j.key!==void 0&&(K=""+j.key),"key"in j){R={};for(var W in j)W!=="key"&&(R[W]=j[W])}else R=j;return j=R.ref,{$$typeof:g,type:s,key:K,ref:j!==void 0?j:null,props:R}}return wi.Fragment=T,wi.jsx=f,wi.jsxs=f,wi}var N0;function Dy(){return N0||(N0=1,qs.exports=My()),qs.exports}var o=Dy(),Ls={exports:{}},ee={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var M0;function Cy(){if(M0)return ee;M0=1;var g=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),f=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),j=Symbol.for("react.profiler"),R=Symbol.for("react.consumer"),K=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),P=Symbol.for("react.suspense"),Z=Symbol.for("react.memo"),E=Symbol.for("react.lazy"),h=Symbol.for("react.activity"),A=Symbol.for("react.view_transition"),J=Symbol.iterator;function te(m){return m===null||typeof m!="object"?null:(m=J&&m[J]||m["@@iterator"],typeof m=="function"?m:null)}var ce={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},H=Object.assign,C={};function le(m,D,L){this.props=m,this.context=D,this.refs=C,this.updater=L||ce}le.prototype.isReactComponent={},le.prototype.setState=function(m,D){if(typeof m!="object"&&typeof m!="function"&&m!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,m,D,"setState")},le.prototype.forceUpdate=function(m){this.updater.enqueueForceUpdate(this,m,"forceUpdate")};function tt(){}tt.prototype=le.prototype;function bt(m,D,L){this.props=m,this.context=D,this.refs=C,this.updater=L||ce}var Le=bt.prototype=new tt;Le.constructor=bt,H(Le,le.prototype),Le.isPureReactComponent=!0;var nt=Array.isArray;function X(){}var ue={H:null,A:null,T:null,S:null},St=Object.prototype.hasOwnProperty;function ht(m,D,L){var Y=L.ref;return{$$typeof:g,type:m,key:D,ref:Y!==void 0?Y:null,props:L}}function rt(m,D){return ht(m.type,D,m.props)}function pt(m){return typeof m=="object"&&m!==null&&m.$$typeof===g}function qt(m){var D={"=":"=0",":":"=2"};return"$"+m.replace(/[=:]/g,function(L){return D[L]})}var Sn=/\/+/g;function Ge(m,D){return typeof m=="object"&&m!==null&&m.key!=null?qt(""+m.key):D.toString(36)}function _(m){switch(m.status){case"fulfilled":return m.value;case"rejected":throw m.reason;default:switch(typeof m.status=="string"?m.then(X,X):(m.status="pending",m.then(function(D){m.status==="pending"&&(m.status="fulfilled",m.value=D)},function(D){m.status==="pending"&&(m.status="rejected",m.reason=D)})),m.status){case"fulfilled":return m.value;case"rejected":throw m.reason}}throw m}function Q(m,D,L,Y,se){var fe=typeof m;(fe==="undefined"||fe==="boolean")&&(m=null);var be=!1;if(m===null)be=!0;else switch(fe){case"bigint":case"string":case"number":be=!0;break;case"object":switch(m.$$typeof){case g:case T:be=!0;break;case E:return be=m._init,Q(be(m._payload),D,L,Y,se)}}if(be)return se=se(m),be=Y===""?"."+Ge(m,0):Y,nt(se)?(L="",be!=null&&(L=be.replace(Sn,"$&/")+"/"),Q(se,D,L,"",function(wt){return wt})):se!=null&&(pt(se)&&(se=rt(se,L+(se.key==null||m&&m.key===se.key?"":(""+se.key).replace(Sn,"$&/")+"/")+be)),D.push(se)),1;be=0;var q=Y===""?".":Y+":";if(nt(m))for(var F=0;F<m.length;F++)Y=m[F],fe=q+Ge(Y,F),be+=Q(Y,D,L,fe,se);else if(F=te(m),typeof F=="function")for(m=F.call(m),F=0;!(Y=m.next()).done;)Y=Y.value,fe=q+Ge(Y,F++),be+=Q(Y,D,L,fe,se);else if(fe==="object"){if(typeof m.then=="function")return Q(_(m),D,L,Y,se);throw D=String(m),Error("Objects are not valid as a React child (found: "+(D==="[object Object]"?"object with keys {"+Object.keys(m).join(", ")+"}":D)+"). If you meant to render a collection of children, use an array instead.")}return be}function $(m,D,L){if(m==null)return m;var Y=[],se=0;return Q(m,Y,"","",function(fe){return D.call(L,fe,se++)}),Y}function ye(m){if(m._status===-1){var D=m._result,L=D();L.then(function(Y){(m._status===0||m._status===-1)&&(m._status=1,m._result=Y,L.status===void 0&&(L.status="fulfilled",L.value=Y))},function(Y){(m._status===0||m._status===-1)&&(m._status=2,m._result=Y,L.status===void 0&&(L.status="rejected",L.reason=Y))}),m._status===-1&&(m._status=0,m._result=L)}if(m._status===1)return m._result.default;throw m._result}var xe=typeof reportError=="function"?reportError:function(m){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var D=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof m=="object"&&m!==null&&typeof m.message=="string"?String(m.message):String(m),error:m});if(!window.dispatchEvent(D))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",m);return}console.error(m)};function dt(m){var D=ue.T,L={};L.types=D!==null?D.types:null,ue.T=L;try{var Y=m(),se=ue.S;se!==null&&se(L,Y),typeof Y=="object"&&Y!==null&&typeof Y.then=="function"&&Y.then(X,xe)}catch(fe){xe(fe)}finally{D!==null&&L.types!==null&&(D.types=L.types),ue.T=D}}function Lt(m){var D=ue.T;if(D!==null){var L=D.types;L===null?D.types=[m]:L.indexOf(m)===-1&&L.push(m)}else dt(Lt.bind(null,m))}var cn={map:$,forEach:function(m,D,L){$(m,function(){D.apply(this,arguments)},L)},count:function(m){var D=0;return $(m,function(){D++}),D},toArray:function(m){return $(m,function(D){return D})||[]},only:function(m){if(!pt(m))throw Error("React.Children.only expected to receive a single React element child.");return m}};return ee.Activity=h,ee.Children=cn,ee.Component=le,ee.Fragment=f,ee.Profiler=j,ee.PureComponent=bt,ee.StrictMode=s,ee.Suspense=P,ee.ViewTransition=A,ee.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ue,ee.__COMPILER_RUNTIME={__proto__:null,c:function(m){return ue.H.useMemoCache(m)}},ee.addTransitionType=Lt,ee.cache=function(m){return function(){return m.apply(null,arguments)}},ee.cacheSignal=function(){return null},ee.cloneElement=function(m,D,L){if(m==null)throw Error("The argument must be a React element, but you passed "+m+".");var Y=H({},m.props),se=m.key;if(D!=null)for(fe in D.key!==void 0&&(se=""+D.key),D)!St.call(D,fe)||fe==="key"||fe==="__self"||fe==="__source"||fe==="ref"&&D.ref===void 0||(Y[fe]=D[fe]);var fe=arguments.length-2;if(fe===1)Y.children=L;else if(1<fe){for(var be=Array(fe),q=0;q<fe;q++)be[q]=arguments[q+2];Y.children=be}return ht(m.type,se,Y)},ee.createContext=function(m){return m={$$typeof:K,_currentValue:m,_currentValue2:m,_threadCount:0,Provider:null,Consumer:null},m.Provider=m,m.Consumer={$$typeof:R,_context:m},m},ee.createElement=function(m,D,L){var Y,se={},fe=null;if(D!=null)for(Y in D.key!==void 0&&(fe=""+D.key),D)St.call(D,Y)&&Y!=="key"&&Y!=="__self"&&Y!=="__source"&&(se[Y]=D[Y]);var be=arguments.length-2;if(be===1)se.children=L;else if(1<be){for(var q=Array(be),F=0;F<be;F++)q[F]=arguments[F+2];se.children=q}if(m&&m.defaultProps)for(Y in be=m.defaultProps,be)se[Y]===void 0&&(se[Y]=be[Y]);return ht(m,fe,se)},ee.createRef=function(){return{current:null}},ee.forwardRef=function(m){return{$$typeof:W,render:m}},ee.isValidElement=pt,ee.lazy=function(m){return{$$typeof:E,_payload:{_status:-1,_result:m},_init:ye}},ee.memo=function(m,D){return{$$typeof:Z,type:m,compare:D===void 0?null:D}},ee.startTransition=dt,ee.unstable_useCacheRefresh=function(){return ue.H.useCacheRefresh()},ee.use=function(m){return ue.H.use(m)},ee.useActionState=function(m,D,L){return ue.H.useActionState(m,D,L)},ee.useCallback=function(m,D){return ue.H.useCallback(m,D)},ee.useContext=function(m){return ue.H.useContext(m)},ee.useDebugValue=function(){},ee.useDeferredValue=function(m,D){return ue.H.useDeferredValue(m,D)},ee.useEffect=function(m,D){return ue.H.useEffect(m,D)},ee.useEffectEvent=function(m){return ue.H.useEffectEvent(m)},ee.useId=function(){return ue.H.useId()},ee.useImperativeHandle=function(m,D,L){return ue.H.useImperativeHandle(m,D,L)},ee.useInsertionEffect=function(m,D){return ue.H.useInsertionEffect(m,D)},ee.useLayoutEffect=function(m,D){return ue.H.useLayoutEffect(m,D)},ee.useMemo=function(m,D){return ue.H.useMemo(m,D)},ee.useOptimistic=function(m,D){return ue.H.useOptimistic(m,D)},ee.useReducer=function(m,D,L){return ue.H.useReducer(m,D,L)},ee.useRef=function(m){return ue.H.useRef(m)},ee.useState=function(m){return ue.H.useState(m)},ee.useSyncExternalStore=function(m,D,L){return ue.H.useSyncExternalStore(m,D,L)},ee.useTransition=function(){return ue.H.useTransition()},ee.version="19.3.1",ee}var D0;function Fs(){return D0||(D0=1,Ls.exports=Cy()),Ls.exports}var U=Fs(),Gs={exports:{}},Ei={},Ys={exports:{}},Vs={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var C0;function jy(){return C0||(C0=1,(function(g){function T(_,Q){var $=_.length;_.push(Q);e:for(;0<$;){var ye=$-1>>>1,xe=_[ye];if(0<j(xe,Q))_[ye]=Q,_[$]=xe,$=ye;else break e}}function f(_){return _.length===0?null:_[0]}function s(_){if(_.length===0)return null;var Q=_[0],$=_.pop();if($!==Q){_[0]=$;e:for(var ye=0,xe=_.length,dt=xe>>>1;ye<dt;){var Lt=2*(ye+1)-1,cn=_[Lt],m=Lt+1,D=_[m];if(0>j(cn,$))m<xe&&0>j(D,cn)?(_[ye]=D,_[m]=$,ye=m):(_[ye]=cn,_[Lt]=$,ye=Lt);else if(m<xe&&0>j(D,$))_[ye]=D,_[m]=$,ye=m;else break e}}return Q}function j(_,Q){var $=_.sortIndex-Q.sortIndex;return $!==0?$:_.id-Q.id}if(g.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var R=performance;g.unstable_now=function(){return R.now()}}else{var K=Date,W=K.now();g.unstable_now=function(){return K.now()-W}}var P=[],Z=[],E=1,h=null,A=3,J=!1,te=!1,ce=!1,H=!1,C=typeof setTimeout=="function"?setTimeout:null,le=typeof clearTimeout=="function"?clearTimeout:null,tt=typeof setImmediate<"u"?setImmediate:null;function bt(_){for(var Q=f(Z);Q!==null;){if(Q.callback===null)s(Z);else if(Q.startTime<=_)s(Z),Q.sortIndex=Q.expirationTime,T(P,Q);else break;Q=f(Z)}}function Le(_){if(ce=!1,bt(_),!te)if(f(P)!==null)te=!0,nt||(nt=!0,pt());else{var Q=f(Z);Q!==null&&Ge(Le,Q.startTime-_)}}var nt=!1,X=-1,ue=5,St=-1;function ht(){return H?!0:!(g.unstable_now()-St<ue)}function rt(){if(H=!1,nt){var _=g.unstable_now();St=_;var Q=!0;try{e:{te=!1,ce&&(ce=!1,le(X),X=-1),J=!0;var $=A;try{t:{for(bt(_),h=f(P);h!==null&&!(h.expirationTime>_&&ht());){var ye=h.callback;if(typeof ye=="function"){h.callback=null,A=h.priorityLevel;var xe=ye(h.expirationTime<=_);if(_=g.unstable_now(),typeof xe=="function"){h.callback=xe,bt(_),Q=!0;break t}h===f(P)&&s(P),bt(_)}else s(P);h=f(P)}if(h!==null)Q=!0;else{var dt=f(Z);dt!==null&&Ge(Le,dt.startTime-_),Q=!1}}break e}finally{h=null,A=$,J=!1}Q=void 0}}finally{Q?pt():nt=!1}}}var pt;if(typeof tt=="function")pt=function(){tt(rt)};else if(typeof MessageChannel<"u"){var qt=new MessageChannel,Sn=qt.port2;qt.port1.onmessage=rt,pt=function(){Sn.postMessage(null)}}else pt=function(){C(rt,0)};function Ge(_,Q){X=C(function(){_(g.unstable_now())},Q)}g.unstable_IdlePriority=5,g.unstable_ImmediatePriority=1,g.unstable_LowPriority=4,g.unstable_NormalPriority=3,g.unstable_Profiling=null,g.unstable_UserBlockingPriority=2,g.unstable_cancelCallback=function(_){_.callback=null},g.unstable_forceFrameRate=function(_){0>_||125<_?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ue=0<_?Math.floor(1e3/_):5},g.unstable_getCurrentPriorityLevel=function(){return A},g.unstable_next=function(_){switch(A){case 1:case 2:case 3:var Q=3;break;default:Q=A}var $=A;A=Q;try{return _()}finally{A=$}},g.unstable_requestPaint=function(){H=!0},g.unstable_runWithPriority=function(_,Q){switch(_){case 1:case 2:case 3:case 4:case 5:break;default:_=3}var $=A;A=_;try{return Q()}finally{A=$}},g.unstable_scheduleCallback=function(_,Q,$){var ye=g.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?ye+$:ye):$=ye,_){case 1:var xe=-1;break;case 2:xe=250;break;case 5:xe=1073741823;break;case 4:xe=1e4;break;default:xe=5e3}return xe=$+xe,_={id:E++,callback:Q,priorityLevel:_,startTime:$,expirationTime:xe,sortIndex:-1},$>ye?(_.sortIndex=$,T(Z,_),f(P)===null&&_===f(Z)&&(ce?(le(X),X=-1):ce=!0,Ge(Le,$-ye))):(_.sortIndex=xe,T(P,_),te||J||(te=!0,nt||(nt=!0,pt()))),_},g.unstable_shouldYield=ht,g.unstable_wrapCallback=function(_){var Q=A;return function(){var $=A;A=Q;try{return _.apply(this,arguments)}finally{A=$}}}})(Vs)),Vs}var j0;function wy(){return j0||(j0=1,Ys.exports=jy()),Ys.exports}var Qs={exports:{}},st={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var w0;function Ey(){if(w0)return st;w0=1;var g=Fs();function T(E){var h="https://react.dev/errors/"+E;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var A=2;A<arguments.length;A++)h+="&args[]="+encodeURIComponent(arguments[A])}return"Minified React error #"+E+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(){}var s={d:{f,r:function(){throw Error(T(522))},D:f,C:f,L:f,m:f,X:f,S:f,M:f},p:0,findDOMNode:null},j=Symbol.for("react.portal"),R=Symbol.for("react.recoverable"),K=Symbol.for("react.optimistic_key");function W(E,h,A){var J=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:j,key:J==null?null:J===K?K:""+J,children:E,containerInfo:h,implementation:A}}var P=g.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Z(E,h){if(E==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return st.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,st.browser=function(E){return{$$typeof:R,_reason:E}},st.createPortal=function(E,h){var A=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(T(299));return W(E,h,null,A)},st.flushSync=function(E){var h=P.T,A=s.p;try{if(P.T=null,s.p=2,E)return E()}finally{P.T=h,s.p=A,s.d.f()}},st.preconnect=function(E,h){typeof E=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,s.d.C(E,h))},st.prefetchDNS=function(E){typeof E=="string"&&s.d.D(E)},st.preinit=function(E,h){if(typeof E=="string"&&h&&typeof h.as=="string"){var A=h.as,J=Z(A,h.crossOrigin),te=typeof h.integrity=="string"?h.integrity:void 0,ce=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;A==="style"?s.d.S(E,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:J,integrity:te,fetchPriority:ce}):A==="script"&&s.d.X(E,{crossOrigin:J,integrity:te,fetchPriority:ce,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},st.preinitModule=function(E,h){if(typeof E=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var A=Z(h.as,h.crossOrigin);s.d.M(E,{crossOrigin:A,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0})}}else h==null&&s.d.M(E)},st.preload=function(E,h){if(typeof E=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var A=h.as,J=Z(A,h.crossOrigin);s.d.L(E,A,{crossOrigin:J,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},st.preloadModule=function(E,h){if(typeof E=="string")if(h){var A=Z(h.as,h.crossOrigin);s.d.m(E,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:A,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0})}else s.d.m(E)},st.requestFormReset=function(E){s.d.r(E)},st.unstable_batchedUpdates=function(E,h){return E(h)},st.useFormState=function(E,h,A){return P.H.useFormState(E,h,A)},st.useFormStatus=function(){return P.H.useHostTransitionStatus()},st.version="19.3.1",st}var E0;function Ay(){if(E0)return Qs.exports;E0=1;function g(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(g)}catch(T){console.error(T)}}return g(),Qs.exports=Ey(),Qs.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var A0;function _y(){if(A0)return Ei;A0=1;var g=wy(),T=Fs(),f=Ay();function s(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function j(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function R(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function K(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function W(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function P(e){if(R(e)!==e)throw Error(s(188))}function Z(e){var t=e.alternate;if(!t){if(t=R(e),t===null)throw Error(s(188));return t!==e?null:e}for(var n=e,l=t;;){var a=n.return;if(a===null)break;var i=a.alternate;if(i===null){if(l=a.return,l!==null){n=l;continue}break}if(a.child===i.child){for(i=a.child;i;){if(i===n)return P(a),e;if(i===l)return P(a),t;i=i.sibling}throw Error(s(188))}if(n.return!==l.return)n=a,l=i;else{for(var u=!1,c=a.child;c;){if(c===n){u=!0,n=a,l=i;break}if(c===l){u=!0,l=a,n=i;break}c=c.sibling}if(!u){for(c=i.child;c;){if(c===n){u=!0,n=i,l=a;break}if(c===l){u=!0,l=i,n=a;break}c=c.sibling}if(!u)throw Error(s(189))}}if(n.alternate!==l)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function E(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=E(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,l,a,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,l,a,i)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,l,a,i))return!0;e=e.sibling}return!1}function A(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function J(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function te(e){var t=[null,null],n=A(e);return n===null||ce(t,e,n.child,{foundSelf:!1}),t}function ce(e,t,n,l){for(;n!==null;){if(n===t)l.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(l.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&ce(e,t,n.child,l))return!0;n=n.sibling}return!1}function H(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var C=null,le=null;function tt(e,t,n){return e===n?!0:e===t?(C=e,!0):!1}function bt(e,t,n){return e===n?(le=e,!1):e===t?(le!==null&&(C=e),!0):!1}function Le(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function nt(e,t,n){for(var l=0,a=e;a;a=n(a))l++;a=0;for(var i=t;i;i=n(i))a++;for(;0<l-a;)e=n(e),l--;for(;0<a-l;)t=n(t),a--;for(;l--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var X=Object.assign,ue=Symbol.for("react.element"),St=Symbol.for("react.transitional.element"),ht=Symbol.for("react.portal"),rt=Symbol.for("react.fragment"),pt=Symbol.for("react.strict_mode"),qt=Symbol.for("react.profiler"),Sn=Symbol.for("react.consumer"),Ge=Symbol.for("react.context"),_=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),$=Symbol.for("react.suspense_list"),ye=Symbol.for("react.memo"),xe=Symbol.for("react.lazy"),dt=Symbol.for("react.activity"),Lt=Symbol.for("react.legacy_hidden"),cn=Symbol.for("react.memo_cache_sentinel"),m=Symbol.for("react.view_transition"),D=Symbol.for("react.recoverable"),L=Symbol.iterator;function Y(e){return e===null||typeof e!="object"?null:(e=L&&e[L]||e["@@iterator"],typeof e=="function"?e:null)}var se=Symbol.for("react.client.reference");function fe(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===se?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case rt:return"Fragment";case qt:return"Profiler";case pt:return"StrictMode";case Q:return"Suspense";case $:return"SuspenseList";case dt:return"Activity";case m:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case ht:return"Portal";case Ge:return e.displayName||"Context";case Sn:return(e._context.displayName||"Context")+".Consumer";case _:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ye:return t=e.displayName||null,t!==null?t:fe(e.type)||"Memo";case xe:t=e._payload,e=e._init;try{return fe(e(t))}catch{}}return null}var be=Array.isArray,q=T.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,F=f.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,wt={pending:!1,data:null,method:null,action:null},ql=[],kn=-1;function Gt(e){return{current:e}}function Ye(e){0>kn||(e.current=ql[kn],ql[kn]=null,kn--)}function je(e,t){kn++,ql[kn]=e.current,e.current=t}var Se=Gt(null),Ve=Gt(null),Wt=Gt(null),fl=Gt(null);function ml(e,t){switch(je(Wt,t),je(Ve,e),je(Se,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?_m(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=_m(t),e=Om(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ye(Se),je(Se,e)}function zt(){Ye(Se),Ye(Ve),Ye(Wt)}function Ke(e){var t=e.memoizedState;t!==null&&(Ca._currentValue=t.memoizedState,je(fl,e)),t=Se.current;var n=Om(t,e.type);t!==n&&(je(Ve,e),je(Se,n))}function Pt(e){Ve.current===e&&(Ye(Se),Ye(Ve)),fl.current===e&&(Ye(fl),Ca._currentValue=wt)}var hl,Aa;function en(e){if(hl===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);hl=t&&t[1]||"",Aa=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+hl+e+Aa}var _a=!1;function Ll(e,t){if(!e||_a)return"";_a=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var M=function(){throw Error()};if(Object.defineProperty(M.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(M,[])}catch(w){var p=w}Reflect.construct(e,[],M)}else{try{M.call()}catch(w){p=w}M=!1;try{var b=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),M=!0,new e}finally{M&&(b!==void 0?Object.defineProperty(e.prototype,"props",b):delete e.prototype.props)}}}else{try{throw Error()}catch(w){p=w}(M=e())&&typeof M.catch=="function"&&M.catch(function(){})}}catch(w){if(w&&p&&typeof w.stack=="string")return[w.stack,p.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=l.DetermineComponentFrameRoot(),u=i[0],c=i[1];if(u&&c){var r=u.split(`
`),x=c.split(`
`);for(a=l=0;l<r.length&&!r[l].includes("DetermineComponentFrameRoot");)l++;for(;a<x.length&&!x[a].includes("DetermineComponentFrameRoot");)a++;if(l===r.length||a===x.length)for(l=r.length-1,a=x.length-1;1<=l&&0<=a&&r[l]!==x[a];)a--;for(;1<=l&&0<=a;l--,a--)if(r[l]!==x[a]){if(l!==1||a!==1)do if(l--,a--,0>a||r[l]!==x[a]){var S=`
`+r[l].replace(" at new "," at ");return e.displayName&&S.includes("<anonymous>")&&(S=S.replace("<anonymous>",e.displayName)),S}while(1<=l&&0<=a);break}}}finally{_a=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?en(n):""}function Oi(e,t){switch(e.tag){case 26:case 27:case 5:return en(e.type);case 16:return en("Lazy");case 13:return e.child!==t&&t!==null?en("Suspense Fallback"):en("Suspense");case 19:return en("SuspenseList");case 0:case 15:return Ll(e.type,!1);case 11:return Ll(e.type.render,!1);case 1:return Ll(e.type,!0);case 31:return en("Activity");case 30:return en("ViewTransition");default:return""}}function Ri(e){try{var t="",n=null;do t+=Oi(e,n),n=e,e=e.return;while(e);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Oa=Object.prototype.hasOwnProperty,Ra=g.unstable_scheduleCallback,Ba=g.unstable_cancelCallback,Bi=g.unstable_shouldYield,ro=g.unstable_requestPaint,ft=g.unstable_now,z=g.unstable_getCurrentPriorityLevel,O=g.unstable_ImmediatePriority,G=g.unstable_UserBlockingPriority,pe=g.unstable_NormalPriority,He=g.unstable_LowPriority,Yt=g.unstable_IdlePriority,ge=g.log,Ua=g.unstable_setDisableYieldValue,sn=null,Je=null;function Hn(e){if(typeof ge=="function"&&Ua(e),Je&&typeof Je.setStrictMode=="function")try{Je.setStrictMode(sn,e)}catch{}}var Et=Math.clz32?Math.clz32:Hh,Uh=Math.log,kh=Math.LN2;function Hh(e){return e>>>=0,e===0?32:31-(Uh(e)/kh|0)|0}var Ui=256,ki=262144,Hi=4194304;function pl(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function qi(e,t,n){var l=e.pendingLanes;if(l===0)return 0;var a=0,i=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var c=l&134217727;return c!==0?(l=c&~i,l!==0?a=pl(l):(u&=c,u!==0?a=pl(u):n||(n=c&~e,n!==0&&(a=pl(n))))):(c=l&~i,c!==0?a=pl(c):u!==0?a=pl(u):n||(n=l&~e,n!==0&&(a=pl(n)))),a===0?0:t!==0&&t!==a&&(t&i)===0&&(i=a&-a,n=t&-t,i>=n||i===32&&(n&4194048)!==0)?t:a}function ka(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function lr(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var l=31-Et(n),a=1<<l;t|=e[l],n&=~a}return t}function qh(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ar(){var e=Hi;return Hi<<=1,(Hi&62914560)===0&&(Hi=4194304),e}function fo(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ha(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Lh(e,t,n,l,a,i){var u=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var c=e.entanglements,r=e.expirationTimes,x=e.hiddenUpdates;for(n=u&~n;0<n;){var S=31-Et(n),M=1<<S;c[S]=0,r[S]=-1;var p=x[S];if(p!==null)for(x[S]=null,S=0;S<p.length;S++){var b=p[S];b!==null&&(b.lane&=-536870913)}n&=~M}l!==0&&ir(e,l,0),i!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=i&~(u&~t))}function ir(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-Et(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|n&261930}function ur(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var l=31-Et(n),a=1<<l;a&t|e[l]&t&&(e[l]|=t),n&=~a}}function or(e,t){var n=t&-t;return n=(n&42)!==0?1:mo(n),(n&(e.suspendedLanes|t))!==0?0:n}function mo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ho(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function cr(){var e=F.p;return e!==0?e:(e=window.event,e===void 0?32:g0(e.type))}function sr(e,t){var n=F.p;try{return F.p=e,t()}finally{F.p=n}}var zn=Math.random().toString(36).slice(2),lt="__reactFiber$"+zn,Tt="__reactProps$"+zn,Gl="__reactContainer$"+zn,rr="__reactEvents$"+zn,Gh="__reactListeners$"+zn,Yh="__reactHandles$"+zn,dr="__reactResources$"+zn,qa="__reactMarker$"+zn,Li="__reactLoad$"+zn;function Gi(e){delete e[lt],delete e[Tt],delete e[Gh],delete e[Yh]}function gl(e){var t;if(t=e[lt])return t;for(var n=e.parentNode;n;){if(t=n[Gl]||n[lt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Jm(e);e!==null;){if(n=e[lt])return n;e=Jm(e)}return t}e=n,n=e.parentNode}return null}function Yl(e){if(e=e[lt]||e[Gl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function La(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function Vl(e){var t=e[dr];return t||(t=e[dr]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Fe(e){e[qa]=!0}function fr(e){e[Li]=void 0}var mr=new Set,hr={};function yl(e,t){Ql(e,t),Ql(e+"Capture",t)}function Ql(e,t){for(hr[e]=t,e=0;e<t.length;e++)mr.add(t[e])}var Vh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),pr={},gr={};function Qh(e){return Oa.call(gr,e)?!0:Oa.call(pr,e)?!1:Vh.test(e)?gr[e]=!0:(pr[e]=!0,!1)}var ze=!1;function yr(){var e=ze;return ze=!1,e}function Yi(e,t,n){if(Qh(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Vi(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Tn(e,t,n,l){if(l===null)e.removeAttribute(n);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,l)}}function At(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function xr(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Xh(e,t,n){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var a=l.get,i=l.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(u){n=""+u,i.call(this,u)}}),Object.defineProperty(e,t,{enumerable:l.enumerable}),{getValue:function(){return n},setValue:function(u){n=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function po(e){if(!e._valueTracker){var t=xr(e)?"checked":"value";e._valueTracker=Xh(e,t,""+e[t])}}function vr(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),l="";return e&&(l=xr(e)?e.checked?"true":"false":e.value),e=l,e!==n?(t.setValue(e),!0):!1}var Zh=/[\n"\\]/g;function Vt(e){return e.replace(Zh,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function go(e,t,n,l,a,i,u,c){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),t!=null?u==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+At(t)):e.value!==""+At(t)&&(e.value=""+At(t)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),t!=null?u==="number"&&e.value==t?yo(e,At(e.value)):yo(e,At(t)):n!=null?yo(e,At(n)):l!=null&&e.removeAttribute("value"),a==null&&i!=null&&(e.defaultChecked=!!i),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+At(c):e.removeAttribute("name")}function br(e,t,n,l,a,i,u,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){po(e);return}n=n!=null?""+At(n):"",t=t!=null?""+At(t):n,c||t===e.value||(e.value=t),e.defaultValue=t}l=l??a,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=c?e.checked:!!l,e.defaultChecked=!!l,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),po(e)}function yo(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Xl(e,t,n,l){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&l&&(e[n].defaultSelected=!0)}else{for(n=""+At(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,l&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function Sr(e,t,n){if(t!=null&&(t=""+At(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+At(n):""}function zr(e,t,n,l){if(t==null){if(l!=null){if(n!=null)throw Error(s(92));if(be(l)){if(1<l.length)throw Error(s(93));l=l[0]}n=l}n==null&&(n=""),t=n}n=At(t),e.defaultValue=n,l=e.textContent,l===n&&l!==""&&l!==null&&(e.value=l),po(e)}function Zl(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var $h=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Tr(e,t,n){var l=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,n):typeof n!="number"||n===0||$h.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Nr(e,t,n){if(t!=null&&typeof t!="object")throw Error(s(62));if(e=e.style,n!=null){for(var l in n)!n.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",ze=!0);for(var a in t)l=t[a],t.hasOwnProperty(a)&&n[a]!==l&&(Tr(e,a,l),ze=!0)}else for(var i in t)t.hasOwnProperty(i)&&Tr(e,i,t[i])}function xo(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ih=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Kh=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Qi(e){return Kh.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function rn(){}var vo=null;function bo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var $l=null,Il=null;function Mr(e){var t=Yl(e);if(t&&(e=t.stateNode)){var n=e[Tt]||null;e:switch(e=t.stateNode,t.type){case"input":if(go(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Vt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var l=n[t];if(l!==e&&l.form===e.form){var a=l[Tt]||null;if(!a)throw Error(s(90));go(l,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)l=n[t],l.form===e.form&&vr(l)}break e;case"textarea":Sr(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Xl(e,!!n.multiple,t,!1)}}}var So=!1;function Dr(e,t,n){if(So)return e(t,n);So=!0;try{var l=e(t);return l}finally{if(So=!1,($l!==null||Il!==null)&&(Qu(),$l&&(t=$l,e=Il,Il=$l=null,Mr(t),e)))for(t=0;t<e.length;t++)Mr(e[t])}}function Ga(e,t){var n=e.stateNode;if(n===null)return null;var l=n[Tt]||null;if(l===null)return null;n=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(s(231,t,typeof n));return n}var Nn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),zo=!1;if(Nn)try{var Ya={};Object.defineProperty(Ya,"passive",{get:function(){zo=!0}}),window.addEventListener("test",Ya,Ya),window.removeEventListener("test",Ya,Ya)}catch{zo=!1}var qn=null,To=null,Xi=null;function Cr(){if(Xi)return Xi;var e,t=To,n=t.length,l,a="value"in qn?qn.value:qn.textContent,i=a.length;for(e=0;e<n&&t[e]===a[e];e++);var u=n-e;for(l=1;l<=u&&t[n-l]===a[i-l];l++);return Xi=a.slice(e,1<l?1-l:void 0)}function Zi(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function $i(){return!0}function jr(){return!1}function gt(e){function t(n,l,a,i,u){this._reactName=n,this._targetInst=a,this.type=l,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(n=e[c],this[c]=n?n(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?$i:jr,this.isPropagationStopped=jr,this}return X(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=$i)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=$i)},persist:function(){},isPersistent:$i}),t}var Ln={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ii=gt(Ln),Va=X({},Ln,{view:0,detail:0}),Jh=gt(Va),No,Mo,Qa,Ki=X({},Va,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Co,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Qa&&(Qa&&e.type==="mousemove"?(No=e.screenX-Qa.screenX,Mo=e.screenY-Qa.screenY):Mo=No=0,Qa=e),No)},movementY:function(e){return"movementY"in e?e.movementY:Mo}}),wr=gt(Ki),Fh=X({},Ki,{dataTransfer:0}),Wh=gt(Fh),Ph=X({},Va,{relatedTarget:0}),Do=gt(Ph),ep=X({},Ln,{animationName:0,elapsedTime:0,pseudoElement:0}),tp=gt(ep),np=X({},Ln,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),lp=gt(np),ap=X({},Ln,{data:0}),Er=gt(ap),ip={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},up={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},op={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function cp(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=op[e])?!!t[e]:!1}function Co(){return cp}var sp=X({},Va,{key:function(e){if(e.key){var t=ip[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Zi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?up[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Co,charCode:function(e){return e.type==="keypress"?Zi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Zi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),rp=gt(sp),dp=X({},Ki,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ar=gt(dp),fp=X({},Ln,{submitter:0}),mp=gt(fp),hp=X({},Va,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Co}),pp=gt(hp),gp=X({},Ln,{propertyName:0,elapsedTime:0,pseudoElement:0}),yp=gt(gp),xp=X({},Ki,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),vp=gt(xp),bp=X({},Ln,{newState:0,oldState:0,source:0}),Sp=gt(bp),zp=[9,13,27,32],jo=Nn&&"CompositionEvent"in window,Xa=null;Nn&&"documentMode"in document&&(Xa=document.documentMode);var Tp=Nn&&"TextEvent"in window&&!Xa,_r=Nn&&(!jo||Xa&&8<Xa&&11>=Xa),Or=" ",Rr=!1;function Br(e,t){switch(e){case"keyup":return zp.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ur(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Kl=!1;function Np(e,t){switch(e){case"compositionend":return Ur(t);case"keypress":return t.which!==32?null:(Rr=!0,Or);case"textInput":return e=t.data,e===Or&&Rr?null:e;default:return null}}function Mp(e,t){if(Kl)return e==="compositionend"||!jo&&Br(e,t)?(e=Cr(),Xi=To=qn=null,Kl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return _r&&t.locale!=="ko"?null:t.data;default:return null}}var Dp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function kr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Dp[e.type]:t==="textarea"}function Hr(e,t,n,l){$l?Il?Il.push(l):Il=[l]:$l=l,t=Ju(t,"onChange"),0<t.length&&(n=new Ii("onChange","change",null,n,l),e.push({event:n,listeners:t}))}var Za=null,$a=null;function Cp(e){Dm(e,0)}function Ji(e){var t=La(e);if(vr(t))return e}function qr(e,t){if(e==="change")return t}var Lr=!1;if(Nn){var wo;if(Nn){var Eo="oninput"in document;if(!Eo){var Gr=document.createElement("div");Gr.setAttribute("oninput","return;"),Eo=typeof Gr.oninput=="function"}wo=Eo}else wo=!1;Lr=wo&&(!document.documentMode||9<document.documentMode)}function Yr(){Za&&(Za.detachEvent("onpropertychange",Vr),$a=Za=null)}function Vr(e){if(e.propertyName==="value"&&Ji($a)){var t=[];Hr(t,$a,e,bo(e)),Dr(Cp,t)}}function jp(e,t,n){e==="focusin"?(Yr(),Za=t,$a=n,Za.attachEvent("onpropertychange",Vr)):e==="focusout"&&Yr()}function wp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ji($a)}function Ep(e,t){if(e==="click")return Ji(t)}function Ap(e,t){if(e==="input"||e==="change")return Ji(t)}function _p(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var _t=typeof Object.is=="function"?Object.is:_p;function Ia(e,t){if(_t(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),l=Object.keys(t);if(n.length!==l.length)return!1;for(l=0;l<n.length;l++){var a=n[l];if(!Oa.call(t,a)||!_t(e[a],t[a]))return!1}return!0}function Ao(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Qr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Xr(e,t){var n=Qr(e);e=0;for(var l;n;){if(n.nodeType===3){if(l=e+n.textContent.length,e<=t&&l>=t)return{node:n,offset:t-e};e=l}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Qr(n)}}function Zr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Zr(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function $r(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ao(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ao(e.document)}return t}function _o(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Op=Nn&&"documentMode"in document&&11>=document.documentMode,Jl=null,Oo=null,Ka=null,Ro=!1;function Ir(e,t,n){var l=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ro||Jl==null||Jl!==Ao(l)||(l=Jl,"selectionStart"in l&&_o(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Ka&&Ia(Ka,l)||(Ka=l,l=Ju(Oo,"onSelect"),0<l.length&&(t=new Ii("onSelect","select",null,t,n),e.push({event:t,listeners:l}),t.target=Jl)))}function xl(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Fl={animationend:xl("Animation","AnimationEnd"),animationiteration:xl("Animation","AnimationIteration"),animationstart:xl("Animation","AnimationStart"),transitionrun:xl("Transition","TransitionRun"),transitionstart:xl("Transition","TransitionStart"),transitioncancel:xl("Transition","TransitionCancel"),transitionend:xl("Transition","TransitionEnd")},Bo={},Kr={};Nn&&(Kr=document.createElement("div").style,"AnimationEvent"in window||(delete Fl.animationend.animation,delete Fl.animationiteration.animation,delete Fl.animationstart.animation),"TransitionEvent"in window||delete Fl.transitionend.transition);function vl(e){if(Bo[e])return Bo[e];if(!Fl[e])return e;var t=Fl[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Kr)return Bo[e]=t[n];return e}var Jr=vl("animationend"),Fr=vl("animationiteration"),Wr=vl("animationstart"),Rp=vl("transitionrun"),Bp=vl("transitionstart"),Up=vl("transitioncancel"),Pr=vl("transitionend"),ed=new Map,Uo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Uo.push("scrollEnd");function tn(e,t){ed.set(e,t),yl(t,[e])}var kp=0;function Mn(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=un.identifierPrefix;var n=kp++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function td(e){if(e==null||typeof e=="string")return e;var t=null,n=ya;if(n!==null)for(var l=0;l<n.length;l++){var a=e[n[l]];if(a!=null){if(a==="none")return"none";t=t==null?a:t+(" "+a)}}return t??e.default}function Dn(e,t){return e=td(e),t=td(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Fi=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Qt=[],Wl=0,ko=0;function Wi(){for(var e=Wl,t=ko=Wl=0;t<e;){var n=Qt[t];Qt[t++]=null;var l=Qt[t];Qt[t++]=null;var a=Qt[t];Qt[t++]=null;var i=Qt[t];if(Qt[t++]=null,l!==null&&a!==null){var u=l.pending;u===null?a.next=a:(a.next=u.next,u.next=a),l.pending=a}i!==0&&nd(n,a,i)}}function Pi(e,t,n,l){Qt[Wl++]=e,Qt[Wl++]=t,Qt[Wl++]=n,Qt[Wl++]=l,ko|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function Ho(e,t,n,l){return Pi(e,t,n,l),eu(e)}function bl(e,t){return Pi(e,null,null,t),eu(e)}function nd(e,t,n){e.lanes|=n;var l=e.alternate;l!==null&&(l.lanes|=n);for(var a=!1,i=e.return;i!==null;)i.childLanes|=n,l=i.alternate,l!==null&&(l.childLanes|=n),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(a=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,a&&t!==null&&(a=31-Et(n),e=i.hiddenUpdates,l=e[a],l===null?e[a]=[t]:l.push(t),t.lane=n|536870912),i):null}function eu(e){if(50<yi)throw yi=0,Vu=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Pl={};function Hp(e,t,n,l){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Nt(e,t,n,l){return new Hp(e,t,n,l)}function qo(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Cn(e,t){var n=e.alternate;return n===null?(n=Nt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ld(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function tu(e,t,n,l,a,i){var u=0;if(l=e,typeof l=="function")qo(l)&&(u=1);else if(typeof l=="string")u=fy(e,n,Se.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case dt:return e=Nt(31,n,t,a),e.elementType=dt,e.lanes=i,e;case rt:return Sl(n.children,a,i,t);case pt:u=8,a|=24;break;case qt:return e=Nt(12,n,t,a|2),e.elementType=qt,e.lanes=i,e;case Q:return e=Nt(13,n,t,a),e.elementType=Q,e.lanes=i,e;case $:return e=Nt(19,n,t,a),e.elementType=$,e.lanes=i,e;case Lt:case m:return e=a|32,e=Nt(30,n,t,e),e.elementType=m,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case Ge:u=10;break e;case Sn:u=9;break e;case _:u=11;break e;case ye:u=14;break e;case xe:u=16,l=null;break e}u=29,n=Error(s(130,e===null?"null":typeof e,"")),l=null}return t=Nt(u,n,t,a),t.elementType=e,t.type=l,t.lanes=i,t}function Sl(e,t,n,l){return e=Nt(7,e,l,t),e.lanes=n,e}function Lo(e,t,n){return e=Nt(6,e,null,t),e.lanes=n,e}function ad(e){var t=Nt(18,null,null,0);return t.stateNode=e,t}function Go(e,t,n){return t=Nt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var id=new WeakMap;function Xt(e,t){if(typeof e=="object"&&e!==null){var n=id.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Ri(t)},id.set(e,t),t)}return{value:e,source:t,stack:Ri(t)}}var ea=[],ta=0,nu=null,Ja=0,Zt=[],$t=0,Gn=null,dn=1,fn="";function jn(e,t){ea[ta++]=Ja,ea[ta++]=nu,nu=e,Ja=t}function ud(e,t,n){Zt[$t++]=dn,Zt[$t++]=fn,Zt[$t++]=Gn,Gn=e;var l=dn;e=fn;var a=32-Et(l)-1;l&=~(1<<a),n+=1;var i=32-Et(t)+a;if(30<i){var u=a-a%5;i=(l&(1<<u)-1).toString(32),l>>=u,a-=u,dn=1<<32-Et(t)+a|n<<a|l,fn=i+e}else dn=1<<i|n<<a|l,fn=e}function lu(e){e.return!==null&&(jn(e,1),ud(e,1,0))}function Yo(e){for(;e===nu;)nu=ea[--ta],ea[ta]=null,Ja=ea[--ta],ea[ta]=null;for(;e===Gn;)Gn=Zt[--$t],Zt[$t]=null,fn=Zt[--$t],Zt[$t]=null,dn=Zt[--$t],Zt[$t]=null}function od(e,t){Zt[$t++]=dn,Zt[$t++]=fn,Zt[$t++]=Gn,dn=t.id,fn=t.overflow,Gn=e}var We=null,Ae=null,oe=!1,Yn=null,It=!1,Vo=Error(s(519));function Vn(e){var t=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Fa(Xt(t,e)),Vo}function cd(e){var t=e.stateNode,n=e.type,l=e.memoizedProps;switch(t[lt]=e,t[Tt]=l,n){case"dialog":de("cancel",t),de("close",t);break;case"iframe":case"object":case"embed":de("load",t);break;case"video":case"audio":for(n=0;n<vi.length;n++)de(vi[n],t);break;case"source":de("error",t);break;case"img":case"image":case"link":de("error",t),de("load",t);break;case"details":de("toggle",t);break;case"input":de("invalid",t),br(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":de("invalid",t);break;case"textarea":de("invalid",t),zr(t,l.value,l.defaultValue,l.children)}n=l.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||l.suppressHydrationWarning===!0||Em(t.textContent,n)?(l.popover!=null&&(de("beforetoggle",t),de("toggle",t)),l.onScroll!=null&&de("scroll",t),l.onScrollEnd!=null&&de("scrollend",t),l.onClick!=null&&(t.onclick=rn),t=!0):t=!1,t||Vn(e,!0)}function au(e){for(We=e.return;We;)switch(We.tag){case 5:case 31:case 13:It=!1;return;case 27:case 3:It=!0;return;default:We=We.return}}function na(e){if(e!==We)return!1;if(!oe)return au(e),oe=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||vs(e.type,e.memoizedProps)),n=!n),n&&Ae&&Vn(e),au(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Ae=Km(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Ae=Km(e)}else t===27?(t=Ae,il(e.type)?(e=js,js=null,Ae=e):Ae=t):Ae=We?Jt(e.stateNode.nextSibling):null;return!0}function zl(){Ae=We=null,oe=!1}function Qo(){var e=Yn;return e!==null&&(Ct===null?Ct=e:Ct.push.apply(Ct,e),Yn=null),e}function Fa(e){Yn===null?Yn=[e]:Yn.push(e)}var Xo=Gt(null),Tl=null,wn=null;function Qn(e,t,n){je(Xo,t._currentValue),t._currentValue=n}function En(e){e._currentValue=Xo.current,Ye(Xo)}function iu(e,t,n){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===n)break;e=e.return}}function Zo(e,t,n,l){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var i=a.dependencies;if(i!==null){var u=a.child;i=i.firstContext;e:for(;i!==null;){var c=i;i=a;for(var r=0;r<t.length;r++)if(c.context===t[r]){i.lanes|=n,c=i.alternate,c!==null&&(c.lanes|=n),iu(i.return,n,e),l||(u=null);break e}i=c.next}}else if(a.tag===18){if(u=a.return,u===null)throw Error(s(341));u.lanes|=n,i=u.alternate,i!==null&&(i.lanes|=n),iu(u,n,e),u=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,u=a.alternate,u!==null&&(u.lanes|=n),iu(a.return,n,e),u=a.child,u=u!==null?u.sibling:null):u=a.child;if(u!==null)u.return=a;else for(u=a;u!==null;){if(u===e){u=null;break}if(a=u.sibling,a!==null){a.return=u.return,u=a;break}u=u.return}a=u}}function Nl(e,t,n,l){e=null;for(var a=t,i=!1;a!==null;){if(!i){if((a.flags&524288)!==0)i=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var u=a.alternate;if(u===null)throw Error(s(387));if(u=u.memoizedProps,u!==null){var c=a.type;_t(a.pendingProps.value,u.value)||(e!==null?e.push(c):e=[c])}}else if(a===fl.current){if(u=a.alternate,u===null)throw Error(s(387));u.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(Ca):e=[Ca])}a=a.return}return e!==null&&Zo(t,e,n,l),t.flags|=262144,e!==null}function uu(e){for(e=e.firstContext;e!==null;){if(!_t(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ml(e){Tl=e,wn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function at(e){return sd(Tl,e)}function ou(e,t){return Tl===null&&Ml(e),sd(e,t)}function sd(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},wn===null){if(e===null)throw Error(s(308));wn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else wn=wn.next=t;return n}var qp=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Lp=g.unstable_scheduleCallback,Gp=g.unstable_NormalPriority,Qe={$$typeof:Ge,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function $o(){return{controller:new qp,data:new Map,refCount:0}}function Wa(e){e.refCount--,e.refCount===0&&Lp(Gp,function(){e.controller.abort()})}function rd(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var l=t[e];n.indexOf(l)===-1&&n.push(l)}}}var Pa=null;function Yp(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var ei=null,Io=0,Dl=0,la=null;function Vp(e,t){if(ei===null){var n=ei=[];Io=0,Dl=rs(),la={status:"pending",value:void 0,then:function(l){n.push(l)}}}return Io++,t.then(dd,dd),t}function dd(){if(--Io===0&&(Pa=null,ei!==null)){la!==null&&(la.status="fulfilled");var e=ei;ei=null,Dl=0,la=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Qp(e,t){var n=[],l={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var a=0;a<n.length;a++)(0,n[a])(t)},function(a){for(l.status="rejected",l.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),l}var fd=q.S;q.S=function(e,t){if(im=ft(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Vp(e,t),Pa!==null)for(var n=Sa;n!==null;)rd(n,Pa),n=n.next;if(n=e.types,n!==null){for(var l=Sa;l!==null;)rd(l,n),l=l.next;if(Dl!==0){l=Pa,l===null&&(l=Pa=[]);for(var a=0;a<n.length;a++){var i=n[a];l.indexOf(i)===-1&&l.push(i)}}}fd!==null&&fd(e,t)};var Cl=Gt(null);function Ko(){var e=Cl.current;return e!==null?e:Ee.pooledCache}function cu(e,t){t===null?je(Cl,Cl.current):je(Cl,t.pool)}function md(){var e=Ko();return e===null?null:{parent:Qe._currentValue,pool:e}}var aa=Error(s(460)),Jo=Error(s(474)),su=Error(s(542)),ru={then:function(){}};function hd(e){return e=e.status,e==="fulfilled"||e==="rejected"}function pd(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(rn,rn),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,yd(e),e===void 0&&!("reason"in t)?Error(s(600)):e;default:if(typeof t.status=="string")t.then(rn,rn);else{if(e=Ee,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=l}},function(l){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,yd(e),e}throw wl=t,aa}}function jl(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(wl=n,aa):n}}var wl=null;function gd(){if(wl===null)throw Error(s(459));var e=wl;return wl=null,e}function yd(e){if(e===aa||e===su)throw Error(s(483))}var ia=null,ti=0;function du(e){var t=ti;return ti+=1,ia===null&&(ia=[]),pd(ia,e,t)}function Xn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function fu(e,t){throw t.$$typeof===ue?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function xd(e){function t(y,d){if(e){var v=y.deletions;v===null?(y.deletions=[d],y.flags|=16):v.push(d)}}function n(y,d){if(!e)return null;for(;d!==null;)t(y,d),d=d.sibling;return null}function l(y){for(var d=new Map;y!==null;)y.key===null?d.set(y.index,y):d.set(y.key,y),y=y.sibling;return d}function a(y,d){return y=Cn(y,d),y.index=0,y.sibling=null,y}function i(y,d,v){return y.index=v,e?(v=y.alternate,v!==null?(v=v.index,v<d?(y.flags|=2,d):v):(y.flags|=134217730,d)):(y.flags|=1048576,d)}function u(y){return e&&y.alternate===null&&(y.flags|=134217730),y}function c(y,d,v,N){return d===null||d.tag!==6?(d=Lo(v,y.mode,N),d.return=y,d):(d=a(d,v),d.return=y,d)}function r(y,d,v,N){var B=v.type;return B===rt?(y=S(y,d,v.props.children,N,v.key),Xn(y,v),y):d!==null&&(d.elementType===B||typeof B=="object"&&B!==null&&B.$$typeof===xe&&jl(B)===d.type)?(d=a(d,v.props),Xn(d,v),d.return=y,d):(d=tu(v.type,v.key,v.props,null,y.mode,N),Xn(d,v),d.return=y,d)}function x(y,d,v,N){return d===null||d.tag!==4||d.stateNode.containerInfo!==v.containerInfo||d.stateNode.implementation!==v.implementation?(d=Go(v,y.mode,N),d.return=y,d):(d=a(d,v.children||[]),d.return=y,d)}function S(y,d,v,N,B){return d===null||d.tag!==7?(d=Sl(v,y.mode,N,B),d.return=y,d):(d=a(d,v),d.return=y,d)}function M(y,d,v){if(typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint")return d=Lo(""+d,y.mode,v),d.return=y,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case St:return v=tu(d.type,d.key,d.props,null,y.mode,v),Xn(v,d),v.return=y,v;case ht:return d=Go(d,y.mode,v),d.return=y,d;case xe:return d=jl(d),M(y,d,v)}if(be(d)||Y(d))return d=Sl(d,y.mode,v,null),d.return=y,d;if(typeof d.then=="function")return M(y,du(d),v);if(d.$$typeof===Ge)return M(y,ou(y,d),v);fu(y,d)}return null}function p(y,d,v,N){var B=d!==null?d.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return B!==null?null:c(y,d,""+v,N);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case St:return v.key===B?r(y,d,v,N):null;case ht:return v.key===B?x(y,d,v,N):null;case xe:return v=jl(v),p(y,d,v,N)}if(be(v)||Y(v))return B!==null?null:S(y,d,v,N,null);if(typeof v.then=="function")return p(y,d,du(v),N);if(v.$$typeof===Ge)return p(y,d,ou(y,v),N);fu(y,v)}return null}function b(y,d,v,N,B){if(typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint")return y=y.get(v)||null,c(d,y,""+N,B);if(typeof N=="object"&&N!==null){switch(N.$$typeof){case St:return y=y.get(N.key===null?v:N.key)||null,r(d,y,N,B);case ht:return y=y.get(N.key===null?v:N.key)||null,x(d,y,N,B);case xe:return N=jl(N),b(y,d,v,N,B)}if(be(N)||Y(N))return y=y.get(v)||null,S(d,y,N,B,null);if(typeof N.then=="function")return b(y,d,v,du(N),B);if(N.$$typeof===Ge)return b(y,d,v,ou(d,N),B);fu(d,N)}return null}function w(y,d,v,N){for(var B=null,he=null,V=d,I=d=0,$e=null;V!==null&&I<v.length;I++){V.index>I?($e=V,V=null):$e=V.sibling;var ve=p(y,V,v[I],N);if(ve===null){V===null&&(V=$e);break}e&&V&&ve.alternate===null&&t(y,V),d=i(ve,d,I),he===null?B=ve:he.sibling=ve,he=ve,V=$e}if(I===v.length)return n(y,V),oe&&jn(y,I),B;if(V===null){for(;I<v.length;I++)V=M(y,v[I],N),V!==null&&(d=i(V,d,I),he===null?B=V:he.sibling=V,he=V);return oe&&jn(y,I),B}for(V=l(V);I<v.length;I++)$e=b(V,y,I,v[I],N),$e!==null&&(e&&(ve=$e.alternate,ve!==null&&V.delete(ve.key===null?I:ve.key)),d=i($e,d,I),he===null?B=$e:he.sibling=$e,he=$e);return e&&V.forEach(function(rl){return t(y,rl)}),oe&&jn(y,I),B}function k(y,d,v,N){if(v==null)throw Error(s(151));for(var B=null,he=null,V=d,I=d=0,$e=null,ve=v.next();V!==null&&!ve.done;I++,ve=v.next()){V.index>I?($e=V,V=null):$e=V.sibling;var rl=p(y,V,ve.value,N);if(rl===null){V===null&&(V=$e);break}e&&V&&rl.alternate===null&&t(y,V),d=i(rl,d,I),he===null?B=rl:he.sibling=rl,he=rl,V=$e}if(ve.done)return n(y,V),oe&&jn(y,I),B;if(V===null){for(;!ve.done;I++,ve=v.next())ve=M(y,ve.value,N),ve!==null&&(d=i(ve,d,I),he===null?B=ve:he.sibling=ve,he=ve);return oe&&jn(y,I),B}for(V=l(V);!ve.done;I++,ve=v.next())ve=b(V,y,I,ve.value,N),ve!==null&&(e&&($e=ve.alternate,$e!==null&&V.delete($e.key===null?I:$e.key)),d=i(ve,d,I),he===null?B=ve:he.sibling=ve,he=ve);return e&&V.forEach(function(Ny){return t(y,Ny)}),oe&&jn(y,I),B}function ie(y,d,v,N){if(typeof v=="object"&&v!==null&&v.type===rt&&v.key===null&&v.props.ref===void 0&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case St:e:{for(var B=v.key;d!==null;){if(d.key===B){if(B=v.type,B===rt){if(d.tag===7){n(y,d.sibling),N=a(d,v.props.children),Xn(N,v),N.return=y,y=N;break e}}else if(d.elementType===B||typeof B=="object"&&B!==null&&B.$$typeof===xe&&jl(B)===d.type){n(y,d.sibling),N=a(d,v.props),Xn(N,v),N.return=y,y=N;break e}n(y,d);break}else t(y,d);d=d.sibling}v.type===rt?(N=Sl(v.props.children,y.mode,N,v.key),Xn(N,v),N.return=y,y=N):(N=tu(v.type,v.key,v.props,null,y.mode,N),Xn(N,v),N.return=y,y=N)}return u(y);case ht:e:{for(B=v.key;d!==null;){if(d.key===B)if(d.tag===4&&d.stateNode.containerInfo===v.containerInfo&&d.stateNode.implementation===v.implementation){n(y,d.sibling),N=a(d,v.children||[]),N.return=y,y=N;break e}else{n(y,d);break}else t(y,d);d=d.sibling}N=Go(v,y.mode,N),N.return=y,y=N}return u(y);case xe:return v=jl(v),ie(y,d,v,N)}if(be(v))return w(y,d,v,N);if(Y(v)){if(B=Y(v),typeof B!="function")throw Error(s(150));return v=B.call(v),k(y,d,v,N)}if(typeof v.then=="function")return ie(y,d,du(v),N);if(v.$$typeof===Ge)return ie(y,d,ou(y,v),N);fu(y,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,d!==null&&d.tag===6?(n(y,d.sibling),N=a(d,v),N.return=y,y=N):(n(y,d),N=Lo(v,y.mode,N),N.return=y,y=N),u(y)):n(y,d)}return function(y,d,v,N){try{ti=0;var B=ie(y,d,v,N);return ia=null,B}catch(V){if(V===aa||V===su)throw V;var he=Nt(29,V,null,y.mode);return he.lanes=N,he.return=y,he}finally{}}}var El=xd(!0),vd=xd(!1),Zn=!1;function Fo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Wo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function $n(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function In(e,t,n){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(Te&2)!==0){var a=l.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),l.pending=t,t=eu(e),nd(e,null,n),t}return Pi(e,l,t,n),eu(e)}function ni(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,n|=l,t.lanes=n,ur(e,n)}}function Po(e,t){var n=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,n===l)){var a=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var u={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?a=i=u:i=i.next=u,n=n.next}while(n!==null);i===null?a=i=t:i=i.next=t}else a=i=t;n={baseState:l.baseState,firstBaseUpdate:a,lastBaseUpdate:i,shared:l.shared,callbacks:l.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var ec=!1;function li(){if(ec){var e=la;if(e!==null)throw e}}function ai(e,t,n,l){ec=!1;var a=e.updateQueue;Zn=!1;var i=a.firstBaseUpdate,u=a.lastBaseUpdate,c=a.shared.pending;if(c!==null){a.shared.pending=null;var r=c,x=r.next;r.next=null,u===null?i=x:u.next=x,u=r;var S=e.alternate;S!==null&&(S=S.updateQueue,c=S.lastBaseUpdate,c!==u&&(c===null?S.firstBaseUpdate=x:c.next=x,S.lastBaseUpdate=r))}if(i!==null){var M=a.baseState;u=0,S=x=r=null,c=i;do{var p=c.lane&-536870913,b=p!==c.lane;if(b?(me&p)===p:(l&p)===p){p!==0&&p===Dl&&(ec=!0),S!==null&&(S=S.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var w=e,k=c;p=t;var ie=n;switch(k.tag){case 1:if(w=k.payload,typeof w=="function"){M=w.call(ie,M,p);break e}M=w;break e;case 3:w.flags=w.flags&-65537|128;case 0:if(w=k.payload,p=typeof w=="function"?w.call(ie,M,p):w,p==null)break e;M=X({},M,p);break e;case 2:Zn=!0}}p=c.callback,p!==null&&(e.flags|=64,b&&(e.flags|=8192),b=a.callbacks,b===null?a.callbacks=[p]:b.push(p))}else b={lane:p,tag:c.tag,payload:c.payload,callback:c.callback,next:null},S===null?(x=S=b,r=M):S=S.next=b,u|=p;if(c=c.next,c===null){if(c=a.shared.pending,c===null)break;b=c,c=b.next,b.next=null,a.lastBaseUpdate=b,a.shared.pending=null}}while(!0);S===null&&(r=M),a.baseState=r,a.firstBaseUpdate=x,a.lastBaseUpdate=S,i===null&&(a.shared.lanes=0),tl|=u,e.lanes=u,e.memoizedState=M}}function bd(e,t){if(typeof e!="function")throw Error(s(191,e));e.call(t)}function Sd(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)bd(n[e],t)}var Kn=Gt(null),mu=Gt(0);function zd(e,t){e=Bn,je(mu,e),je(Kn,t),Bn=e|t.baseLanes}function tc(){je(mu,Bn),je(Kn,Kn.current)}function nc(){Bn=mu.current,Ye(Kn),Ye(mu)}var it=Gt(null),mt=null;function Jn(e){var t=e.alternate;je(ut,ut.current&1),je(it,e),mt===null&&(t===null||Kn.current!==null||t.memoizedState!==null)&&(mt=e)}function lc(e){je(ut,ut.current),je(it,e),mt===null&&(mt=e)}function Td(e){e.tag===22?(je(ut,ut.current),je(it,e),mt===null&&(mt=e)):Fn()}function Fn(){je(ut,ut.current),je(it,it.current)}function Ot(e){Ye(it),mt===e&&(mt=null),Ye(ut)}var ut=Gt(0);function ii(e,t){je(it,it.current),je(ut,t)}function ac(e){Ye(ut),Ye(it),mt===e&&(mt=null)}function hu(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Ds(n)||Cs(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var An=0,ae=null,we=null,Xe=null,pu=!1,ua=!1,Al=!1,gu=0,ui=0,oa=null,Xp=0;function Be(){throw Error(s(321))}function ic(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!_t(e[n],t[n]))return!1;return!0}function uc(e,t,n,l,a,i){return An=i,ae=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,q.H=e===null||e.memoizedState===null?of:cf,Al=!1,i=n(l,a),Al=!1,ua&&(i=Md(t,n,l,a)),Nd(e),i}function Nd(e){q.H=Tu;var t=we!==null&&we.next!==null;if(An=0,Xe=we=ae=null,pu=!1,ui=0,oa=null,t)throw Error(s(300));e===null||Ze||(e=e.dependencies,e!==null&&uu(e)&&(Ze=!0))}function Md(e,t,n,l){ae=e;var a=0;do{if(ua&&(oa=null),ui=0,ua=!1,25<=a)throw Error(s(301));if(a+=1,Xe=we=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}q.H=Pp,i=t(n,l)}while(ua);return i}function Zp(){var e=q.H,t=e.useState()[0];return t=typeof t.then=="function"?oi(t):t,e=e.useState()[0],(we!==null?we.memoizedState:null)!==e&&(ae.flags|=1024),t}function oc(){var e=gu!==0;return gu=0,e}function cc(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function sc(e){if(pu){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}pu=!1}An=0,Xe=we=ae=null,ua=!1,ui=gu=0,oa=null}function yt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Xe===null?ae.memoizedState=Xe=e:Xe=Xe.next=e,Xe}function qe(){if(we===null){var e=ae.alternate;e=e!==null?e.memoizedState:null}else e=we.next;var t=Xe===null?ae.memoizedState:Xe.next;if(t!==null)Xe=t,we=e;else{if(e===null)throw ae.alternate===null?Error(s(467)):Error(s(310));we=e,e={memoizedState:we.memoizedState,baseState:we.baseState,baseQueue:we.baseQueue,queue:we.queue,next:null},Xe===null?ae.memoizedState=Xe=e:Xe=Xe.next=e}return Xe}function yu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function oi(e){var t=ui;return ui+=1,oa===null&&(oa=[]),e=pd(oa,e,t),t=ae,(Xe===null?t.memoizedState:Xe.next)===null&&(t=t.alternate,q.H=t===null||t.memoizedState===null?of:cf),e}function xu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return oi(e);if(e.$$typeof===D)return;if(e.$$typeof===Ge)return at(e)}throw Error(s(438,String(e)))}function rc(e){var t=null,n=ae.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var l=ae.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=yu(),ae.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),l=0;l<e;l++)n[l]=cn;return t.index++,n}function _n(e,t){return typeof t=="function"?t(e):t}function vu(e){var t=qe();return dc(t,we,e)}function dc(e,t,n){var l=e.queue;if(l===null)throw Error(s(311));l.lastRenderedReducer=n;var a=e.baseQueue,i=l.pending;if(i!==null){if(a!==null){var u=a.next;a.next=i.next,i.next=u}t.baseQueue=a=i,l.pending=null}if(i=e.baseState,a===null)e.memoizedState=i;else{t=a.next;var c=u=null,r=null,x=t,S=!1;do{var M=x.lane&-536870913;if(M!==x.lane?(me&M)===M:(An&M)===M){var p=x.revertLane;if(p===0)r!==null&&(r=r.next={lane:0,revertLane:0,gesture:null,action:x.action,hasEagerState:x.hasEagerState,eagerState:x.eagerState,next:null}),M===Dl&&(S=!0);else if((An&p)===p){x=x.next,p===Dl&&(S=!0);continue}else M={lane:0,revertLane:x.revertLane,gesture:null,action:x.action,hasEagerState:x.hasEagerState,eagerState:x.eagerState,next:null},r===null?(c=r=M,u=i):r=r.next=M,ae.lanes|=p,tl|=p;M=x.action,Al&&n(i,M),i=x.hasEagerState?x.eagerState:n(i,M)}else p={lane:M,revertLane:x.revertLane,gesture:x.gesture,action:x.action,hasEagerState:x.hasEagerState,eagerState:x.eagerState,next:null},r===null?(c=r=p,u=i):r=r.next=p,ae.lanes|=M,tl|=M;x=x.next}while(x!==null&&x!==t);if(r===null?u=i:r.next=c,!_t(i,e.memoizedState)&&(Ze=!0,S&&(n=la,n!==null)))throw n;e.memoizedState=i,e.baseState=u,e.baseQueue=r,l.lastRenderedState=i}return a===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function fc(e){var t=qe(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var l=n.dispatch,a=n.pending,i=t.memoizedState;if(a!==null){n.pending=null;var u=a=a.next;do i=e(i,u.action),u=u.next;while(u!==a);_t(i,t.memoizedState)||(Ze=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,l]}function Dd(e,t,n){var l=ae,a=qe(),i=oe;if(i){if(n===void 0)throw Error(s(407));n=n()}else n=t();var u=!_t((we||a).memoizedState,n);if(u&&(a.memoizedState=n,Ze=!0),a=a.queue,pc(wd.bind(null,l,a,e),[e]),e=a.getSnapshot!==t||u||Xe!==null&&(Xe.memoizedState.tag&1)!==0,ca(e?9:8,{destroy:void 0},jd.bind(null,l,a,n,t),null),e){if(l.flags|=2048,Ee===null)throw Error(s(349));i||(An&127)!==0||Cd(l,t,n)}return n}function Cd(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ae.updateQueue,t===null?(t=yu(),ae.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function jd(e,t,n,l){t.value=n,t.getSnapshot=l,Ed(t)&&Ad(e)}function wd(e,t,n){return n(function(){Ed(t)&&Ad(e)})}function Ed(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!_t(e,n)}catch{return!0}}function Ad(e){var t=bl(e,2);t!==null&&jt(t,e,2)}function mc(e){var t=yt();if(typeof e=="function"){var n=e;if(e=n(),Al){Hn(!0);try{n()}finally{Hn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_n,lastRenderedState:e},t}function _d(e,t,n,l){return e.baseState=n,dc(e,we,typeof l=="function"?l:_n)}function $p(e,t,n,l,a){if(zu(e))throw Error(s(485));if(e=t.action,e!==null){var i={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};q.T!==null?n(!0):i.isTransition=!1,l(i),n=t.pending,n===null?(i.next=t.pending=i,Od(t,i)):(i.next=n.next,t.pending=n.next=i)}}function Od(e,t){var n=t.action,l=t.payload,a=e.state;if(t.isTransition){var i=q.T,u={};u.types=i!==null?i.types:null,q.T=u;try{var c=n(a,l),r=q.S;r!==null&&r(u,c),Rd(e,t,c)}catch(x){hc(e,t,x)}finally{i!==null&&u.types!==null&&(i.types=u.types),q.T=i}}else try{i=n(a,l),Rd(e,t,i)}catch(x){hc(e,t,x)}}function Rd(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(l){Bd(e,t,l)},function(l){return hc(e,t,l)}):Bd(e,t,n)}function Bd(e,t,n){t.status="fulfilled",t.value=n,Ud(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Od(e,n)))}function hc(e,t,n){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=n,Ud(t),t=t.next;while(t!==l)}e.action=null}function Ud(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function kd(e,t){return t}function Hd(e,t){if(oe){var n=Ee.formState;if(n!==null){e:{var l=ae;if(oe){if(Ae){t:{for(var a=Ae,i=It;a.nodeType!==8;){if(!i){a=null;break t}if(a=Jt(a.nextSibling),a===null){a=null;break t}}i=a.data,a=i==="F!"||i==="F"?a:null}if(a){Ae=Jt(a.nextSibling),l=a.data==="F!";break e}}Vn(l)}l=!1}l&&(t=n[0])}}return n=yt(),n.memoizedState=n.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:kd,lastRenderedState:t},n.queue=l,n=lf.bind(null,ae,l),l.dispatch=n,l=mc(!1),i=bc.bind(null,ae,!1,l.queue),l=yt(),a={state:t,dispatch:null,action:e,pending:null},l.queue=a,n=$p.bind(null,ae,a,i,n),a.dispatch=n,l.memoizedState=e,[t,n,!1]}function qd(e){var t=qe();return Ld(t,we,e)}function Ld(e,t,n){if(t=dc(e,t,kd)[0],e=vu(_n)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=oi(t)}catch(u){throw u===aa?su:u}else l=t;t=qe();var a=t.queue,i=a.dispatch;return n!==t.memoizedState&&(ae.flags|=2048,ca(9,{destroy:void 0},Ip.bind(null,a,n),null)),[l,i,e]}function Ip(e,t){e.action=t}function Gd(e){var t=qe(),n=we;if(n!==null)return Ld(t,n,e);qe(),t=t.memoizedState,n=qe();var l=n.queue.dispatch;return n.memoizedState=e,[t,l,!1]}function ca(e,t,n,l){return e={tag:e,create:n,deps:l,inst:t,next:null},t=ae.updateQueue,t===null&&(t=yu(),ae.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(l=n.next,n.next=e,e.next=l,t.lastEffect=e),e}function Yd(){return qe().memoizedState}function bu(e,t,n,l){var a=yt();ae.flags|=e,a.memoizedState=ca(1|t,{destroy:void 0},n,l===void 0?null:l)}function Su(e,t,n,l){var a=qe();l=l===void 0?null:l;var i=a.memoizedState.inst;we!==null&&l!==null&&ic(l,we.memoizedState.deps)?a.memoizedState=ca(t,i,n,l):(ae.flags|=e,a.memoizedState=ca(1|t,i,n,l))}function Vd(e,t){bu(8390656,8,e,t)}function pc(e,t){Su(2048,8,e,t)}function Kp(e){ae.flags|=4;var t=ae.updateQueue;if(t===null)t=yu(),ae.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Qd(e){var t=qe().memoizedState;return Kp({ref:t,nextImpl:e}),function(){if((Te&2)!==0)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function Xd(e,t){return Su(4,2,e,t)}function Zd(e,t){return Su(4,4,e,t)}function $d(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Id(e,t,n){n=n!=null?n.concat([e]):null,Su(4,4,$d.bind(null,t,e),n)}function gc(){}function Kd(e,t){var n=qe();t=t===void 0?null:t;var l=n.memoizedState;return t!==null&&ic(t,l[1])?l[0]:(n.memoizedState=[e,t],e)}function Jd(e,t){var n=qe();t=t===void 0?null:t;var l=n.memoizedState;if(t!==null&&ic(t,l[1]))return l[0];if(l=e(),Al){Hn(!0);try{e()}finally{Hn(!1)}}return n.memoizedState=[l,t],l}function yc(e,t,n){return n===void 0||(An&1073741824)!==0&&(me&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=om(),ae.lanes|=e,tl|=e,n)}function Fd(e,t,n,l){return _t(n,t)?n:Kn.current!==null?(e=yc(e,n,l),_t(e,t)||(Ze=!0),e):(An&106)===0||(An&1073741824)!==0&&(me&261930)===0?(Ze=!0,e.memoizedState=n):(e=om(),ae.lanes|=e,tl|=e,t)}function Wd(e,t,n,l,a){var i=F.p;F.p=i!==0&&8>i?i:8;var u=q.T,c={};c.types=u!==null?u.types:null,q.T=c,bc(e,!1,t,n);try{var r=a(),x=q.S;if(x!==null&&x(c,r),r!==null&&typeof r=="object"&&typeof r.then=="function"){var S=Qp(r,l);ci(e,t,S,kt(e))}else ci(e,t,l,kt(e))}catch(M){ci(e,t,{then:function(){},status:"rejected",reason:M},kt())}finally{F.p=i,u!==null&&c.types!==null&&(u.types=c.types),q.T=u}}function Jp(){}function xc(e,t,n,l){if(e.tag!==5)throw Error(s(476));var a=Pd(e).queue;Wd(e,a,t,wt,n===null?Jp:function(){return ef(e),n(l)})}function Pd(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:wt,baseState:wt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_n,lastRenderedState:wt},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_n,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ef(e){var t=Pd(e);t.next===null&&(t=e.alternate.memoizedState),ci(e,t.next.queue,{},kt())}function vc(){return at(Ca)}function tf(){return qe().memoizedState}function nf(){return qe().memoizedState}function Fp(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=kt();e=$n(n);var l=In(t,e,n);l!==null&&(jt(l,t,n),ni(l,t,n)),t={cache:$o()},e.payload=t;return}t=t.return}}function Wp(e,t,n){var l=kt();n={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},zu(e)?af(t,n):(n=Ho(e,t,n,l),n!==null&&(jt(n,e,l),uf(n,t,l)))}function lf(e,t,n){var l=kt();ci(e,t,n,l)}function ci(e,t,n,l){var a={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(zu(e))af(t,a);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var u=t.lastRenderedState,c=i(u,n);if(a.hasEagerState=!0,a.eagerState=c,_t(c,u))return Pi(e,t,a,0),Ee===null&&Wi(),!1}catch{}finally{}if(n=Ho(e,t,a,l),n!==null)return jt(n,e,l),uf(n,t,l),!0}return!1}function bc(e,t,n,l){if(l={lane:2,revertLane:rs(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},zu(e)){if(t)throw Error(s(479))}else t=Ho(e,n,l,2),t!==null&&jt(t,e,2)}function zu(e){var t=e.alternate;return e===ae||t!==null&&t===ae}function af(e,t){ua=pu=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function uf(e,t,n){if((n&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,n|=l,t.lanes=n,ur(e,n)}}var Tu={readContext:at,use:xu,useCallback:Be,useContext:Be,useEffect:Be,useImperativeHandle:Be,useLayoutEffect:Be,useInsertionEffect:Be,useMemo:Be,useReducer:Be,useRef:Be,useState:Be,useDebugValue:Be,useDeferredValue:Be,useTransition:Be,useSyncExternalStore:Be,useId:Be,useHostTransitionStatus:Be,useFormState:Be,useActionState:Be,useOptimistic:Be,useMemoCache:Be,useCacheRefresh:Be,useEffectEvent:Be},of={readContext:at,use:xu,useCallback:function(e,t){return yt().memoizedState=[e,t===void 0?null:t],e},useContext:at,useEffect:Vd,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,bu(4194308,4,$d.bind(null,t,e),n)},useLayoutEffect:function(e,t){return bu(4194308,4,e,t)},useInsertionEffect:function(e,t){bu(4,2,e,t)},useMemo:function(e,t){var n=yt();t=t===void 0?null:t;var l=e();if(Al){Hn(!0);try{e()}finally{Hn(!1)}}return n.memoizedState=[l,t],l},useReducer:function(e,t,n){var l=yt();if(n!==void 0){var a=n(t);if(Al){Hn(!0);try{n(t)}finally{Hn(!1)}}}else a=t;return l.memoizedState=l.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},l.queue=e,e=e.dispatch=Wp.bind(null,ae,e),[l.memoizedState,e]},useRef:function(e){var t=yt();return e={current:e},t.memoizedState=e},useState:function(e){e=mc(e);var t=e.queue,n=lf.bind(null,ae,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:gc,useDeferredValue:function(e,t){var n=yt();return yc(n,e,t)},useTransition:function(){var e=mc(!1);return e=Wd.bind(null,ae,e.queue,!0,!1),yt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var l=ae,a=yt();if(oe){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),Ee===null)throw Error(s(349));(me&127)!==0||Cd(l,t,n)}a.memoizedState=n;var i={value:n,getSnapshot:t};return a.queue=i,Vd(wd.bind(null,l,i,e),[e]),l.flags|=2048,ca(9,{destroy:void 0},jd.bind(null,l,i,n,t),null),n},useId:function(){var e=yt(),t=Ee.identifierPrefix;if(oe){var n=fn,l=dn;n=(l&~(1<<32-Et(l)-1)).toString(32)+n,t="_"+t+"R_"+n,n=gu++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=Xp++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:vc,useFormState:Hd,useActionState:Hd,useOptimistic:function(e){var t=yt();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=bc.bind(null,ae,!0,n),n.dispatch=t,[e,t]},useMemoCache:rc,useCacheRefresh:function(){return yt().memoizedState=Fp.bind(null,ae)},useEffectEvent:function(e){var t=yt(),n={impl:e};return t.memoizedState=n,function(){if((Te&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}},cf={readContext:at,use:xu,useCallback:Kd,useContext:at,useEffect:pc,useImperativeHandle:Id,useInsertionEffect:Xd,useLayoutEffect:Zd,useMemo:Jd,useReducer:vu,useRef:Yd,useState:function(){return vu(_n)},useDebugValue:gc,useDeferredValue:function(e,t){var n=qe();return Fd(n,we.memoizedState,e,t)},useTransition:function(){var e=vu(_n)[0],t=qe().memoizedState;return[typeof e=="boolean"?e:oi(e),t]},useSyncExternalStore:Dd,useId:tf,useHostTransitionStatus:vc,useFormState:qd,useActionState:qd,useOptimistic:function(e,t){var n=qe();return _d(n,we,e,t)},useMemoCache:rc,useCacheRefresh:nf,useEffectEvent:Qd},Pp={readContext:at,use:xu,useCallback:Kd,useContext:at,useEffect:pc,useImperativeHandle:Id,useInsertionEffect:Xd,useLayoutEffect:Zd,useMemo:Jd,useReducer:fc,useRef:Yd,useState:function(){return fc(_n)},useDebugValue:gc,useDeferredValue:function(e,t){var n=qe();return we===null?yc(n,e,t):Fd(n,we.memoizedState,e,t)},useTransition:function(){var e=fc(_n)[0],t=qe().memoizedState;return[typeof e=="boolean"?e:oi(e),t]},useSyncExternalStore:Dd,useId:tf,useHostTransitionStatus:vc,useFormState:Gd,useActionState:Gd,useOptimistic:function(e,t){var n=qe();return we!==null?_d(n,we,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:rc,useCacheRefresh:nf,useEffectEvent:Qd};function Sc(e,t,n,l){t=e.memoizedState,n=n(l,t),n=n==null?t:X({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var zc={enqueueSetState:function(e,t,n){e=e._reactInternals;var l=kt(),a=$n(l);a.payload=t,n!=null&&(a.callback=n),t=In(e,a,l),t!==null&&(jt(t,e,l),ni(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var l=kt(),a=$n(l);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=In(e,a,l),t!==null&&(jt(t,e,l),ni(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=kt(),l=$n(n);l.tag=2,t!=null&&(l.callback=t),t=In(e,l,n),t!==null&&(jt(t,e,n),ni(t,e,n))}};function sf(e,t,n,l,a,i,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,i,u):t.prototype&&t.prototype.isPureReactComponent?!Ia(n,l)||!Ia(a,i):!0}function rf(e,t,n,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,l),t.state!==e&&zc.enqueueReplaceState(t,t.state,null)}function _l(e,t){var n=t;if("ref"in t){n={};for(var l in t)l!=="ref"&&(n[l]=t[l])}if(e=e.defaultProps){n===t&&(n=X({},n));for(var a in e)n[a]===void 0&&(n[a]=e[a])}return n}function df(e){Fi(e)}function ff(e){console.error(e)}function mf(e){Fi(e)}function Nu(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function hf(e,t,n){try{var l=e.onCaughtError;l(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Tc(e,t,n){return n=$n(n),n.tag=3,n.payload={element:null},n.callback=function(){Nu(e,t)},n}function pf(e){return e=$n(e),e.tag=3,e}function gf(e,t,n,l){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var i=l.value;e.payload=function(){return a(i)},e.callback=function(){hf(t,n,l)}}var u=n.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){hf(t,n,l),typeof a!="function"&&(nl===null?nl=new Set([this]):nl.add(this));var c=l.stack;this.componentDidCatch(l.value,{componentStack:c!==null?c:""})})}function eg(e,t,n,l,a){if(n.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=n.alternate,t!==null&&Nl(t,n,a,!0),n=it.current,n!==null){switch(n.tag){case 31:case 13:case 19:return mt===null?Xu():n.alternate===null&&Ue===0&&(Ue=3),n.flags&=-257,n.flags|=65536,n.lanes=a,l===ru?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([l]):t.add(l),os(e,l,a)),!1;case 22:return n.flags|=65536,l===ru?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([l]):n.add(l)),os(e,l,a)),!1}throw Error(s(435,n.tag))}return os(e,l,a),Xu(),!1}if(oe)return t=it.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,l!==Vo&&(e=Error(s(422),{cause:l}),Fa(Xt(e,n)))):(l!==Vo&&(t=Error(s(423),{cause:l}),Fa(Xt(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,l=Xt(l,n),a=Tc(e.stateNode,l,a),Po(e,a),Ue!==4&&(Ue=2)),!1;var i=Error(s(520),{cause:l});if(i=Xt(i,n),gi===null?gi=[i]:gi.push(i),Ue!==4&&(Ue=2),t===null)return!0;l=Xt(l,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Tc(n.stateNode,l,e),Po(n,e),!1;case 1:if(t=n.type,i=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(nl===null||!nl.has(i))))return n.flags|=65536,a&=-a,n.lanes|=a,a=pf(a),gf(a,e,n,l),Po(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Nc=Error(s(461)),Ze=!1;function Ie(e,t,n,l){t.child=e===null?vd(t,null,n,l):El(t,e.child,n,l)}function yf(e,t,n,l,a){n=n.render;var i=t.ref;if("ref"in l){var u={};for(var c in l)c!=="ref"&&(u[c]=l[c])}else u=l;return Ml(t),l=uc(e,t,n,u,i,a),c=oc(),e!==null&&!Ze?(cc(e,t,a),On(e,t,a)):(oe&&c&&lu(t),t.flags|=1,Ie(e,t,l,a),t.child)}function xf(e,t,n,l,a){if(e===null){var i=n.type;return typeof i=="function"&&!qo(i)&&i.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=i,vf(e,t,i,l,a)):(e=tu(n.type,null,l,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!_c(e,a)){var u=i.memoizedProps;if(n=n.compare,n=n!==null?n:Ia,n(u,l)&&e.ref===t.ref)return On(e,t,a)}return t.flags|=1,e=Cn(i,l),e.ref=t.ref,e.return=t,t.child=e}function vf(e,t,n,l,a){if(e!==null){var i=e.memoizedProps;if(Ia(i,l)&&e.ref===t.ref)if(Ze=!1,t.pendingProps=l=i,_c(e,a))(e.flags&131072)!==0&&(Ze=!0);else return t.lanes=e.lanes,On(e,t,a)}return Mc(e,t,n,l,a)}function bf(e,t,n,l){var a=l.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|n:n,e!==null){for(l=t.child=e.child,a=0;l!==null;)a=a|l.lanes|l.childLanes,l=l.sibling;l=a&~i}else l=0,t.child=null;return Sf(e,t,i,n,l)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&cu(t,i!==null?i.cachePool:null),i!==null?zd(t,i):tc(),Td(t);else return l=t.lanes=536870912,Sf(e,t,i!==null?i.baseLanes|n:n,n,l)}else i!==null?(cu(t,i.cachePool),zd(t,i),Fn(),t.memoizedState=null):(e!==null&&cu(t,null),tc(),Fn());return Ie(e,t,a,n),t.child}function si(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Sf(e,t,n,l,a){var i=Ko();return i=i===null?null:{parent:Qe._currentValue,pool:i},t.memoizedState={baseLanes:n,cachePool:i},e!==null&&cu(t,null),tc(),Td(t),e!==null&&Nl(e,t,l,!0),t.childLanes=a,null}function Mu(e,t){return t=Du({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function zf(e,t,n){return El(t,e.child,null,n),e=Mu(t,t.pendingProps),e.flags|=2,Ot(t),t.memoizedState=null,e}function tg(e,t,n){var l=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(oe){if(l.mode==="hidden")return e=Mu(t,l),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},si(null,e);if(lc(t),(e=Ae)?(e=Im(e,It),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Gn!==null?{id:dn,overflow:fn}:null,retryLane:536870912,hydrationErrors:null},n=ad(e),n.return=t,t.child=n,We=t,Ae=null)):e=null,e===null)throw Vn(t);return t.lanes=536870912,null}return Mu(t,l)}var i=e.memoizedState;if(i!==null){var u=i.dehydrated;if(lc(t),a)if(t.flags&256)t.flags&=-257,t=zf(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558));else if(Ze||Nl(e,t,n,!1),a=(n&e.childLanes)!==0,Ze||a){if(Kn.current===null){if(l=Ee,l!==null&&(u=or(l,n),u!==0&&u!==i.retryLane))throw i.retryLane=u,bl(e,u),jt(l,e,u),Nc;Xu()}t=zf(e,t,n)}else e=i.treeContext,Ae=Jt(u.nextSibling),We=t,oe=!0,Yn=null,It=!1,e!==null&&od(t,e),t=Mu(t,l),t.flags|=134221824;return t}return e=Cn(e.child,{mode:l.mode,children:l.children}),e.ref=t.ref,t.child=e,e.return=t,e}function sa(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(s(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Mc(e,t,n,l,a){return Ml(t),n=uc(e,t,n,l,void 0,a),l=oc(),e!==null&&!Ze?(cc(e,t,a),On(e,t,a)):(oe&&l&&lu(t),t.flags|=1,Ie(e,t,n,a),t.child)}function Tf(e,t,n,l,a,i){return Ml(t),t.updateQueue=null,n=Md(t,l,n,a),Nd(e),l=oc(),e!==null&&!Ze?(cc(e,t,i),On(e,t,i)):(oe&&l&&lu(t),t.flags|=1,Ie(e,t,n,i),t.child)}function Nf(e,t,n,l,a){if(Ml(t),t.stateNode===null){var i=Pl,u=n.contextType;typeof u=="object"&&u!==null&&(i=at(u)),i=new n(l,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=zc,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=l,i.state=t.memoizedState,i.refs={},Fo(t),u=n.contextType,i.context=typeof u=="object"&&u!==null?at(u):Pl,i.state=t.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(Sc(t,n,u,l),i.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&zc.enqueueReplaceState(i,i.state,null),ai(t,l,i,a),li(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){i=t.stateNode;var c=t.memoizedProps,r=_l(n,c);i.props=r;var x=i.context,S=n.contextType;u=Pl,typeof S=="object"&&S!==null&&(u=at(S));var M=n.getDerivedStateFromProps;S=typeof M=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=t.pendingProps!==c,S||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||x!==u)&&rf(t,i,l,u),Zn=!1;var p=t.memoizedState;i.state=p,ai(t,l,i,a),li(),x=t.memoizedState,c||p!==x||Zn?(typeof M=="function"&&(Sc(t,n,M,l),x=t.memoizedState),(r=Zn||sf(t,n,r,l,p,x,u))?(S||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=x),i.props=l,i.state=x,i.context=u,l=r):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{i=t.stateNode,Wo(e,t),u=t.memoizedProps,S=_l(n,u),i.props=S,M=t.pendingProps,p=i.context,x=n.contextType,r=Pl,typeof x=="object"&&x!==null&&(r=at(x)),c=n.getDerivedStateFromProps,(x=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==M||p!==r)&&rf(t,i,l,r),Zn=!1,p=t.memoizedState,i.state=p,ai(t,l,i,a),li();var b=t.memoizedState;u!==M||p!==b||Zn||e!==null&&e.dependencies!==null&&uu(e.dependencies)?(typeof c=="function"&&(Sc(t,n,c,l),b=t.memoizedState),(S=Zn||sf(t,n,S,l,p,b,r)||e!==null&&e.dependencies!==null&&uu(e.dependencies))?(x||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(l,b,r),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(l,b,r)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=b),i.props=l,i.state=b,i.context=r,l=S):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),l=!1)}return i=l,sa(e,t),l=(t.flags&128)!==0,i||l?(i=t.stateNode,n=l&&typeof n.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&l?(t.child=El(t,e.child,null,a),t.child=El(t,null,n,a)):Ie(e,t,n,a),t.memoizedState=i.state,e=t.child):e=On(e,t,a),e}function Mf(e,t,n,l){return zl(),t.flags|=256,Ie(e,t,n,l),t.child}var Dc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Cc(e){return{baseLanes:e,cachePool:md()}}function jc(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Ut),e}function Df(e,t,n){var l=t.pendingProps,a=!1,i=(t.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(ut.current&2)!==0),u&&(a=!0,t.flags&=-129),u=(t.flags&32)!==0,t.flags&=-33,e===null){if(oe){if(a?Jn(t):Fn(),(e=Ae)?(e=Im(e,It),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Gn!==null?{id:dn,overflow:fn}:null,retryLane:536870912,hydrationErrors:null},n=ad(e),n.return=t,t.child=n,We=t,Ae=null)):e=null,e===null)throw Vn(t);return Cs(e)?t.lanes=32:t.lanes=536870912,null}return i=l.children,l=l.fallback,a?(Fn(),a=t.mode,i=Du({mode:"hidden",children:i},a),l=Sl(l,a,n,null),i.return=t,l.return=t,i.sibling=l,t.child=i,l=t.child,l.memoizedState=Cc(n),l.childLanes=jc(e,u,n),t.memoizedState=Dc,si(null,l)):(Jn(t),wc(t,i))}var c=e.memoizedState;if(c!==null){var r=c.dehydrated;if(r!==null)return ng(e,t,i,u,l,r,c,n)}return a?(Fn(),a=l.fallback,i=t.mode,c=e.child,r=c.sibling,l=Cn(c,{mode:"hidden",children:l.children}),l.subtreeFlags=c.subtreeFlags&1206910976,r!==null?a=Cn(r,a):(a=Sl(a,i,n,null),a.flags|=2),a.return=t,l.return=t,l.sibling=a,t.child=l,si(null,l),l=t.child,a=e.child.memoizedState,a===null?a=Cc(n):(i=a.cachePool,i!==null?(c=Qe._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=md(),a={baseLanes:a.baseLanes|n,cachePool:i}),l.memoizedState=a,l.childLanes=jc(e,u,n),t.memoizedState=Dc,si(e.child,l)):(Jn(t),n=e.child,e=n.sibling,n=Cn(n,{mode:"visible",children:l.children}),n.return=t,n.sibling=null,e!==null&&(u=t.deletions,u===null?(t.deletions=[e],t.flags|=16):u.push(e)),t.child=n,t.memoizedState=null,n)}function wc(e,t){return t=Du({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Du(e,t){return e=Nt(22,e,null,t),e.lanes=0,e}function Cu(e,t,n){return El(t,e.child,null,n),e=wc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function ng(e,t,n,l,a,i,u,c){if(n)return t.flags&256?(Jn(t),t.flags&=-257,Cu(e,t,c)):t.memoizedState!==null?(Fn(),t.child=e.child,t.flags|=128,null):(Fn(),i=a.fallback,u=t.mode,a=Du({mode:"visible",children:a.children},u),i=Sl(i,u,c,null),i.flags|=2,a.return=t,i.return=t,a.sibling=i,t.child=a,El(t,e.child,null,c),a=t.child,a.memoizedState=Cc(c),a.childLanes=jc(e,l,c),t.memoizedState=Dc,si(null,a));if(Jn(t),Cs(i)){if(l=i.nextSibling&&i.nextSibling.dataset,l)var r=l.dgst;return l=r,l!==""&&(a=Error(s(419)),a.stack="",a.digest=l,Fa({value:a,source:null,stack:null})),Cu(e,t,c)}if(Ze||Nl(e,t,c,!1),l=(c&e.childLanes)!==0,Ze||l){if(Kn.current!==null)return Cu(e,t,c);if(l=Ee,l!==null&&(a=or(l,c),a!==0&&a!==u.retryLane))throw u.retryLane=a,bl(e,a),jt(l,e,a),Nc;return Ds(i)||Xu(),Cu(e,t,c)}return Ds(i)?(t.flags|=192,t.child=e.child,null):(e=u.treeContext,Ae=Jt(i.nextSibling),We=t,oe=!0,Yn=null,It=!1,e!==null&&od(t,e),t=wc(t,a.children),t.flags|=134221824,t)}function Cf(e,t,n){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),iu(e.return,t,n)}function jf(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&hu(n)===null&&(t=e),e=e.sibling}return t}function ju(e,t,n,l,a,i){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:n,tailMode:a,treeForkCount:i}:(u.isBackwards=t,u.rendering=null,u.renderingStartTime=0,u.last=l,u.tail=n,u.tailMode=a,u.treeForkCount=i)}function Ec(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Ac(e,t,n){var l=t.pendingProps,a=l.revealOrder,i=l.tail;l=l.children;var u=ut.current;if(t.flags&128)return ii(t,u),null;var c=(u&2)!==0;if(c?(u=u&1|2,t.flags|=128):u&=1,ii(t,u),a==="backwards"&&e!==null?(Ec(e),Ie(e,t,l,n),Ec(e)):Ie(e,t,l,n),l=oe?Ja:0,!c&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Cf(e,n,t);else if(e.tag===19)Cf(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":n=jf(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null,Ec(t)),ju(t,!0,a,null,i,l);break;case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&hu(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}ju(t,!0,n,null,i,l);break;case"together":ju(t,!1,null,null,void 0,l);break;case"independent":t.memoizedState=null;break;default:n=jf(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),ju(t,!1,a,n,i,l)}return t.child}function wf(e,t,n){var l=t.pendingProps;return Qn(t,t.type,l.value),Ie(e,t,l.children,n),t.child}function On(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),tl|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Nl(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=Cn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Cn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function _c(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&uu(e)))}function lg(e,t,n){switch(t.tag){case 3:ml(t,t.stateNode.containerInfo),Qn(t,Qe,e.memoizedState.cache),zl();break;case 27:case 5:Ke(t);break;case 4:ml(t,t.stateNode.containerInfo);break;case 10:Qn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,lc(t),null;break;case 13:var l=t.memoizedState;if(l!==null){if(l.dehydrated!==null)return Jn(t),t.flags|=128,null;l=Nl(e,t,n,!1);var a=t.child.childLanes;return l||(n&a)!==0?Df(e,t,n):(Jn(t),e=On(e,t,n),e!==null?e.sibling:null)}Jn(t);break;case 19:if(t.flags&128)return Ac(e,t,n);if(a=(e.flags&128)!==0,l=(n&t.childLanes)!==0,l||(Nl(e,t,n,!1),l=(n&t.childLanes)!==0),a){if(l)return Ac(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),ii(t,ut.current),l)break;return null;case 22:return t.lanes=0,bf(e,t,n,t.pendingProps);case 24:Qn(t,Qe,e.memoizedState.cache)}return On(e,t,n)}function Ef(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ze=!0;else{if(!_c(e,n)&&(t.flags&128)===0)return Ze=!1,lg(e,t,n);Ze=(e.flags&131072)!==0}else Ze=!1,oe&&(t.flags&1048576)!==0&&ud(t,Ja,t.index);switch(t.lanes=0,t.tag){case 16:e:{var l=t.pendingProps;if(e=jl(t.elementType),t.type=e,typeof e=="function")qo(e)?(l=_l(e,l),t.tag=1,t=Nf(null,t,e,l,n)):(t.tag=0,t=Mc(null,t,e,l,n));else{if(e!=null){var a=e.$$typeof;if(a===_){t.tag=11,t=yf(null,t,e,l,n);break e}else if(a===ye){t.tag=14,t=xf(null,t,e,l,n);break e}else if(a===Ge){t.tag=10,t.type=e,t=wf(null,t,n);break e}}throw t=fe(e)||e,Error(s(306,t,""))}}return t;case 0:return Mc(e,t,t.type,t.pendingProps,n);case 1:return l=t.type,a=_l(l,t.pendingProps),Nf(e,t,l,a,n);case 3:e:{if(ml(t,t.stateNode.containerInfo),e===null)throw Error(s(387));l=t.pendingProps;var i=t.memoizedState;a=i.element,Wo(e,t),ai(t,l,null,n);var u=t.memoizedState;if(l=u.cache,Qn(t,Qe,l),l!==i.cache&&Zo(t,[Qe],n,!0),li(),l=u.element,i.isDehydrated)if(i={element:l,isDehydrated:!1,cache:u.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=Mf(e,t,l,n);break e}else if(l!==a){a=Xt(Error(s(424)),t),Fa(a),t=Mf(e,t,l,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ae=Jt(e.firstChild),We=t,oe=!0,Yn=null,It=!0,n=vd(t,null,l,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(zl(),l===a){t=On(e,t,n);break e}Ie(e,t,l,n)}t=t.child}return t;case 26:return sa(e,t),e===null?(n=t0(t.type,null,t.pendingProps,null))?t.memoizedState=n:oe||(t.stateNode=Rm(t.type,t.pendingProps,Wt.current,t)):t.memoizedState=t0(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ke(t),e===null&&oe&&(l=t.stateNode=Fm(t.type,t.pendingProps,Wt.current),We=t,It=!0,a=Ae,il(t.type)?(js=a,Ae=Jt(l.firstChild)):Ae=a),Ie(e,t,t.pendingProps.children,n),sa(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&oe&&((a=l=Ae)&&(l=Fg(l,t.type,t.pendingProps,It),l!==null?(t.stateNode=l,We=t,Ae=Jt(l.firstChild),It=!1,a=!0):a=!1),a||Vn(t)),Ke(t),a=t.type,i=t.pendingProps,u=e!==null?e.memoizedProps:null,l=i.children,vs(a,i)?l=null:u!==null&&vs(a,u)&&(t.flags|=32),t.memoizedState!==null&&(a=uc(e,t,Zp,null,null,n),Ca._currentValue=a),sa(e,t),Ie(e,t,l,n),t.child;case 6:return e===null&&oe&&((e=n=Ae)&&(n=Wg(n,t.pendingProps,It),n!==null?(t.stateNode=n,We=t,Ae=null,e=!0):e=!1),e||Vn(t)),null;case 13:return Df(e,t,n);case 4:return ml(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=El(t,null,l,n):Ie(e,t,l,n),t.child;case 11:return yf(e,t,t.type,t.pendingProps,n);case 7:return l=t.pendingProps,sa(e,t),Ie(e,t,l,n),t.child;case 8:return Ie(e,t,t.pendingProps.children,n),t.child;case 12:return Ie(e,t,t.pendingProps.children,n),t.child;case 10:return wf(e,t,n);case 9:return a=t.type._context,l=t.pendingProps.children,Ml(t),a=at(a),l=l(a),t.flags|=1,Ie(e,t,l,n),t.child;case 14:return xf(e,t,t.type,t.pendingProps,n);case 15:return vf(e,t,t.type,t.pendingProps,n);case 19:return Ac(e,t,n);case 31:return tg(e,t,n);case 22:return bf(e,t,n,t.pendingProps);case 24:return Ml(t),l=at(Qe),e===null?(a=Ko(),a===null&&(a=Ee,i=$o(),a.pooledCache=i,i.refCount++,i!==null&&(a.pooledCacheLanes|=n),a=i),t.memoizedState={parent:l,cache:a},Fo(t),Qn(t,Qe,a)):((e.lanes&n)!==0&&(Wo(e,t),ai(t,null,null,n),li()),a=e.memoizedState,i=t.memoizedState,a.parent!==l?(a={parent:l,cache:l},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Qn(t,Qe,l)):(l=i.cache,Qn(t,Qe,l),l!==a.cache&&Zo(t,[Qe],n,!0))),Ie(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=t.pendingProps,l.name!=null&&l.name!=="auto"?t.flags|=e===null?18882560:18874368:oe&&lu(t),e!==null&&e.memoizedProps.name!==l.name?t.flags|=4194816:sa(e,t),Ie(e,t,l.children,n),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function Rn(e){e.flags|=4}function Oc(e,t,n,l,a){var i;if((i=(e.mode&32)!==0)&&(i=n===null?i0(t,l):i0(t,l)&&(l.src!==n.src||l.srcSet!==n.srcSet)),i){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(dm())e.flags|=8192;else throw wl=ru,Jo}else e.flags&=-16777217}function Af(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!u0(t))if(dm())e.flags|=8192;else throw wl=ru,Jo}function wu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?ar():536870912,e.lanes|=t,ha|=t)}function ri(e,t){if(!oe)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,l=null;n!==null;)n.alternate!==null&&(l=n),n=n.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function _e(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,l=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,l|=a.subtreeFlags&1206910976,l|=a.flags&1206910976,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,l|=a.subtreeFlags,l|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=l,e.childLanes=n,t}function ag(e,t,n){var l=t.pendingProps;switch(Yo(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _e(t),null;case 1:return _e(t),null;case 3:return n=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),En(Qe),zt(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(na(t)?Rn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Qo())),_e(t),null;case 26:var a=t.type,i=t.memoizedState;return e===null?(Rn(t),i!==null?(_e(t),Af(t,i)):(_e(t),Oc(t,a,null,l,n))):i?i!==e.memoizedState?(Rn(t),_e(t),Af(t,i)):(_e(t),t.flags&=-16777217):(e=e.memoizedProps,e!==l&&Rn(t),_e(t),Oc(t,a,e,l,n)),null;case 27:if(Pt(t),n=Wt.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&Rn(t);else{if(!l){if(t.stateNode===null)throw Error(s(166));return _e(t),t.subtreeFlags&=-33554433,null}e=Se.current,na(t)?cd(t):(e=Fm(a,l,n),t.stateNode=e,Rn(t))}return _e(t),t.subtreeFlags&=-33554433,null;case 5:if(Pt(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&Rn(t);else{if(!l){if(t.stateNode===null)throw Error(s(166));return _e(t),t.subtreeFlags&=-33554433,null}if(i=Se.current,na(t))cd(t);else{var u=Si(Wt.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof l.is=="string"?u.createElement("select",{is:l.is}):u.createElement("select"),l.multiple?i.multiple=!0:l.size&&(i.size=l.size);break;default:i=typeof l.is=="string"?u.createElement(a,{is:l.is}):u.createElement(a)}}i[lt]=t,i[Tt]=l;e:for(u=t.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}t.stateNode=i;e:switch(ct(i,a,l),a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&Rn(t)}}return _e(t),t.subtreeFlags&=-33554433,Oc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&Rn(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(s(166));if(e=Wt.current,na(t)){if(e=t.stateNode,n=t.memoizedProps,l=null,a=We,a!==null)switch(a.tag){case 27:case 5:l=a.memoizedProps}e[lt]=t,e=!!(e.nodeValue===n||l!==null&&l.suppressHydrationWarning===!0||Em(e.nodeValue,n)),e||Vn(t,!0)}else e=Si(e).createTextNode(l),e[lt]=t,t.stateNode=e}return _e(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(l=na(t),n!==null){if(e===null){if(!l)throw Error(s(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[lt]=t}else zl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;_e(t),e=!1}else n=Qo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Ot(t),t):(Ot(t),null);if((t.flags&128)!==0)throw Error(s(558))}return _e(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=na(t),l!==null&&l.dehydrated!==null){if(e===null){if(!a)throw Error(s(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(s(317));a[lt]=t}else zl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;_e(t),a=!1}else a=Qo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Ot(t),t):(Ot(t),null)}return Ot(t),(t.flags&128)!==0?(t.lanes=n,t):(n=l!==null,e=e!==null&&e.memoizedState!==null,n&&(l=t.child,a=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(a=l.alternate.memoizedState.cachePool.pool),i=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(i=l.memoizedState.cachePool.pool),i!==a&&(l.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),wu(t,t.updateQueue),_e(t),null);case 4:return zt(),e===null&&hs(t.stateNode.containerInfo),t.flags|=67108864,_e(t),null;case 10:return En(t.type),_e(t),null;case 19:if(ac(t),l=t.memoizedState,l===null)return _e(t),null;if(a=(t.flags&128)!==0,i=l.rendering,i===null)if(a)ri(l,!1);else{if(Ue!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=hu(e),i!==null){for(t.flags|=128,ri(l,!1),e=i.updateQueue,t.updateQueue=e,wu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)ld(n,e),n=n.sibling;return ii(t,ut.current&1|2),oe&&jn(t,l.treeForkCount),t.child}e=e.sibling}l.tail!==null&&ft()>Gu&&(t.flags|=128,a=!0,ri(l,!1),t.lanes=4194304)}else{if(!a)if(e=hu(i),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,wu(t,e),ri(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!i.alternate&&!oe)return _e(t),null}else 2*ft()-l.renderingStartTime>Gu&&n!==536870912&&(t.flags|=128,a=!0,ri(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(e=l.last,e!==null?e.sibling=i:t.child=i,l.last=i)}if(l.tail!==null){e=l.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=ft(),e.sibling=null,i=ut.current,i=a?i&1|2:i&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!n||oe?ii(t,i):(n=i,je(it,t),je(ut,n),mt===null&&(mt=t)),oe&&jn(t,l.treeForkCount),e}return _e(t),null;case 22:case 23:return Ot(t),nc(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(n&536870912)!==0&&(t.flags&128)===0&&(_e(t),t.subtreeFlags&6&&(t.flags|=8192)):_e(t),n=t.updateQueue,n!==null&&wu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==n&&(t.flags|=2048),e!==null&&Ye(Cl),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),En(Qe),_e(t),null;case 25:return null;case 30:return t.flags|=33554432,_e(t),null}throw Error(s(156,t.tag))}function ig(e,t){switch(Yo(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return En(Qe),zt(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Pt(t),null;case 31:if(t.memoizedState!==null){if(Ot(t),t.alternate===null)throw Error(s(340));zl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Ot(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));zl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ac(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return zt(),null;case 10:return En(t.type),null;case 22:case 23:return Ot(t),nc(),e!==null&&Ye(Cl),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return En(Qe),null;case 25:return null;default:return null}}function _f(e,t){switch(Yo(t),t.tag){case 3:En(Qe),zt();break;case 26:case 27:case 5:Pt(t);break;case 4:zt();break;case 31:t.memoizedState!==null&&Ot(t);break;case 13:Ot(t);break;case 19:ac(t);break;case 10:En(t.type);break;case 22:case 23:Ot(t),nc(),e!==null&&Ye(Cl);break;case 24:En(Qe)}}function di(e,t){try{var n=t.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var a=l.next;n=a;do{if((n.tag&e)===e){l=void 0;var i=n.create,u=n.inst;l=i(),u.destroy=l}n=n.next}while(n!==a)}}catch(c){De(t,t.return,c)}}function Wn(e,t,n){try{var l=t.updateQueue,a=l!==null?l.lastEffect:null;if(a!==null){var i=a.next;l=i;do{if((l.tag&e)===e){var u=l.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,a=t;var r=n,x=c;try{x()}catch(S){De(a,r,S)}}}l=l.next}while(l!==i)}}catch(S){De(t,t.return,S)}}function Of(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Sd(t,n)}catch(l){De(e,e.return,l)}}}function Rf(e,t,n){n.props=_l(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(l){De(e,t,l)}}function mn(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var a=e.stateNode,i=Mn(e.memoizedProps,a);(a.ref===null||a.ref.name!==i)&&(a.ref=Gm(i)),l=a.ref;break;case 7:if(e.stateNode===null){var u=new Ht(e);h(e.child,!1,Kg,u,void 0,void 0),e.stateNode=u}l=e.stateNode;break;default:l=e.stateNode}typeof n=="function"?e.refCleanup=n(l):n.current=l}}catch(c){De(e,t,c)}}function ot(e,t){var n=e.ref,l=e.refCleanup;if(n!==null)if(typeof l=="function")try{l()}catch(a){De(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){De(e,t,a)}else n.current=null}function Eu(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)$m(e.stateNode,t[n])}function Bf(e){for(var t=e.return;t!==null&&(Bc(t)&&$m(e.stateNode,t.stateNode),!Rc(t));)t=t.return}function fi(e){for(var t=e.return;t!==null&&(Bc(t)&&Jg(e.stateNode,t.stateNode),!Rc(t));)t=t.return}function Rc(e){return e.tag===5||e.tag===3||e.tag===27}function Bc(e){return e&&e.tag===7&&e.stateNode!==null}function Uc(e){var t=e.type,n=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&l.focus();break e;case"img":n.src?l.src=n.src:n.srcSet&&(l.srcset=n.srcSet)}}catch(a){De(e,e.return,a)}}function kc(e,t,n){try{var l=e.stateNode;Ag(l,e.type,n,t),l[Tt]=t}catch(a){De(e,e.return,a)}}function Uf(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&il(e.type)||e.tag===4}function Hc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Uf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&il(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function qc(e,t,n,l){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(a),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=rn)),Eu(e,l),ze=!0;else if(a!==4&&(a===27&&(Eu(e,l),l=null,il(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(qc(e,t,n,l),e=e.sibling;e!==null;)qc(e,t,n,l),e=e.sibling}function Au(e,t,n,l){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?n.insertBefore(a,t):n.appendChild(a),Eu(e,l),ze=!0;else if(a!==4&&(a===27&&(Eu(e,l),l=null,il(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Au(e,t,n,l),e=e.sibling;e!==null;)Au(e,t,n,l),e=e.sibling}function kf(e){var t=e.stateNode,n=e.memoizedProps;try{for(var l=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);ct(t,l,n),t[lt]=e,t[Tt]=n}catch(i){De(e,e.return,i)}}var _u=!1,Rt=null;function Hf(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(_u=!0)}var hn=null;function qf(){var e=hn;return hn=null,e}var Mt=0;function ra(e,t,n,l,a){return Mt=0,Lf(e.child,t,n,l,a)}function Lf(e,t,n,l,a){for(var i=!1;e!==null;){if(e.tag===5){var u=e.stateNode;if(l!==null){var c=zs(u);l.push(c),c.view&&(i=!0)}else i||zs(u).view&&(i=!0);_u=!0,qm(u,Mt===0?t:t+"_"+Mt,n),Mt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||Lf(e.child,t,n,l,a)&&(i=!0));e=e.sibling}return i}function pn(e,t){for(;e!==null;)e.tag===5?Lm(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||pn(e.child,t)),e=e.sibling}function Ou(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Ou(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(s(544));var n=t.name;t=Dn(t.default,t.share),t!=="none"&&(ra(e,n,t,null,!1)||pn(e.child,!1))}e=e.sibling}}function Lc(e,t){if(e.tag===30){var n=e.stateNode,l=e.memoizedProps,a=Mn(l,n),i=Dn(l.default,n.paired?l.share:l.enter);i!=="none"?ra(e,a,i,null,!1)?(Ou(e),n.paired||t||xa(e,l.onEnter)):pn(e.child,!1):Ou(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Lc(e,t),e=e.sibling;else Ou(e)}function Gc(e){if(Rt!==null&&Rt.size!==0){var t=Rt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,l=n.name;if(l!=null&&l!=="auto"){var a=t.get(l);if(a!==void 0){var i=Dn(n.default,n.share);if(i!=="none"&&(ra(e,l,i,null,!1)?(i=e.stateNode,a.paired=i,i.paired=a,xa(e,n.onShare)):pn(e.child,!1)),t.delete(l),t.size===0)break}}}Gc(e)}e=e.sibling}}}function Yc(e){if(e.tag===30){var t=e.memoizedProps,n=Mn(t,e.stateNode),l=Rt!==null?Rt.get(n):void 0,a=Dn(t.default,l!==void 0?t.share:t.exit);a!=="none"&&(ra(e,n,a,null,!1)?l!==void 0?(a=e.stateNode,l.paired=a,a.paired=l,Rt.delete(n),xa(e,t.onShare)):xa(e,t.onExit):pn(e.child,!1)),Rt!==null&&Gc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Yc(e),e=e.sibling;else Rt!==null&&Gc(e)}function Gf(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Mn(t,e.stateNode);t=Dn(t.default,t.update),e.flags&=-5,t!=="none"&&ra(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Gf(e);e=e.sibling}}function Vc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,pn(e.child,!1))}Vc(e)}e=e.sibling}}function Ru(e){if(e.tag===30)e.stateNode.paired=null,pn(e.child,!1),Vc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ru(e),e=e.sibling;else Vc(e)}function Yf(e){for(e=e.child;e!==null;)e.tag===30?pn(e.child,!1):(e.subtreeFlags&33554432)!==0&&Yf(e),e=e.sibling}function Qc(e,t,n,l,a,i,u){for(var c=!1;t!==null;){if(t.tag===5){var r=t.stateNode;if(i!==null&&Mt<i.length){var x=i[Mt],S=zs(r);(x.view||S.view)&&(c=!0);var M;if(M=(e.flags&4)===0)if(S.clip)M=!0;else{M=x.rect;var p=S.rect;M=M.y!==p.y||M.x!==p.x||M.height!==p.height||M.width!==p.width}M&&(e.flags|=4),S.abs?S=!x.abs:(x=x.rect,S=S.rect,S=x.height!==S.height||x.width!==S.width),S&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&qm(r,Mt===0?n:n+"_"+Mt,a),c&&(e.flags&4)!==0||(hn===null&&(hn=[]),hn.push(r,Mt===0?l:l+"_"+Mt,t.memoizedProps)),Mt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u?e.flags|=t.flags&32:Qc(e,t.child,n,l,a,i,u)&&(c=!0));t=t.sibling}return c}function Vf(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,l=e.stateNode,a=Mn(n,l),i=Dn(n.default,n.update),u;u=e.memoizedState,e.memoizedState=null,l=e;var c=e.child;Mt=0,a=Qc(l,c,a,a,i,u,!1),(e.flags&4)!==0&&a&&xa(e,n.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Vf(e);e=e.sibling}}var Pe=!1,Ne=!1,gn=!1,Xc=!1,Qf=typeof WeakSet=="function"?WeakSet:Set,et=null,yn=!1,mi=!1,Bu=!1,Zc=!1;function ug(e,t,n){if(e=e.containerInfo,ys=ja,e=$r(e),_o(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var a=l.getSelection&&l.getSelection();if(a&&a.rangeCount!==0){l=a.anchorNode;var i=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{l.nodeType,u.nodeType}catch{l=null;break e}var c=0,r=-1,x=-1,S=0,M=0,p=e,b=null;t:for(;;){for(var w;p!==l||i!==0&&p.nodeType!==3||(r=c+i),p!==u||a!==0&&p.nodeType!==3||(x=c+a),p.nodeType===3&&(c+=p.nodeValue.length),(w=p.firstChild)!==null;)b=p,p=w;for(;;){if(p===e)break t;if(b===l&&++S===i&&(r=c),b===u&&++M===a&&(x=c),(w=p.nextSibling)!==null)break;p=b,b=p.parentNode}p=w}l=r===-1||x===-1?null:{start:r,end:x}}else l=null}l=l||{start:0,end:0}}else l=null;for(xs={focusedElem:e,selectionRange:l},ja=!1,n=(n&335544064)===n,et=t,t=n?9270:1024;et!==null;){if(e=et,n&&(l=e.deletions,l!==null))for(i=0;i<l.length;i++)n&&Yc(l[i]);if(e.alternate===null&&(e.flags&2)!==0)n&&Hf(e),Uu(n);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&n&&Yc(l),Uu(n);continue}else if(l!==null&&l.memoizedState!==null){n&&Hf(e),Uu(n);continue}}l=e.child,(e.subtreeFlags&t)!==0&&l!==null?(l.return=e,et=l):(n&&Gf(e),Uu(n))}}Rt=null}function Uu(e){for(;et!==null;){var t=et,n=e,l=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((a&1024)!==0&&l!==null){n=void 0,a=l.memoizedProps,l=l.memoizedState;var i=t.stateNode;try{var u=_l(t.type,a);n=i.getSnapshotBeforeUpdate(u,l),i.__reactInternalSnapshotBeforeUpdate=n}catch(c){De(t,t.return,c)}}break;case 3:if((a&1024)!==0){if(l=t.stateNode.containerInfo,n=l.nodeType,n===9)Ms(l);else if(n===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":Ms(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&l!==null&&(n=Mn(l.memoizedProps,l.stateNode),a=t.memoizedProps,a=Dn(a.default,a.update),a!=="none"&&ra(l,n,a,l.memoizedState=[],!0));break;default:if((a&1024)!==0)throw Error(s(163))}if(l=t.sibling,l!==null){l.return=t.return,et=l;break}et=t.return}}function Xf(e,t,n){var l=n.flags;switch(n.tag){case 0:case 11:case 15:xn(e,n),l&4&&di(5,n);break;case 1:if(xn(e,n),l&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(u){De(n,n.return,u)}else{var a=_l(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(u){De(n,n.return,u)}}l&64&&Of(n),l&512&&mn(n,n.return);break;case 3:if(xn(e,n),l&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Sd(e,t)}catch(u){De(n,n.return,u)}}break;case 27:t===null&&l&4&&kf(n);case 26:case 5:xn(e,n),t===null&&l&4&&Uc(n),l&512&&mn(n,n.return);break;case 12:xn(e,n);break;case 31:xn(e,n),l&4&&Kf(e,n);break;case 13:xn(e,n),l&4&&Jf(e,n),l&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=xg.bind(null,n),Pg(e,n))));break;case 22:if(l=n.memoizedState!==null||Pe,!l){var i=t!==null&&t.memoizedState!==null||Ne;t=Pe,a=Ne,Pe=l,(Ne=i)&&!a?(l=2,(n.subtreeFlags&8772)!==0&&(l|=1),an(e,n,l)):xn(e,n),Pe=t,Ne=a}break;case 30:xn(e,n),l&512&&mn(n,n.return);break;case 7:l&512&&mn(n,n.return);default:xn(e,n)}}function $c(e,t){for(e=e.child;e!==null;)Zf(e,t),e=e.sibling}function Zf(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var l=n.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var a=e.stateNode,i=e.memoizedProps.style,u=i!=null&&i.hasOwnProperty("display")?i.display:null;a.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(r){De(e,e.return,r)}Ic(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,ze=!0}catch(r){De(e,e.return,r)}break;case 18:try{var c=e.stateNode;t?Hm(c,!0):Hm(e.stateNode,!1)}catch(r){De(e,e.return,r)}break;case 22:case 23:e.memoizedState===null&&$c(e,t);break;default:$c(e,t)}}function Ic(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,l=t;switch(n.tag){case 4:Zf(n,l);break e;case 22:n.memoizedState===null&&Ic(n,l);break e;default:Ic(n,l)}}e=e.sibling}}function $f(e){var t=e.alternate;t!==null&&(e.alternate=null,$f(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Gi(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Oe=null,Dt=!1;function nn(e,t,n){for(n=n.child;n!==null;)If(e,t,n),n=n.sibling}function If(e,t,n){if(Je&&typeof Je.onCommitFiberUnmount=="function")try{Je.onCommitFiberUnmount(sn,n)}catch{}switch(n.tag){case 26:Ne||ot(n,t),nn(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Ne&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Ne||ot(n,t),fi(n);var l=Oe,a=Dt;il(n.type)&&(Oe=n.stateNode,Dt=!1),nn(e,t,n),Wm(n.stateNode,n.type,n.memoizedProps),Oe=l,Dt=a;break;case 5:Ne||ot(n,t),fi(n);case 6:if(n.tag===6&&fi(n),l=Oe,a=Dt,Oe=null,nn(e,t,n),Oe=l,Dt=a,Oe!==null)if(Dt)try{(Oe.nodeType===9?Oe.body:Oe.nodeName==="HTML"?Oe.ownerDocument.body:Oe).removeChild(n.stateNode),ze=!0}catch(i){De(n,t,i)}else try{Oe.removeChild(n.stateNode),ze=!0}catch(i){De(n,t,i)}break;case 18:Oe!==null&&(Dt?(e=Oe,km(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),wa(e)):km(Oe,n.stateNode));break;case 4:l=Oe,a=Dt,Oe=n.stateNode.containerInfo,Dt=!0,nn(e,t,n),Oe=l,Dt=a;break;case 0:case 11:case 14:case 15:Wn(2,n,t),Ne||Wn(4,n,t),nn(e,t,n);break;case 1:Ne||(ot(n,t),l=n.stateNode,typeof l.componentWillUnmount=="function"&&Rf(n,t,l)),nn(e,t,n);break;case 21:nn(e,t,n);break;case 22:Ne=(l=Ne)||n.memoizedState!==null,nn(e,t,n),Ne=l;break;case 30:ot(n,t),nn(e,t,n);break;case 7:Ne||ot(n,t),nn(e,t,n);break;default:nn(e,t,n)}}function Kf(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{wa(e)}catch(n){De(t,t.return,n)}}}function Jf(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{wa(e)}catch(n){De(t,t.return,n)}}function og(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Qf),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Qf),t;default:throw Error(s(435,e.tag))}}function ku(e,t){var n=og(e);t.forEach(function(l){if(!n.has(l)){n.add(l);var a=vg.bind(null,e,l);l.then(a,a)}})}function xt(e,t,n){var l=t.deletions;if(l!==null)for(var a=0;a<l.length;a++){var i=l[a],u=e,c=t,r=c;e:for(;r!==null;){switch(r.tag){case 27:if(il(r.type)){Oe=r.stateNode,Dt=!1;break e}break;case 5:Oe=r.stateNode,Dt=!1;break e;case 3:case 4:Oe=r.stateNode.containerInfo,Dt=!0;break e}r=r.return}if(Oe===null)throw Error(s(160));If(u,c,i),Oe=null,Dt=!1,u=i.alternate,u!==null&&(u.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Ff(t,e,n),t=t.sibling}var ln=null;function Ff(e,t,n){var l=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var i=0;i<l.length;i++){var u=l[i];u.ref.impl=u.nextImpl}xt(t,e,n),vt(e),a&4&&(Wn(3,e,e.return),di(3,e),Wn(5,e,e.return));break;case 1:xt(t,e,n),vt(e),a&512&&(Ne||l===null||ot(l,l.return)),a&64&&Pe&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(i=ln,xt(t,e,n),vt(e),a&512&&(Ne||l===null||ot(l,l.return)),a&4)if(a=l!==null?l.memoizedState:null,n=e.memoizedState,l===null)if(n===null)if(e.stateNode===null)if(Pe)e.stateNode=Rm(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=i.ownerDocument||i;t:switch(t){case"title":l=a.getElementsByTagName("title")[0],(!l||l[qa]||l[lt]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=a.createElement(t),a.head.insertBefore(l,a.querySelector("head > title"))),ct(l,t,n),l[lt]=e,Fe(l),t=l;break e;case"link":if(i=a0("link","href",a).get(t+(n.href||""))){for(u=0;u<i.length;u++)if(l=i[u],l.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&l.getAttribute("rel")===(n.rel==null?null:n.rel)&&l.getAttribute("title")===(n.title==null?null:n.title)&&l.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){i.splice(u,1);break t}}l=a.createElement(t),ct(l,t,n),a.head.appendChild(l);break;case"meta":if(i=a0("meta","content",a).get(t+(n.content||""))){for(u=0;u<i.length;u++)if(l=i[u],l.getAttribute("content")===(n.content==null?null:""+n.content)&&l.getAttribute("name")===(n.name==null?null:n.name)&&l.getAttribute("property")===(n.property==null?null:n.property)&&l.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&l.getAttribute("charset")===(n.charSet==null?null:n.charSet)){i.splice(u,1);break t}}l=a.createElement(t),ct(l,t,n),a.head.appendChild(l);break;default:throw Error(s(468,t))}l[lt]=e,Fe(l),t=l}e.stateNode=t}else Pe||_s(i,e.type,e.stateNode);else e.stateNode=l0(i,n,e.memoizedProps);else a!==n?(a===null?(t=l.stateNode,t===null||Ne||t.parentNode.removeChild(t)):a.count--,n===null?Pe||_s(i,e.type,e.stateNode):l0(i,n,e.memoizedProps)):n===null&&e.stateNode!==null&&kc(e,e.memoizedProps,l.memoizedProps);break;case 27:xt(t,e,n),vt(e),a&512&&(Ne||l===null||ot(l,l.return)),l!==null&&a&4&&kc(e,e.memoizedProps,l.memoizedProps);break;case 5:if(i=gn,gn=!1,xt(t,e,n),gn=i,vt(e),a&512&&(Ne||l===null||ot(l,l.return)),e.flags&32){t=e.stateNode;try{Zl(t,""),ze=!0}catch(S){De(e,e.return,S)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,kc(e,t,l!==null?l.memoizedProps:t)),a&1024&&(Xc=!0);break;case 6:if(xt(t,e,n),vt(e),a&4){if(e.stateNode===null)throw Error(s(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,ze=!0}catch(S){De(e,e.return,S)}}break;case 3:if(ze=!1,Wu=null,i=ln,ln=zi(t.containerInfo),xt(t,e,n),ln=i,vt(e),a&4&&l!==null&&l.memoizedState.isDehydrated)try{wa(t.containerInfo)}catch(S){De(e,e.return,S)}Xc&&(Xc=!1,Wf(e)),ze=!1;break;case 4:a=gn,gn=Pe,l=yr(),i=ln,ln=zi(e.stateNode.containerInfo),xt(t,e,n),vt(e),ln=i,ze&&mi&&(Bu=!0),ze=l,gn=a;break;case 12:xt(t,e,n),vt(e);break;case 31:xt(t,e,n),vt(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 13:xt(t,e,n),vt(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Lu=ft()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 22:i=e.memoizedState!==null,u=l!==null&&l.memoizedState!==null;var c=Pe,r=Ne,x=gn;Pe=c||i,gn=x||i,Ne=r||u,xt(t,e,n),Ne=r,gn=x,Pe=c,vt(e),a&8192&&(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,!i||l===null||u||Pe||Ne||(t=u||Ne,n=Pe,l=Ne,Pe=i||Pe,Ne=t,Pn(e,2),Pe=n,Ne=l),!i&&gn||$c(e,i)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ku(e,n))));break;case 19:xt(t,e,n),vt(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 30:a&512&&(Ne||l===null||ot(l,l.return)),a=yr(),i=mi,u=(n&335544064)===n,c=e.memoizedProps,mi=u&&Dn(c.default,c.update)!=="none",xt(t,e,n),vt(e),u&&l!==null&&ze&&(e.flags|=4),mi=i,ze=a;break;case 21:break;case 7:a&512&&(Ne||l===null||ot(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:xt(t,e,n),vt(e)}}function vt(e){var t=e.flags;if(t&2){try{for(var n,l=e.return;l!==null;){if(Uf(l)){n=l;break}l=l.return}l=null;for(var a=e.return;a!==null;){if(Bc(a)){var i=a.stateNode;l===null?l=[i]:l.push(i)}if(Rc(a))break;a=a.return}var u=l;if(n==null)throw Error(s(160));switch(n.tag){case 27:var c=n.stateNode,r=Hc(e);Au(e,r,c,u);break;case 5:var x=n.stateNode;n.flags&32&&(Zl(x,""),n.flags&=-33);var S=Hc(e);Au(e,S,x,u);break;case 3:case 4:var M=n.stateNode.containerInfo,p=Hc(e);qc(e,p,M,u);break;default:throw Error(s(161))}}catch(b){De(e,e.return,b)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Wf(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Wf(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,ja=!0,t.reset(),ja=!1),e=e.sibling}}function da(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Pf(t,e),t=t.sibling;else Vf(t)}function Pf(e,t){var n=e.alternate;if(n===null)Lc(e,!1);else switch(e.tag){case 3:if(Zc=yn=!1,qf(),da(t,e),!yn&&!Bu){if(e=hn,e!==null)for(var l=0;l<e.length;l+=3){n=e[l];var a=e[l+1];Lm(n,e[l+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Zc=!0}hn=null;break;case 5:da(t,e);break;case 4:l=yn,yn=!1,da(t,e),yn&&(Bu=!0),yn=l;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Lc(e,!1):da(t,e));break;case 30:l=yn,a=qf(),yn=!1,da(t,e),yn&&(e.flags|=4);var i=e.memoizedProps,u=e.stateNode;t=Mn(i,u),u=Mn(n.memoizedProps,u);var c=Dn(i.default,i.update);c==="none"?t=!1:(i=n.memoizedState,n.memoizedState=null,n=e.child,Mt=0,t=Qc(e,n,t,u,c,i,!0),Mt!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(xa(e,e.memoizedProps.onUpdate),hn=a):a!==null&&(a.push.apply(a,hn),hn=a),yn=(e.flags&32)!==0?!0:l;break;default:da(t,e)}}function xn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Xf(e,t.alternate,t),t=t.sibling}function Pn(e,t){for(e=e.child;e!==null;){var n=e,l=t;switch(n.tag){case 0:case 11:case 14:case 15:Wn(4,n,n.return),Pn(n,l);break;case 1:ot(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&Rf(n,n.return,a),Pn(n,l);break;case 27:(l&2)!==0&&Wm(n.stateNode,n.type,n.memoizedProps);case 5:ot(n,n.return),n.tag!==5&&n.tag!==27||fi(n),Pn(n,l);break;case 6:fi(n);break;case 26:ot(n,n.return),a=n.stateNode,n.memoizedState!==null||a===null||Ne||a.parentNode.removeChild(a),Pn(n,l);break;case 22:n.memoizedState===null&&Pn(n,l);break;case 30:ot(n,n.return),Pn(n,l);break;case 7:ot(n,n.return);default:Pn(n,l)}e=e.sibling}}function an(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var l=t.alternate,a=e,i=t,u=i.flags,c=(n&1)!==0;switch(i.tag){case 0:case 11:case 15:an(a,i,n),di(4,i);break;case 1:if(an(a,i,n),l=i,a=l.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(S){De(l,l.return,S)}if(l=i,a=l.updateQueue,a!==null){var r=l.stateNode;try{var x=a.shared.hiddenCallbacks;if(x!==null)for(a.shared.hiddenCallbacks=null,a=0;a<x.length;a++)bd(x[a],r)}catch(S){De(l,l.return,S)}}c&&u&64&&Of(i),mn(i,i.return);break;case 27:(n&2)!==0&&kf(i);case 5:i.tag!==5&&i.tag!==27||Bf(i),an(a,i,n),c&&l===null&&u&4&&Uc(i),mn(i,i.return);break;case 6:Bf(i);break;case 26:r=i.stateNode,i.memoizedState!==null||r===null||Pe||_s(zi(r.ownerDocument),i.type,r),an(a,i,n),c&&l===null&&u&4&&Uc(i),mn(i,i.return);break;case 12:an(a,i,n);break;case 31:an(a,i,n),c&&u&4&&Kf(a,i);break;case 13:an(a,i,n),c&&u&4&&Jf(a,i);break;case 22:i.memoizedState===null&&an(a,i,n),mn(i,i.return);break;case 30:an(a,i,n),mn(i,i.return);break;case 7:mn(i,i.return);default:an(a,i,n)}t=t.sibling}}function Kc(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Wa(n))}function Jc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Wa(e))}function Kt(e,t,n,l){var a=(n&335544064)===n;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;t!==null;)em(e,t,n,l),t=t.sibling;else a&&Yf(t)}function em(e,t,n,l){var a=(n&335544064)===n;a&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Ru(t);var i=t.flags;switch(t.tag){case 0:case 11:case 15:Kt(e,t,n,l),i&2048&&di(9,t);break;case 1:Kt(e,t,n,l);break;case 3:Kt(e,t,n,l),a&&Zc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,t.alternate!==null&&(i=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==i&&(t.refCount++,i!=null&&Wa(i)));break;case 12:if(i&2048){Kt(e,t,n,l),i=t.stateNode;try{var u=t.memoizedProps,c=u.id,r=u.onPostCommit;typeof r=="function"&&r(c,t.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(x){De(t,t.return,x)}}else Kt(e,t,n,l);break;case 31:Kt(e,t,n,l);break;case 13:Kt(e,t,n,l);break;case 23:break;case 22:u=t.stateNode,c=t.alternate,t.memoizedState!==null?(a&&c!==null&&c.memoizedState===null&&Ru(c),u._visibility&2?Kt(e,t,n,l):hi(e,t)):(a&&c!==null&&c.memoizedState!==null&&Ru(t),u._visibility&2?Kt(e,t,n,l):(u._visibility|=2,fa(e,t,n,l,(t.subtreeFlags&10256)!==0||!1))),i&2048&&Kc(c,t);break;case 24:Kt(e,t,n,l),i&2048&&Jc(t.alternate,t);break;case 30:a&&(i=t.alternate,i!==null&&(pn(i.child,!0),pn(t.child,!0))),Kt(e,t,n,l);break;default:Kt(e,t,n,l)}}function fa(e,t,n,l,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,u=t,c=n,r=l,x=u.flags;switch(u.tag){case 0:case 11:case 15:fa(i,u,c,r,a),di(8,u);break;case 23:break;case 22:var S=u.stateNode;u.memoizedState!==null?S._visibility&2?fa(i,u,c,r,a):hi(i,u):(S._visibility|=2,fa(i,u,c,r,a)),a&&x&2048&&Kc(u.alternate,u);break;case 24:fa(i,u,c,r,a),a&&x&2048&&Jc(u.alternate,u);break;default:fa(i,u,c,r,a)}t=t.sibling}}function hi(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,l=t,a=l.flags;switch(l.tag){case 22:hi(n,l),a&2048&&Kc(l.alternate,l);break;case 24:hi(n,l),a&2048&&Jc(l.alternate,l);break;default:hi(n,l)}t=t.sibling}}var Ol=8192;function Rl(e,t,n){if(e.subtreeFlags&Ol)for(e=e.child;e!==null;)tm(e,t,n),e=e.sibling}function tm(e,t,n){switch(e.tag){case 26:Rl(e,t,n),e.flags&Ol&&(e.memoizedState!==null?my(n,ln,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&c0(n,e)));break;case 5:Rl(e,t,n),e.flags&Ol&&(e=e.stateNode,(t&335544128)===t&&c0(n,e));break;case 3:case 4:var l=ln;ln=zi(e.stateNode.containerInfo),Rl(e,t,n),ln=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=Ol,Ol=16777216,Rl(e,t,n),Ol=l):Rl(e,t,n));break;case 30:if((e.flags&Ol)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var a=e.stateNode;a.paired=null,Rt===null&&(Rt=new Map),Rt.set(l,a)}Rl(e,t,n);break;default:Rl(e,t,n)}}function nm(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function pi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var l=t[n];et=l,am(l,e)}nm(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)lm(e),e=e.sibling}function lm(e){switch(e.tag){case 0:case 11:case 15:pi(e),e.flags&2048&&Wn(9,e,e.return);break;case 3:pi(e);break;case 12:pi(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Hu(e)):pi(e);break;default:pi(e)}}function Hu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var l=t[n];et=l,am(l,e)}nm(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Wn(8,t,t.return),Hu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Hu(t));break;default:Hu(t)}e=e.sibling}}function am(e,t){for(;et!==null;){var n=et;switch(n.tag){case 0:case 11:case 15:Wn(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var l=n.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Wa(n.memoizedState.cache)}if(l=n.child,l!==null)l.return=n,et=l;else e:for(n=e;et!==null;){l=et;var a=l.sibling,i=l.return;if($f(l),l===n){et=null;break e}if(a!==null){a.return=i,et=a;break e}et=i}}}var cg={getCacheForType:function(e){var t=at(Qe),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return at(Qe).controller.signal}},sg=typeof WeakMap=="function"?WeakMap:Map,Te=0,Ee=null,re=null,me=0,Me=0,Bt=null,el=!1,ma=!1,Fc=!1,Bn=0,Ue=0,tl=0,Bl=0,qu=0,Ut=0,ha=0,gi=null,Ct=null,Wc=!1,Lu=0,im=0,Gu=1/0,Yu=null,nl=null,Re=0,un=null,Ul=null,vn=0,Pc=0,es=null,um=null,pa=null,ga=null,ya=null,yi=0,Vu=null;function kt(){return(Te&2)!==0&&me!==0?me&-me:q.T!==null?rs():cr()}function om(){if(Ut===0)if((me&536870912)===0||oe){var e=ki;ki<<=1,(ki&3932160)===0&&(ki=262144),Ut=e}else Ut=536870912;return e=it.current,e!==null&&(e.flags|=32),Ut}function xa(e,t){if(t!=null){var n=e.stateNode,l=n.ref;l===null&&(l=n.ref=Gm(Mn(e.memoizedProps,n))),ga===null&&(ga=[]),ga.push(t.bind(null,l))}}function jt(e,t,n){(e===Ee&&(Me===2||Me===9)||e.cancelPendingCommit!==null)&&(va(e,0),ll(e,me,Ut,!1)),Ha(e,n),((Te&2)===0||e!==Ee)&&(e===Ee&&((Te&2)===0&&(Bl|=n),Ue===4&&ll(e,me,Ut,!1)),bn(e))}function cm(e,t,n){if((Te&6)!==0)throw Error(s(327));var l=!n&&(t&127)===0&&(t&e.expiredLanes)===0||ka(e,t),a=l?fg(e,t):ns(e,t,!0),i=l;do{if(a===0){ma&&!l&&ll(e,t,0,!1);break}else{if(n=e.current.alternate,i&&!rg(n)){a=ns(e,t,!1),i=!1;continue}if(a===2){if(i=t,e.errorRecoveryDisabledLanes&i)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){t=u;e:{var c=e;a=gi;var r=c.current.memoizedState.isDehydrated;if(r&&(va(c,u).flags|=256),u=ns(c,u,!1),u!==2&&u!==6){if(Fc&&!r){c.errorRecoveryDisabledLanes|=i,Bl|=i,a=4;break e}i=Ct,Ct=a,i!==null&&(Ct===null?Ct=i:Ct.push.apply(Ct,i))}a=u}if(i=!1,a!==2)continue}}if(a===1){va(e,0),ll(e,t,0,!0);break}e:{switch(l=e,i=a,i){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:ll(l,t,Ut,!el);break e;case 2:Ct=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(a=Lu+300-ft(),10<a)){if(ll(l,t,Ut,!el),qi(l,0,!0)!==0)break e;vn=t,l.timeoutHandle=Ss(sm.bind(null,l,n,Ct,Yu,Wc,t,Ut,Bl,ha,el,i,"Throttled",-0,0),a);break e}sm(l,n,Ct,Yu,Wc,t,Ut,Bl,ha,el,i,null,-0,0)}}break}while(!0);bn(e)}function sm(e,t,n,l,a,i,u,c,r,x,S,M,p,b){e.timeoutHandle=-1;var w=t.subtreeFlags,k=(i&335544064)===i;if(M=null,(k||w&8192||(w&16785408)===16785408)&&(M={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:rn},Rt=null,tm(t,i,M),k&&(w=M,k=e.containerInfo,k=(k.nodeType===9?k:k.ownerDocument).__reactViewTransition,k!=null&&(w.count++,w.waitingForViewTransition=!0,w=Mi.bind(w),k.finished.then(w,w))),w=(i&62914560)===i?Lu-ft():(i&4194048)===i?im-ft():0,w=hy(M,w),w!==null)){vn=i,e.cancelPendingCommit=w(ym.bind(null,e,t,i,n,l,a,u,c,r,x,S,M,null,p,b)),ll(e,i,u,!x);return}ym(e,t,i,n,l,a,u,c,r,x,S,M)}function rg(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var l=0;l<n.length;l++){var a=n[l],i=a.getSnapshot;a=a.value;try{if(!_t(i(),a))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ll(e,t,n,l){t=lr(e,t),t&=~qu,t&=~Bl,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var a=t;0<a;){var i=31-Et(a),u=1<<i;l[i]=-1,a&=~u}n!==0&&ir(e,n,t)}function Qu(){return(Te&6)===0?(xi(0),!1):!0}function ts(){if(re!==null){if(Me===0)var e=re.return;else e=re,wn=Tl=null,sc(e),ia=null,ti=0,e=re;for(;e!==null;)_f(e.alternate,e),e=e.return;re=null}}function va(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,Rg(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),vn=0,ts(),Ee=e,re=n=Cn(e.current,null),me=t,Me=0,Bt=null,el=!1,ma=ka(e,t),Fc=!1,ha=Ut=qu=Bl=tl=Ue=0,Ct=gi=null,Wc=!1,Bn=lr(e,t),Wi(),n}function rm(e,t){ae=null,q.H=Tu,t===aa||t===su?(t=gd(),Me=3):t===Jo?(t=gd(),Me=4):Me=t===Nc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Bt=t,re===null&&(Ue=1,Nu(e,Xt(t,e.current)))}function dm(){var e=it.current;return e===null?!0:(me&4194048)===me?mt===null:(me&62914560)===me||(me&536870912)!==0?e===mt:!1}function fm(){var e=q.H;return q.H=Tu,e===null?Tu:e}function mm(){var e=q.A;return q.A=cg,e}function Xu(){Ue=4,el||(me&4194048)!==me&&it.current!==null||(ma=!0),(tl&134217727)===0&&(Bl&134217727)===0||Ee===null||ll(Ee,me,Ut,!1)}function ns(e,t,n){var l=Te;Te|=2;var a=fm(),i=mm();(Ee!==e||me!==t)&&(Yu=null,va(e,t)),t=!1;var u=Ue;e:do try{if(Me!==0&&re!==null){var c=re,r=Bt;switch(Me){case 8:ts(),u=6;break e;case 3:case 2:case 9:case 6:it.current===null&&(t=!0);var x=Me;if(Me=0,Bt=null,ba(e,c,r,x),n&&ma){u=0;break e}break;default:x=Me,Me=0,Bt=null,ba(e,c,r,x)}}dg(),u=Ue;break}catch(S){rm(e,S)}while(!0);return t&&e.shellSuspendCounter++,wn=Tl=null,Te=l,q.H=a,q.A=i,re===null&&(Ee=null,me=0,Wi()),u}function dg(){for(;re!==null;)hm(re)}function fg(e,t){var n=Te;Te|=2;var l=fm(),a=mm();Ee!==e||me!==t?(Yu=null,Gu=ft()+500,va(e,t)):ma=ka(e,t);e:do try{if(Me!==0&&re!==null){t=re;var i=Bt;t:switch(Me){case 1:Me=0,Bt=null,ba(e,t,i,1);break;case 2:case 9:if(hd(i)){Me=0,Bt=null,pm(t);break}t=function(){Me!==2&&Me!==9||Ee!==e||(Me=7),bn(e)},i.then(t,t);break e;case 3:Me=7;break e;case 4:Me=5;break e;case 7:hd(i)?(Me=0,Bt=null,pm(t)):(Me=0,Bt=null,ba(e,t,i,7));break;case 5:var u=null;switch(re.tag){case 26:u=re.memoizedState;case 5:case 27:var c=re;if(u?u0(u):c.stateNode.complete){Me=0,Bt=null;var r=c.sibling;if(r!==null)re=r;else{var x=c.return;x!==null?(re=x,Zu(x)):re=null}break t}}Me=0,Bt=null,ba(e,t,i,5);break;case 6:Me=0,Bt=null,ba(e,t,i,6);break;case 8:ts(),Ue=6;break e;default:throw Error(s(462))}}mg();break}catch(S){rm(e,S)}while(!0);return wn=Tl=null,q.H=l,q.A=a,Te=n,re!==null?0:(Ee=null,me=0,Wi(),Ue)}function mg(){for(;re!==null&&!Bi();)hm(re)}function hm(e){var t=Ef(e.alternate,e,Bn);e.memoizedProps=e.pendingProps,t===null?Zu(e):re=t}function pm(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Tf(n,t,t.pendingProps,t.type,void 0,me);break;case 11:t=Tf(n,t,t.pendingProps,t.type.render,t.ref,me);break;case 5:sc(t);var l=t;l===We&&(oe?(au(l),l.tag===5&&l.stateNode!=null&&(Ae=l.stateNode)):(au(l),oe=!0));default:_f(n,t),t=re=ld(t,Bn),t=Ef(n,t,Bn)}e.memoizedProps=e.pendingProps,t===null?Zu(e):re=t}function ba(e,t,n,l){wn=Tl=null,sc(t),ia=null,ti=0;var a=t.return;try{if(eg(e,a,t,n,me)){Ue=1,Nu(e,Xt(n,e.current)),re=null;return}}catch(i){if(a!==null)throw re=a,i;Ue=1,Nu(e,Xt(n,e.current)),re=null;return}t.flags&32768?(oe||l===1?e=!0:ma||(me&536870912)!==0?e=!1:(el=e=!0,(l===2||l===9||l===3||l===6)&&(l=it.current,l!==null&&l.tag===13&&(l.flags|=16384))),gm(t,e)):Zu(t)}function Zu(e){var t=e;do{if((t.flags&32768)!==0){gm(t,el);return}e=t.return;var n=ag(t.alternate,t,Bn);if(n!==null){re=n;return}if(t=t.sibling,t!==null){re=t;return}re=t=e}while(t!==null);Ue===0&&(Ue=5)}function gm(e,t){do{var n=ig(e.alternate,e);if(n!==null){n.flags&=32767,re=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){re=e;return}re=e=n}while(e!==null);Ue=6,re=null}function ym(e,t,n,l,a,i,u,c,r,x,S,M){e.cancelPendingCommit=null;do $u();while(Re!==0);if((Te&6)!==0)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));e===Ee&&(re=Ee=null,me=0),Ul=t,un=e,vn=n,es=a,um=l,hg(e,t,n,u,c,r,M)}}function hg(e,t,n,l,a,i,u){var c=t.lanes|t.childLanes;if(Pc=c,c|=ko,Lh(e,n,c,l,a,i),ga=null,(n&335544064)===n?(ya=Yp(e),l=10262):(ya=null,l=10256),(t.subtreeFlags&l)!==0||(t.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,bg(pe,function(){return us(),null})):(e.callbackNode=null,e.callbackPriority=0),_u=!1,l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=q.T,q.T=null,a=F.p,F.p=2,i=Te,Te|=4;try{ug(e,t,n)}finally{Te=i,F.p=a,q.T=l}}Re=1,_u?pa=Lg(u,e.containerInfo,ya,ls,as,gg,is,us,pg):(ls(),as(),is())}function pg(e){if(Re!==0){var t=un.onRecoverableError;t(e,{componentStack:null})}}function gg(){Re===3&&(Re=0,Pf(Ul,un),Re=4)}function ls(){if(Re===1){Re=0;var e=un,t=Ul,n=vn,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=q.T,q.T=null;var a=F.p;F.p=2;var i=Te;Te|=4;try{mi=Bu=!1,Ff(t,e,n),n=xs;var u=$r(e.containerInfo),c=n.focusedElem,r=n.selectionRange;if(u!==c&&c&&c.ownerDocument&&Zr(c.ownerDocument.documentElement,c)){if(r!==null&&_o(c)){var x=r.start,S=r.end;if(S===void 0&&(S=x),"selectionStart"in c)c.selectionStart=x,c.selectionEnd=Math.min(S,c.value.length);else{var M=c.ownerDocument||document,p=M&&M.defaultView||window;if(p.getSelection){var b=p.getSelection(),w=c.textContent.length,k=Math.min(r.start,w),ie=r.end===void 0?k:Math.min(r.end,w);!b.extend&&k>ie&&(u=ie,ie=k,k=u);var y=Xr(c,k),d=Xr(c,ie);if(y&&d&&(b.rangeCount!==1||b.anchorNode!==y.node||b.anchorOffset!==y.offset||b.focusNode!==d.node||b.focusOffset!==d.offset)){var v=M.createRange();v.setStart(y.node,y.offset),b.removeAllRanges(),k>ie?(b.addRange(v),b.extend(d.node,d.offset)):(v.setEnd(d.node,d.offset),b.addRange(v))}}}}for(M=[],b=c;b=b.parentNode;)b.nodeType===1&&M.push({element:b,left:b.scrollLeft,top:b.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<M.length;c++){var N=M[c];N.element.scrollLeft=N.left,N.element.scrollTop=N.top}}ja=!!ys,xs=ys=null}finally{Te=i,F.p=a,q.T=l}}e.current=t,Re=2}}function as(){if(Re===2){Re=0;var e=un,t=Ul,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=q.T,q.T=null;var l=F.p;F.p=2;var a=Te;Te|=4;try{Xf(e,t.alternate,t)}finally{Te=a,F.p=l,q.T=n}}Re=3}}function is(){if(Re===4||Re===3){Re=0;var e=pa;pa=null,ro();var t=un,n=Ul,l=vn,a=um,i=(l&335544064)===l?10262:10256;if((n.subtreeFlags&i)!==0||(n.flags&i)!==0?Re=5:(Re=0,Ul=un=null,xm(t,t.pendingLanes)),i=t.pendingLanes,i===0&&(nl=null),ho(l),n=n.stateNode,Je&&typeof Je.onCommitFiberRoot=="function")try{Je.onCommitFiberRoot(sn,n,void 0,(n.current.flags&128)===128)}catch{}if(a!==null){n=q.T,i=F.p,F.p=2,q.T=null;try{for(var u=t.onRecoverableError,c=0;c<a.length;c++){var r=a[c];u(r.value,{componentStack:r.stack})}}finally{q.T=n,F.p=i}}if(a=ga,u=ya,ya=null,a!==null&&(ga=null,u===null&&(u=[]),e!==null))for(r=0;r<a.length;r++)n=(0,a[r])(u),n!==void 0&&e.finished.finally(n);(vn&3)!==0&&$u(),bn(t),i=t.pendingLanes,(l&261930)!==0&&(i&42)!==0?t===Vu?yi++:(yi=0,Vu=t):(yi=0,Vu=null),xi(0)}}function xm(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Wa(t)))}function $u(){return pa!==null&&(pa.skipTransition(),pa=null),ls(),as(),is(),us()}function us(){if(Re!==5)return!1;var e=un,t=Pc;Pc=0;var n=ho(vn),l=q.T,a=F.p;try{F.p=32>n?32:n,q.T=null,n=es,es=null;var i=un,u=vn;if(Re=0,Ul=un=null,vn=0,(Te&6)!==0)throw Error(s(331));var c=Te;if(Te|=4,lm(i.current),em(i,i.current,u,n),Te=c,xi(0,!1),Je&&typeof Je.onPostCommitFiberRoot=="function")try{Je.onPostCommitFiberRoot(sn,i)}catch{}return!0}finally{F.p=a,q.T=l,xm(e,t)}}function vm(e,t,n){t=Xt(n,t),t=Tc(e.stateNode,t,2),e=In(e,t,2),e!==null&&(Ha(e,2),bn(e))}function De(e,t,n){if(e.tag===3)vm(e,e,n);else for(;t!==null;){if(t.tag===3){vm(t,e,n);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(nl===null||!nl.has(l))){e=Xt(n,e),n=pf(2),l=In(t,n,2),l!==null&&(gf(n,l,t,e),Ha(l,2),bn(l));break}}t=t.return}}function os(e,t,n){var l=e.pingCache;if(l===null){l=e.pingCache=new sg;var a=new Set;l.set(t,a)}else a=l.get(t),a===void 0&&(a=new Set,l.set(t,a));a.has(n)||(Fc=!0,a.add(n),e=yg.bind(null,e,t,n),t.then(e,e))}function yg(e,t,n){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ee===e&&(me&n)===n&&((Ue===4||Ue===3&&(me&62914560)===me&&300>ft()-Lu)&&(Te&2)===0?va(e,0):qu|=n,ha===me&&(ha=0)),bn(e)}function bm(e,t){t===0&&(t=ar()),e=bl(e,t),e!==null&&(Ha(e,t),bn(e))}function xg(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),bm(e,n)}function vg(e,t){var n=0;switch(e.tag){case 31:case 13:var l=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(s(314))}l!==null&&l.delete(t),bm(e,n)}function bg(e,t){return Ra(e,t)}var Sa=null,za=null,cs=!1,Iu=!1,ss=!1,al=0;function bn(e){e!==za&&e.next===null&&(za===null?Sa=za=e:za=za.next=e),Iu=!0,cs||(cs=!0,zg())}function xi(e,t){if(!ss&&Iu){ss=!0;do for(var n=!1,l=Sa;l!==null;){if(e!==0){var a=l.pendingLanes;if(a===0)var i=0;else{var u=l.suspendedLanes,c=l.pingedLanes;i=(1<<31-Et(42|e)+1)-1,i&=a&~(u&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,Nm(l,i))}else i=me,i=qi(l,l===Ee?i:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(i&3)===0||ka(l,i)||(n=!0,Nm(l,i));l=l.next}while(n);ss=!1}}function Sg(){Sm()}function Sm(){Iu=cs=!1;var e=0;al!==0&&Og()&&(e=al);for(var t=ft(),n=null,l=Sa;l!==null;){var a=l.next,i=zm(l,t);i===0?(l.next=null,n===null?Sa=a:n.next=a,a===null&&(za=n)):(n=l,(e!==0||(i&3)!==0)&&(Iu=!0)),l=a}Re!==0&&Re!==5||xi(e),al!==0&&(al=0)}function zm(e,t){for(var n=e.suspendedLanes,l=e.pingedLanes,a=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var u=31-Et(i),c=1<<u,r=a[u];r===-1?((c&n)===0||(c&l)!==0)&&(a[u]=qh(c,t)):r<=t&&(e.expiredLanes|=c),i&=~c}if(t=Ee,n=me,n=qi(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,n===0||e===t&&(Me===2||Me===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Ba(l),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||ka(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(l!==null&&Ba(l),ho(n)){case 2:case 8:n=G;break;case 32:n=pe;break;case 268435456:n=Yt;break;default:n=pe}return l=Tm.bind(null,e),n=Ra(n,l),e.callbackPriority=t,e.callbackNode=n,t}return l!==null&&l!==null&&Ba(l),e.callbackPriority=2,e.callbackNode=null,2}function Tm(e,t){if(Re!==0&&Re!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if($u()&&e.callbackNode!==n)return null;var l=me;return l=qi(e,e===Ee?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(cm(e,l,t),zm(e,ft()),e.callbackNode!=null&&e.callbackNode===n?Tm.bind(null,e):null)}function Nm(e,t){if($u())return null;cm(e,t,!0)}function zg(){Bg(function(){(Te&6)!==0?Ra(O,Sg):Sm()})}function rs(){if(al===0){var e=Dl;e===0&&(e=Ui,Ui<<=1,(Ui&261888)===0&&(Ui=256)),al=e}return al}function Mm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Qi(e)}function Tg(e,t,n,l,a){if(t==="submit"&&n&&n.stateNode===a){var i=Mm((a[Tt]||null).action),u=l.submitter;u&&(t=(t=u[Tt]||null)?Mm(t.formAction):u.getAttribute("formAction"),t!==null&&(i=t,u=null));var c=new Ii("action","action",null,l,a);e.push({event:c,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(al!==0){var r=new FormData(a,u);xc(n,{pending:!0,data:r,method:a.method,action:i},null,r)}}else typeof i=="function"&&(c.preventDefault(),r=new FormData(a,u),xc(n,{pending:!0,data:r,method:a.method,action:i},i,r))},currentTarget:a}]})}}for(var ds=0;ds<Uo.length;ds++){var fs=Uo[ds],Ng=fs.toLowerCase(),Mg=fs[0].toUpperCase()+fs.slice(1);tn(Ng,"on"+Mg)}tn(Jr,"onAnimationEnd"),tn(Fr,"onAnimationIteration"),tn(Wr,"onAnimationStart"),tn("dblclick","onDoubleClick"),tn("focusin","onFocus"),tn("focusout","onBlur"),tn(Rp,"onTransitionRun"),tn(Bp,"onTransitionStart"),tn(Up,"onTransitionCancel"),tn(Pr,"onTransitionEnd"),Ql("onMouseEnter",["mouseout","mouseover"]),Ql("onMouseLeave",["mouseout","mouseover"]),Ql("onPointerEnter",["pointerout","pointerover"]),Ql("onPointerLeave",["pointerout","pointerover"]),yl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),yl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),yl("onBeforeInput",["compositionend","keypress","textInput","paste"]),yl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),yl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),yl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var vi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Dg=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(vi));function Dm(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var l=e[n],a=l.event;l=l.listeners;e:{var i=void 0;if(t)for(var u=l.length-1;0<=u;u--){var c=l[u],r=c.instance,x=c.currentTarget;if(c=c.listener,r!==i&&a.isPropagationStopped())break e;i=c,a.currentTarget=x;try{i(a)}catch(S){Fi(S)}a.currentTarget=null,i=r}else for(u=0;u<l.length;u++){if(c=l[u],r=c.instance,x=c.currentTarget,c=c.listener,r!==i&&a.isPropagationStopped())break e;i=c,a.currentTarget=x;try{i(a)}catch(S){Fi(S)}a.currentTarget=null,i=r}}}}function de(e,t){var n=t[rr];n===void 0&&(n=t[rr]=new Set);var l=e+"__bubble";n.has(l)||(Cm(t,e,2,!1),n.add(l))}function ms(e,t,n){var l=0;t&&(l|=4),Cm(n,e,l,t)}var Ku="_reactListening"+Math.random().toString(36).slice(2);function hs(e){if(!e[Ku]){e[Ku]=!0,mr.forEach(function(n){n!=="selectionchange"&&(Dg.has(n)||ms(n,!1,e),ms(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Ku]||(t[Ku]=!0,ms("selectionchange",!1,t))}}function Cm(e,t,n,l){switch(g0(t)){case 2:var a=xy;break;case 8:a=vy;break;default:a=Rs}n=a.bind(null,t,n,e),a=void 0,!zo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),l?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function ps(e,t,n,l,a){var i=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var u=l.tag;if(u===3||u===4){var c=l.stateNode.containerInfo;if(c===a)break;if(u===4)for(u=l.return;u!==null;){var r=u.tag;if((r===3||r===4)&&u.stateNode.containerInfo===a)return;u=u.return}for(;c!==null;){if(u=gl(c),u===null)return;if(r=u.tag,r===5||r===6||r===26||r===27){l=i=u;continue e}c=c.parentNode}}l=l.return}Dr(function(){var x=i,S=bo(n),M=[];e:{var p=ed.get(e);if(p!==void 0){var b=Ii,w=e;switch(e){case"keypress":if(Zi(n)===0)break e;case"keydown":case"keyup":b=rp;break;case"focusin":w="focus",b=Do;break;case"focusout":w="blur",b=Do;break;case"beforeblur":case"afterblur":b=Do;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":b=wr;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":b=Wh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":b=pp;break;case Jr:case Fr:case Wr:b=tp;break;case Pr:b=yp;break;case"scroll":case"scrollend":b=Jh;break;case"wheel":b=vp;break;case"copy":case"cut":case"paste":b=lp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":b=Ar;break;case"submit":b=mp;break;case"toggle":case"beforetoggle":b=Sp}var k=(t&4)!==0,ie=!k&&(e==="scroll"||e==="scrollend"),y=k?p!==null?p+"Capture":null:p;k=[];for(var d=x,v;d!==null;){var N=d;if(v=N.stateNode,N=N.tag,N!==5&&N!==26&&N!==27||v===null||y===null||(N=Ga(d,y),N!=null&&k.push(bi(d,N,v))),ie)break;d=d.return}0<k.length&&(p=new b(p,w,null,n,S),M.push({event:p,listeners:k}))}}if((t&7)===0){e:{if(b=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",b&&n!==vo&&(w=n.relatedTarget||n.fromElement)&&(gl(w)||w[Gl]))break e;(p||b)&&(w=S.window===S?S:(b=S.ownerDocument)?b.defaultView||b.parentWindow:window,p?(b=n.relatedTarget||n.toElement,p=x,b=b?gl(b):null,b!==null&&(ie=R(b),k=b.tag,b!==ie||k!==5&&k!==27&&k!==6)&&(b=null)):(p=null,b=x),p!==b&&(k=wr,N="onMouseLeave",y="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(k=Ar,N="onPointerLeave",y="onPointerEnter",d="pointer"),ie=p==null?w:La(p),v=b==null?w:La(b),w=new k(N,d+"leave",p,n,S),w.target=ie,w.relatedTarget=v,N=null,gl(S)===x&&(k=new k(y,d+"enter",b,n,S),k.target=v,k.relatedTarget=ie,N=k),ie=N,k=p&&b?nt(p,b,Cg):null,p!==null&&jm(M,w,p,k,!1),b!==null&&ie!==null&&jm(M,ie,b,k,!0)))}e:{if(p=x?La(x):window,b=p.nodeName&&p.nodeName.toLowerCase(),b==="select"||b==="input"&&p.type==="file")var B=qr;else if(kr(p))if(Lr)B=Ap;else{B=wp;var he=jp}else b=p.nodeName,!b||b.toLowerCase()!=="input"||p.type!=="checkbox"&&p.type!=="radio"?x&&xo(x.elementType)&&(B=qr):B=Ep;if(B&&(B=B(e,x))){Hr(M,B,n,S);break e}he&&he(e,p,x)}switch(he=x?La(x):window,e){case"focusin":(kr(he)||he.contentEditable==="true")&&(Jl=he,Oo=x,Ka=null);break;case"focusout":Ka=Oo=Jl=null;break;case"mousedown":Ro=!0;break;case"contextmenu":case"mouseup":case"dragend":Ro=!1,Ir(M,n,S);break;case"selectionchange":if(Op)break;case"keydown":case"keyup":Ir(M,n,S)}var V;if(jo)e:{switch(e){case"compositionstart":var I="onCompositionStart";break e;case"compositionend":I="onCompositionEnd";break e;case"compositionupdate":I="onCompositionUpdate";break e}I=void 0}else Kl?Br(e,n)&&(I="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(I="onCompositionStart");I&&(_r&&n.locale!=="ko"&&(Kl||I!=="onCompositionStart"?I==="onCompositionEnd"&&Kl&&(V=Cr()):(qn=S,To="value"in qn?qn.value:qn.textContent,Kl=!0)),he=Ju(x,I),0<he.length&&(I=new Er(I,e,null,n,S),M.push({event:I,listeners:he}),V?I.data=V:(V=Ur(n),V!==null&&(I.data=V)))),(V=Tp?Np(e,n):Mp(e,n))&&(I=Ju(x,"onBeforeInput"),0<I.length&&(he=new Er("onBeforeInput","beforeinput",null,n,S),M.push({event:he,listeners:I}),he.data=V)),Tg(M,e,x,n,S)}Dm(M,t)})}function bi(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ju(e,t){for(var n=t+"Capture",l=[];e!==null;){var a=e,i=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||i===null||(a=Ga(e,n),a!=null&&l.unshift(bi(e,a,i)),a=Ga(e,t),a!=null&&l.push(bi(e,a,i))),e.tag===3)return l;e=e.return}return[]}function Cg(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function jm(e,t,n,l,a){for(var i=t._reactName,u=[];n!==null&&n!==l;){var c=n,r=c.alternate,x=c.stateNode;if(c=c.tag,r!==null&&r===l)break;c!==5&&c!==26&&c!==27||x===null||(r=x,a?(x=Ga(n,i),x!=null&&u.unshift(bi(n,x,r))):a||(x=Ga(n,i),x!=null&&u.push(bi(n,x,r)))),n=n.return}u.length!==0&&e.push({event:t,listeners:u})}var jg=/\r\n?/g,wg=/\u0000|\uFFFD/g;function wm(e){return(typeof e=="string"?e:""+e).replace(jg,`
`).replace(wg,"")}function Em(e,t){return t=wm(t),wm(e)===t}function Ce(e,t,n,l,a,i){switch(n){case"children":if(typeof l=="string")t==="body"||t==="textarea"&&l===""||Zl(e,l);else if(typeof l=="number"||typeof l=="bigint")t!=="body"&&Zl(e,""+l);else return;break;case"className":Vi(e,"class",l);break;case"tabIndex":Vi(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Vi(e,n,l);break;case"style":Nr(e,l,i);return;case"data":if(t!=="object"){Vi(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(n);break}l=Qi(l),e.setAttribute(n,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(n==="formAction"?(t!=="input"&&Ce(e,t,"name",a.name,a,null),Ce(e,t,"formEncType",a.formEncType,a,null),Ce(e,t,"formMethod",a.formMethod,a,null),Ce(e,t,"formTarget",a.formTarget,a,null)):(Ce(e,t,"encType",a.encType,a,null),Ce(e,t,"method",a.method,a,null),Ce(e,t,"target",a.target,a,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(n);break}l=Qi(l),e.setAttribute(n,l);break;case"onClick":l!=null&&(e.onclick=rn);return;case"onScroll":l!=null&&de("scroll",e);return;case"onScrollEnd":l!=null&&de("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(s(61));if(n=l.__html,n!=null){if(a.children!=null)throw Error(s(60));(i!=null?i.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}n=Qi(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,l):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":l===!0?e.setAttribute(n,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,l):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(n,l):e.removeAttribute(n);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(n):e.setAttribute(n,l);break;case"popover":de("beforetoggle",e),de("toggle",e),Yi(e,"popover",l);break;case"xlinkActuate":Tn(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Tn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Tn(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Tn(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Tn(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Tn(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Tn(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Tn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Tn(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Yi(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=Ih.get(n)||n,Yi(e,n,l);else return}ze=!0}function gs(e,t,n,l,a,i){switch(n){case"style":Nr(e,l,i);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(s(61));if(n=l.__html,n!=null){if(a.children!=null)throw Error(s(60));(i!=null?i.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"children":if(typeof l=="string")Zl(e,l);else if(typeof l=="number"||typeof l=="bigint")Zl(e,""+l);else return;break;case"onScroll":l!=null&&de("scroll",e);return;case"onScrollEnd":l!=null&&de("scrollend",e);return;case"onClick":l!=null&&(e.onclick=rn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!hr.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),i=n.slice(2,a?n.length-7:void 0),t=e[Tt]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(i,t,a),typeof l=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(i,l,a);break e}ze=!0,n in e?e[n]=l:l===!0?e.setAttribute(n,""):Yi(e,n,l)}return}ze=!0}function ct(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":de("error",e),de("load",e);var l=!1,a=!1,i;for(i in n)if(n.hasOwnProperty(i)){var u=n[i];if(u!=null)switch(i){case"src":l=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,t));default:Ce(e,t,i,u,n,null)}}a&&Ce(e,t,"srcSet",n.srcSet,n,null),l&&Ce(e,t,"src",n.src,n,null);return;case"input":de("invalid",e);var c=i=u=a=null,r=null,x=null;for(l in n)if(n.hasOwnProperty(l)){var S=n[l];if(S!=null)switch(l){case"name":a=S;break;case"type":u=S;break;case"checked":r=S;break;case"defaultChecked":x=S;break;case"value":i=S;break;case"defaultValue":c=S;break;case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(s(137,t));break;default:Ce(e,t,l,S,n,null)}}br(e,i,c,r,x,u,a,!1);return;case"select":de("invalid",e),l=u=i=null;for(a in n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case"value":i=c;break;case"defaultValue":u=c;break;case"multiple":l=c;default:Ce(e,t,a,c,n,null)}t=i,n=u,e.multiple=!!l,t!=null?Xl(e,!!l,t,!1):n!=null&&Xl(e,!!l,n,!0);return;case"textarea":de("invalid",e),i=a=l=null;for(u in n)if(n.hasOwnProperty(u)&&(c=n[u],c!=null))switch(u){case"value":l=c;break;case"defaultValue":a=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:Ce(e,t,u,c,n,null)}zr(e,l,a,i);return;case"option":for(r in n)if(n.hasOwnProperty(r)&&(l=n[r],l!=null))switch(r){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Ce(e,t,r,l,n,null)}return;case"dialog":de("beforetoggle",e),de("toggle",e),de("cancel",e),de("close",e);break;case"iframe":case"object":de("load",e);break;case"video":case"audio":for(l=0;l<vi.length;l++)de(vi[l],e);break;case"image":de("error",e),de("load",e);break;case"details":de("toggle",e);break;case"embed":case"source":case"link":de("error",e),de("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(x in n)if(n.hasOwnProperty(x)&&(l=n[x],l!=null))switch(x){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,t));default:Ce(e,t,x,l,n,null)}return;default:if(xo(t)){for(S in n)n.hasOwnProperty(S)&&(l=n[S],l!==void 0&&gs(e,t,S,l,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(l=n[c],l!=null&&Ce(e,t,c,l,n,null))}var Eg={};function Ag(e,t,n,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,i=null,u=null,c=null,r=null,x=null,S=null;for(b in n){var M=n[b];if(n.hasOwnProperty(b)&&M!=null)switch(b){case"checked":break;case"value":break;case"defaultValue":r=M;default:l.hasOwnProperty(b)||Ce(e,t,b,null,l,M)}}for(var p in l){var b=l[p];if(M=n[p],l.hasOwnProperty(p)&&(b!=null||M!=null))switch(p){case"type":b!==M&&(ze=!0),i=b;break;case"name":b!==M&&(ze=!0),a=b;break;case"checked":b!==M&&(ze=!0),x=b;break;case"defaultChecked":b!==M&&(ze=!0),S=b;break;case"value":b!==M&&(ze=!0),u=b;break;case"defaultValue":b!==M&&(ze=!0),c=b;break;case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(137,t));break;default:b!==M&&Ce(e,t,p,b,l,M)}}go(e,u,c,r,x,S,i,a);return;case"select":b=u=c=p=null;for(i in n)if(r=n[i],n.hasOwnProperty(i)&&r!=null)switch(i){case"value":break;case"multiple":b=r;default:l.hasOwnProperty(i)||Ce(e,t,i,null,l,r)}for(a in l)if(i=l[a],r=n[a],l.hasOwnProperty(a)&&(i!=null||r!=null))switch(a){case"value":i!==r&&(ze=!0),p=i;break;case"defaultValue":i!==r&&(ze=!0),c=i;break;case"multiple":i!==r&&(ze=!0),u=i;default:i!==r&&Ce(e,t,a,i,l,r)}t=c,n=u,l=b,p!=null?Xl(e,!!n,p,!1):!!l!=!!n&&(t!=null?Xl(e,!!n,t,!0):Xl(e,!!n,n?[]:"",!1));return;case"textarea":b=p=null;for(c in n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!l.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:Ce(e,t,c,null,l,a)}for(u in l)if(a=l[u],i=n[u],l.hasOwnProperty(u)&&(a!=null||i!=null))switch(u){case"value":a!==i&&(ze=!0),p=a;break;case"defaultValue":a!==i&&(ze=!0),b=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(s(91));break;default:a!==i&&Ce(e,t,u,a,l,i)}Sr(e,p,b);return;case"option":for(var w in n)if(p=n[w],n.hasOwnProperty(w)&&p!=null&&!l.hasOwnProperty(w))switch(w){case"selected":e.selected=!1;break;default:Ce(e,t,w,null,l,p)}for(r in l)if(p=l[r],b=n[r],l.hasOwnProperty(r)&&p!==b&&(p!=null||b!=null))switch(r){case"selected":p!==b&&(ze=!0),e.selected=p&&typeof p!="function"&&typeof p!="symbol";break;default:Ce(e,t,r,p,l,b)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var k in n)p=n[k],n.hasOwnProperty(k)&&p!=null&&!l.hasOwnProperty(k)&&Ce(e,t,k,null,l,p);for(x in l)if(p=l[x],b=n[x],l.hasOwnProperty(x)&&p!==b&&(p!=null||b!=null))switch(x){case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(s(137,t));break;default:Ce(e,t,x,p,l,b)}return;default:if(xo(t)){for(var ie in n)p=n[ie],n.hasOwnProperty(ie)&&p!==void 0&&!l.hasOwnProperty(ie)&&gs(e,t,ie,void 0,l,p);for(S in l)p=l[S],b=n[S],!l.hasOwnProperty(S)||p===b||p===void 0&&b===void 0||gs(e,t,S,p,l,b);return}}for(var y in n)p=n[y],n.hasOwnProperty(y)&&p!=null&&!l.hasOwnProperty(y)&&Ce(e,t,y,null,l,p);for(M in l)p=l[M],b=n[M],!l.hasOwnProperty(M)||p===b||p==null&&b==null||Ce(e,t,M,p,l,b)}function Am(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function _g(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),l=0;l<n.length;l++){var a=n[l],i=a.transferSize,u=a.initiatorType,c=a.duration;if(i&&c&&Am(u)){for(u=0,c=a.responseEnd,l+=1;l<n.length;l++){var r=n[l],x=r.startTime;if(x>c)break;var S=r.transferSize,M=r.initiatorType;S&&Am(M)&&(r=r.responseEnd,u+=S*(r<c?1:(c-x)/(r-x)))}if(--l,t+=8*(i+u)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var ys=null,xs=null;function Si(e){return e.nodeType===9?e:e.ownerDocument}function _m(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Om(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Rm(e,t,n,l){return n=Si(n).createElement(e),n[lt]=l,n[Tt]=t,ct(n,e,t),Fe(n),n}function vs(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var bs=null;function Og(){var e=window.event;return e&&e.type==="popstate"?e===bs?!1:(bs=e,!0):(bs=null,!1)}var Ss=typeof setTimeout=="function"?setTimeout:void 0,Rg=typeof clearTimeout=="function"?clearTimeout:void 0,Bm=typeof Promise=="function"?Promise:void 0,Um=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ss,Bg=typeof queueMicrotask=="function"?queueMicrotask:typeof Bm<"u"?function(e){return Bm.resolve(null).then(e).catch(Ug)}:Ss;function Ug(e){setTimeout(function(){throw e})}function il(e){return e==="head"}function km(e,t){var n=t,l=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(l===0){e.removeChild(a),wa(t);return}l--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")l++;else if(n==="html")ws(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,ws(n);for(var i=n.firstChild;i;){var u=i.nextSibling,c=i.nodeName;i[qa]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||n.removeChild(i),i=u}}else n==="body"&&ws(e.ownerDocument.body);n=a}while(n);wa(t)}function Hm(e,t){var n=e;e=0;do{var l=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=l}while(n)}function qm(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var l=1;else for(var a=l=0;a<t.length;a++){var i=t[a];0<i.width&&0<i.height&&l++}l===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function Lm(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function kg(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function zs(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return kg(t,n,e)}function Hg(e){return e.documentElement.clientHeight}function qg(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Lg(e,t,n,l,a,i,u,c,r){var x=t.nodeType===9?t:t.ownerDocument;try{var S=x.startViewTransition({update:function(){var p=x.defaultView,b=p.navigation&&p.navigation.transition,w=x.fonts.status;l();var k=[];if(w==="loaded"&&(Hg(x),x.fonts.status==="loading"&&k.push(x.fonts.ready)),w=k.length,e!==null)for(var ie=e.suspenseyImages,y=0,d=0;d<ie.length;d++){var v=ie[d];if(!v.complete){var N=v.getBoundingClientRect();if(0<N.bottom&&0<N.right&&N.top<p.innerHeight&&N.left<p.innerWidth){if(y+=o0(v),y>Pu){k.length=w;break}v=new Promise(qg.bind(v)),k.push(v)}}}if(0<k.length)return p=Promise.race([Promise.all(k),new Promise(function(B){return setTimeout(B,500)})]).then(a,a),(b?Promise.allSettled([b.finished,p]):p).then(i,i);if(a(),b)return b.finished.then(i,i);i()},types:n});x.__reactViewTransition=S;var M=[];return S.ready.then(function(){for(var p=x.documentElement.getAnimations({subtree:!0}),b=0;b<p.length;b++){var w=p[b],k=w.effect,ie=k.pseudoElement;if(ie!=null&&ie.startsWith("::view-transition")){M.push(w),w=k.getKeyframes();for(var y=ie=void 0,d=!0,v=0;v<w.length;v++){var N=w[v],B=N.width;if(ie===void 0)ie=B;else if(ie!==B){d=!1;break}if(B=N.height,y===void 0)y=B;else if(y!==B){d=!1;break}delete N.width,delete N.height,N.transform==="none"&&delete N.transform}d&&ie!==void 0&&y!==void 0&&(k.setKeyframes(w),d=getComputedStyle(k.target,k.pseudoElement),d.width!==ie||d.height!==y)&&(d=w[0],d.width=ie,d.height=y,d=w[w.length-1],d.width=ie,d.height=y,k.setKeyframes(w))}}u()},function(p){x.__reactViewTransition===S&&(x.__reactViewTransition=null);try{if(typeof p=="object"&&p!==null)switch(p.name){case"InvalidStateError":(p.message==="View transition was skipped because document visibility state is hidden."||p.message==="Skipping view transition because document visibility state has become hidden."||p.message==="Skipping view transition because viewport size changed."||p.message==="Transition was aborted because of invalid state")&&(p=null)}p!==null&&r(p)}finally{l(),a(),u()}}),S.finished.finally(function(){for(var p=0;p<M.length;p++)M[p].cancel();x.__reactViewTransition===S&&(x.__reactViewTransition=null),c()}),S}catch{return l(),a(),u(),null}}function kl(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}kl.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:X({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},kl.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),l=[],a=0;a<n.length;a++){var i=n[a].effect;i!==null&&i.target===e&&i.pseudoElement===t&&l.push(n[a])}return l},kl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Gm(e){return{name:e,group:new kl("group",e),imagePair:new kl("image-pair",e),old:new kl("old",e),new:new kl("new",e)}}function Ht(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ht.prototype.addEventListener=function(e,t,n){var l=null,a=null;if(!(n!=null&&typeof n!="boolean"&&(l=n.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(Vm(i,e,t,n)===-1){var u=this,c=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(c=function(r){u.removeEventListener(e,t,n),typeof t=="function"?t.call(this,r):t.handleEvent(r)}),l!==null&&(a=u.removeEventListener.bind(u,e,t,n),l.addEventListener("abort",a,{once:!0}),a=l.removeEventListener.bind(l,"abort",a)),l=Ta(n),i.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:c,cleanup:a}),h(this._fragmentFiber.child,!1,Gg,e,c,l)}this._eventListeners=i}};function Gg(e,t,n,l){return H(e).addEventListener(t,n,l),!1}Ht.prototype.removeEventListener=function(e,t,n){var l=this._eventListeners;if(l!==null&&(t=Vm(l,e,t,n),t!==-1)){var a=l[t];n=a.attachedListener;var i=a.cleanup;a=Ta(a.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Yg,e,n,a),l.splice(t,1),i!==null&&i()}};function Yg(e,t,n,l){return H(e).removeEventListener(t,n,l),!1}function Ta(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Ym(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Vm(e,t,n,l){if(e.length===0)return-1;l=Ym(l);for(var a=0;a<e.length;a++){var i=e[a];if(i.type===t&&i.listener===n&&Ym(i.optionsOrUseCapture)===l)return a}return-1}Ht.prototype.dispatchEvent=function(e){var t=A(this._fragmentFiber);if(t===null)return!0;t=H(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var l=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var a=0;a<n.length;a++){var i=n[a];l.addEventListener(i.type,i.attachedListener,Ta(i.optionsOrUseCapture))}if(t.appendChild(l),e=l.dispatchEvent(e),n)for(a=0;a<n.length;a++)i=n[a],l.removeEventListener(i.type,i.attachedListener,Ta(i.optionsOrUseCapture));return t.removeChild(l),e}return t.dispatchEvent(e)},Ht.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Qm,e,void 0,void 0)};function Qm(e,t){return e.tag===6?!1:(e=H(e),ey(e,t))}Ht.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Ts,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Qm(t[n],e);n--);};function Ts(e,t){return t.push(e),!1}Ht.prototype.blur=function(){var e=A(this._fragmentFiber);e!==null&&(e=H(e),e=Si(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Vg,e,void 0,void 0))};function Vg(e,t){return e.tag===6?!1:(e=H(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Ht.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Qg,e,void 0,void 0)};function Qg(e,t){return e.tag===6||(e=H(e),t.observe(e)),!1}Ht.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Xg,e,void 0,void 0);for(var n=t=0;n<on.length;n++){var l=on[n];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):on[t++]=l}on.length=t}};function Xg(e,t){return e.tag===6||(e=H(e),t.unobserve(e)),!1}var on=[],Ns=!1;function Zg(e,t,n){on.push({fragmentInstance:e,observer:t,instance:n}),Ns||(Ns=!0,ty(function(){Ns=!1;var l=on;on=[];for(var a=0;a<l.length;a++){var i=l[a];i.observer.unobserve(i.instance)}}))}Ht.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,$g,e,void 0,void 0),e};function $g(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=H(e),t.push.apply(t,e.getClientRects());return!1}Ht.prototype.getRootNode=function(e){var t=A(this._fragmentFiber);return t===null?this:H(t).getRootNode(e)},Ht.prototype.compareDocumentPosition=function(e){var t=A(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Ts,n,void 0,void 0);var l=H(t);if(n.length===0){if(n=l,J(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var a=l=n.compareDocumentPosition(e);return n===e?a=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=te(t)[1],n===null?a=Node.DOCUMENT_POSITION_PRECEDING:(e=H(n).compareDocumentPosition(e),a=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=H(n[0]),a=H(n[n.length-1]);var i=J(this._fragmentFiber)?t.parentElement:l;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=i.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=t.compareDocumentPosition(e),c=a.compareDocumentPosition(e),r=u&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=l&&i&&u&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,t=l&&t===e||i&&a===e||r||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&t===e||!i&&a===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Ig(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Ig(e,t,n,l,a){var i=gl(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===t||i.alternate===t)){n=!0;break e}i=i.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=a.ownerDocument,a===i||a===i.documentElement||a===i.body;e:{for(i=t,t=A(t);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==t&&i.alternate!==t)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!i)&&!(t=i===n)&&(t=nt(n,i,Le),t===null?t=!1:(h(t,!0,tt,i,n),i=C,C=null,t=i!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!i)&&!(t=i===l)&&(t=nt(l,i,Le),t===null?t=!1:(h(t,!0,bt,i,l),i=C,le=C=null,t=i!==null)),t):!1}function Xm(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ht.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var t=[];h(this._fragmentFiber.child,!1,Ts,t,void 0,void 0);var n=e!==!1;if(t.length===0){var l=te(this._fragmentFiber);if(l=n?l[1]||l[0]||A(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=H(l),Xm(e,n);return}if(l=H(l),l.nodeType!==9){if(l.nodeType===11){n="host"in l?l.host:null,n!==null&&n.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=n?t.length-1:0;l!==(n?-1:t.length);){var a=t[l];a.tag===6?(a=H(a),Xm(a,n)):H(a).scrollIntoView(e),l+=n?-1:1}};function Kg(e,t){return e=H(e),Zm(e,t),!1}function Zm(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function $m(e,t){var n=t._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];e.addEventListener(a.type,a.attachedListener,Ta(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(i){for(var u=0,c=0;c<on.length;c++){var r=on[c];(r.fragmentInstance!==t||r.observer!==i||r.instance!==e)&&(on[u++]=r)}on.length=u,i.observe(e)}),Zm(e,t))}function Jg(e,t){var n=t._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];e.removeEventListener(a.type,a.attachedListener,Ta(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(i){typeof i.rootMargin=="string"?Zg(t,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Ms(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Ms(n),Gi(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Fg(e,t,n,l){for(;e.nodeType===1;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[qa])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Jt(e.nextSibling),e===null)break}return null}function Wg(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Jt(e.nextSibling),e===null))return null;return e}function Im(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Jt(e.nextSibling),e===null))return null;return e}function Ds(e){return e.data==="$?"||e.data==="$~"}function Cs(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Pg(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var l=function(){t(),n.removeEventListener("DOMContentLoaded",l)};n.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Jt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var js=null;function Km(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Jt(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Jm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function ey(e,t){function n(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return l}function ty(e){Um(function(){Um(function(t){return e(t)})})}function Fm(e,t,n){switch(t=Si(n),e){case"html":if(e=t.documentElement,!e)throw Error(s(452));return e;case"head":if(e=t.head,!e)throw Error(s(453));return e;case"body":if(e=t.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Wm(e,t,n){for(var l in n){var a=n[l];n.hasOwnProperty(l)&&a!=null&&Ce(e,t,l,null,Eg,a)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===rn&&(e.onclick=null),Gi(e)}function ws(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Gi(e)}var Ft=new Map,Pm=new Set;function zi(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Un=F.d;F.d={f:ny,r:ly,D:ay,C:iy,L:uy,m:oy,X:sy,S:cy,M:ry};function ny(){var e=Un.f(),t=Qu();return e||t}function ly(e){var t=Yl(e);t!==null&&t.tag===5&&t.type==="form"?ef(t):Un.r(e)}var Na=typeof document>"u"?null:document;function e0(e,t,n){var l=Na;if(l&&typeof t=="string"&&t){var a=Vt(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),Pm.has(a)||(Pm.add(a),e={rel:e,crossOrigin:n,href:t},l.querySelector(a)===null&&(t=l.createElement("link"),ct(t,"link",e),Fe(t),l.head.appendChild(t)))}}function ay(e){Un.D(e),e0("dns-prefetch",e,null)}function iy(e,t){Un.C(e,t),e0("preconnect",e,t)}function uy(e,t,n){Un.L(e,t,n);var l=Na;if(l&&e&&t){var a='link[rel="preload"][as="'+Vt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+Vt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+Vt(n.imageSizes)+'"]')):a+='[href="'+Vt(e)+'"]';var i=a;switch(t){case"style":i=Ma(e);break;case"script":i=Da(e)}if(!(Ft.has(i)||(e=X({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Ft.set(i,e),l.querySelector(a)!==null||t==="style"&&l.querySelector(Ti(i))||t==="script"&&l.querySelector(Ni(i))))){var u=l.createElement("link");ct(u,"link",e),t==="style"&&(u[Li]=!0,u.onload=u.onerror=function(){fr(u)}),Fe(u),l.head.appendChild(u)}}}function oy(e,t){Un.m(e,t);var n=Na;if(n&&e){var l=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+Vt(l)+'"][href="'+Vt(e)+'"]',i=a;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Da(e)}if(!Ft.has(i)&&(e=X({rel:"modulepreload",href:e},t),Ft.set(i,e),n.querySelector(a)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Ni(i)))return}l=n.createElement("link"),ct(l,"link",e),Fe(l),n.head.appendChild(l)}}}function cy(e,t,n){Un.S(e,t,n);var l=Na;if(l&&e){var a=Vl(l).hoistableStyles,i=Ma(e);t=t||"default";var u=a.get(i);if(!u){var c={loading:0,preload:null};if(u=l.querySelector(Ti(i)))c.loading=5;else{e=X({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Ft.get(i))&&Es(e,n);var r=u=l.createElement("link");Fe(r),ct(r,"link",e),r._p=new Promise(function(x,S){r.onload=x,r.onerror=S}),r.addEventListener("load",function(){c.loading|=1}),r.addEventListener("error",function(){c.loading|=2}),c.loading|=4,Fu(u,t,l)}u={type:"stylesheet",instance:u,count:1,state:c},a.set(i,u)}}}function sy(e,t){Un.X(e,t);var n=Na;if(n&&e){var l=Vl(n).hoistableScripts,a=Da(e),i=l.get(a);i||(i=n.querySelector(Ni(a)),i||(e=X({src:e,async:!0},t),(t=Ft.get(a))&&As(e,t),i=n.createElement("script"),Fe(i),ct(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(a,i))}}function ry(e,t){Un.M(e,t);var n=Na;if(n&&e){var l=Vl(n).hoistableScripts,a=Da(e),i=l.get(a);i||(i=n.querySelector(Ni(a)),i||(e=X({src:e,async:!0,type:"module"},t),(t=Ft.get(a))&&As(e,t),i=n.createElement("script"),Fe(i),ct(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(a,i))}}function t0(e,t,n,l){var a=(a=Wt.current)?zi(a):null;if(!a)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Ma(n.href),t=Vl(a).hoistableStyles,l=t.get(n),l||(l={type:"style",instance:null,count:0,state:null},t.set(n,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Ma(n.href);var i=Vl(a).hoistableStyles,u=i.get(e);if(u||(a=a.ownerDocument||a,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,u),(i=a.querySelector(Ti(e)))?i._p||(u.instance=i,u.state.loading=5):(i=Ft.get(e),i||(i={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ft.set(e,i)),dy(a,e,i,u.state))),t&&l===null)throw Error(s(528,""));return u}if(t&&l!==null)throw Error(s(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Da(n),t=Vl(a).hoistableScripts,l=t.get(n),l||(l={type:"script",instance:null,count:0,state:null},t.set(n,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Ma(e){return'href="'+Vt(e)+'"'}function Ti(e){return'link[rel="stylesheet"]['+e+"]"}function n0(e){return X({},e,{"data-precedence":e.precedence,precedence:null})}function dy(e,t,n,l){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Li]!==!0){l.loading=1;return}}else t=e.createElement("link"),t[Li]=!0,t.onload=t.onerror=fr.bind(null,t),ct(t,"link",n),Fe(t),e.head.appendChild(t);l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2})}function Da(e){return'[src="'+Vt(e)+'"]'}function Ni(e){return"script[async]"+e}function l0(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+Vt(n.href)+'"]');if(l)return t.instance=l,Fe(l),l;var a=X({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),Fe(l),ct(l,"style",a),Fu(l,n.precedence,e),t.instance=l;case"stylesheet":a=Ma(n.href);var i=e.querySelector(Ti(a));if(i)return t.state.loading|=4,t.instance=i,Fe(i),i;l=n0(n),(a=Ft.get(a))&&Es(l,a),i=(e.ownerDocument||e).createElement("link"),Fe(i);var u=i;return u._p=new Promise(function(c,r){u.onload=c,u.onerror=r}),ct(i,"link",l),t.state.loading|=4,Fu(i,n.precedence,e),t.instance=i;case"script":return i=Da(n.src),(a=e.querySelector(Ni(i)))?(t.instance=a,Fe(a),a):(l=n,(a=Ft.get(i))&&(l=X({},n),As(l,a)),e=e.ownerDocument||e,a=e.createElement("script"),Fe(a),ct(a,"link",l),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(s(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,Fu(l,n.precedence,e));return t.instance}function Fu(e,t,n){for(var l=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=l.length?l[l.length-1]:null,i=a,u=0;u<l.length;u++){var c=l[u];if(c.dataset.precedence===t)i=c;else if(i!==a)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Es(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function As(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Wu=null;function a0(e,t,n){if(Wu===null){var l=new Map,a=Wu=new Map;a.set(n,l)}else a=Wu,l=a.get(n),l||(l=new Map,a.set(n,l));if(l.has(e))return l;for(l.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var i=n[a];if(!(i[qa]||i[lt]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(t)||"";u=e+u;var c=l.get(u);c?c.push(i):l.set(u,[i])}}return l}function _s(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function fy(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function i0(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function u0(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function o0(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function c0(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=o0(t),e.suspenseyImages.push(t)),e=py.bind(e),t.decode().then(e,e))}function my(e,t,n,l){if(n.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var a=Ma(l.href),i=t.querySelector(Ti(a));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Mi.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=i,Fe(i);return}i=t.ownerDocument||t,l=n0(l),(a=Ft.get(a))&&Es(l,a),i=i.createElement("link"),Fe(i);var u=i;u._p=new Promise(function(c,r){u.onload=c,u.onerror=r}),ct(i,"link",l),n.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Mi.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Pu=0;function hy(e,t){return e.stylesheets&&e.count===0&&to(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var l=setTimeout(function(){if(e.stylesheets&&to(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&Pu===0&&(Pu=62500*_g());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&to(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>Pu?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(a)}}:null}function s0(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)to(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Mi(){this.count--,s0(this)}function py(){this.imgCount--,s0(this)}var eo=null;function to(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,eo=new Map,t.forEach(gy,e),eo=null,Mi.call(e))}function gy(e,t){if(!(t.state.loading&4)){var n=eo.get(e);if(n)var l=n.get(null);else{n=new Map,eo.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<a.length;i++){var u=a[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(n.set(u.dataset.precedence,u),l=u)}l&&n.set(null,l)}a=t.instance,u=a.getAttribute("data-precedence"),i=n.get(u)||l,i===l&&n.set(null,a),n.set(u,a),this.count++,l=Mi.bind(this),a.addEventListener("load",l),a.addEventListener("error",l),i?i.parentNode.insertBefore(a,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var Ca={$$typeof:Ge,Provider:null,Consumer:null,_currentValue:wt,_currentValue2:wt,_threadCount:0};function yy(e,t,n,l,a,i,u,c,r){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fo(0),this.hiddenUpdates=fo(null),this.identifierPrefix=l,this.onUncaughtError=a,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=r,this.transitionTypes=null,this.incompleteTransitions=new Map}function r0(e,t,n,l,a,i,u,c,r,x,S,M){return e=new yy(e,t,n,u,r,x,S,M,c),t=1,i===!0&&(t|=24),i=Nt(3,null,null,t),e.current=i,i.stateNode=e,t=$o(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:l,isDehydrated:n,cache:t},Fo(i),e}function d0(e){return e?(e=Pl,e):Pl}function f0(e,t,n,l,a,i){a=d0(a),l.context===null?l.context=a:l.pendingContext=a,l=$n(t),l.payload={element:n},i=i===void 0?null:i,i!==null&&(l.callback=i),n=In(e,l,t),n!==null&&(jt(n,e,t),ni(n,e,t))}function m0(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Os(e,t){m0(e,t),(e=e.alternate)&&m0(e,t)}function h0(e){if(e.tag===13||e.tag===31){var t=bl(e,67108864);t!==null&&jt(t,e,67108864),Os(e,67108864)}}function p0(e){if(e.tag===13||e.tag===31){var t=kt();t=mo(t);var n=bl(e,t);n!==null&&jt(n,e,t),Os(e,t)}}var ja=!0;function xy(e,t,n,l){var a=q.T;q.T=null;var i=F.p;try{F.p=2,Rs(e,t,n,l)}finally{F.p=i,q.T=a}}function vy(e,t,n,l){var a=q.T;q.T=null;var i=F.p;try{F.p=8,Rs(e,t,n,l)}finally{F.p=i,q.T=a}}function Rs(e,t,n,l){if(ja){var a=Bs(l);if(a===null)ps(e,t,l,no,n),y0(e,l);else if(Sy(a,e,t,n,l))l.stopPropagation();else if(y0(e,l),t&4&&-1<by.indexOf(e)){for(;a!==null;){var i=Yl(a);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=pl(i.pendingLanes);if(u!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var r=1<<31-Et(u);c.entanglements[1]|=r,u&=~r}bn(i),(Te&6)===0&&(Gu=ft()+500,xi(0))}}break;case 31:case 13:c=bl(i,2),c!==null&&jt(c,i,2),Qu(),Os(i,2)}if(i=Bs(l),i===null&&ps(e,t,l,no,n),i===a)break;a=i}a!==null&&l.stopPropagation()}else ps(e,t,l,null,n)}}function Bs(e){return e=bo(e),Us(e)}var no=null;function Us(e){if(no=null,e=gl(e),e!==null){var t=R(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=K(t),e!==null)return e;e=null}else if(n===31){if(e=W(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return no=e,null}function g0(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(z()){case O:return 2;case G:return 8;case pe:case He:return 32;case Yt:return 268435456;default:return 32}default:return 32}}var ks=!1,ul=null,ol=null,cl=null,Di=new Map,Ci=new Map,sl=[],by="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function y0(e,t){switch(e){case"focusin":case"focusout":ul=null;break;case"dragenter":case"dragleave":ol=null;break;case"mouseover":case"mouseout":cl=null;break;case"pointerover":case"pointerout":Di.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ci.delete(t.pointerId)}}function ji(e,t,n,l,a,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:l,nativeEvent:i,targetContainers:[a]},t!==null&&(t=Yl(t),t!==null&&h0(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function Sy(e,t,n,l,a){switch(t){case"focusin":return ul=ji(ul,e,t,n,l,a),!0;case"dragenter":return ol=ji(ol,e,t,n,l,a),!0;case"mouseover":return cl=ji(cl,e,t,n,l,a),!0;case"pointerover":var i=a.pointerId;return Di.set(i,ji(Di.get(i)||null,e,t,n,l,a)),!0;case"gotpointercapture":return i=a.pointerId,Ci.set(i,ji(Ci.get(i)||null,e,t,n,l,a)),!0}return!1}function x0(e){var t=gl(e.target);if(t!==null){var n=R(t);if(n!==null){if(t=n.tag,t===13){if(t=K(n),t!==null){e.blockedOn=t,sr(e.priority,function(){p0(n)});return}}else if(t===31){if(t=W(n),t!==null){e.blockedOn=t,sr(e.priority,function(){p0(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function lo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Bs(e.nativeEvent);if(n===null){n=e.nativeEvent;var l=new n.constructor(n.type,n);vo=l,n.target.dispatchEvent(l),vo=null}else return t=Yl(n),t!==null&&h0(t),e.blockedOn=n,!1;t.shift()}return!0}function v0(e,t,n){lo(e)&&n.delete(t)}function zy(){ks=!1,ul!==null&&lo(ul)&&(ul=null),ol!==null&&lo(ol)&&(ol=null),cl!==null&&lo(cl)&&(cl=null),Di.forEach(v0),Ci.forEach(v0)}function ao(e,t){e.blockedOn===t&&(e.blockedOn=null,ks||(ks=!0,g.unstable_scheduleCallback(g.unstable_NormalPriority,zy)))}var io=null;function b0(e){io!==e&&(io=e,g.unstable_scheduleCallback(g.unstable_NormalPriority,function(){io===e&&(io=null);for(var t=0;t<e.length;t+=3){var n=e[t],l=e[t+1],a=e[t+2];if(typeof l!="function"){if(Us(l||n)===null)continue;break}var i=Yl(n);i!==null&&(e.splice(t,3),t-=3,xc(i,{pending:!0,data:a,method:n.method,action:l},l,a))}}))}function wa(e){function t(r){return ao(r,e)}ul!==null&&ao(ul,e),ol!==null&&ao(ol,e),cl!==null&&ao(cl,e),Di.forEach(t),Ci.forEach(t);for(var n=0;n<sl.length;n++){var l=sl[n];l.blockedOn===e&&(l.blockedOn=null)}for(;0<sl.length&&(n=sl[0],n.blockedOn===null);)x0(n),n.blockedOn===null&&sl.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(l=0;l<n.length;l+=3){var a=n[l],i=n[l+1],u=a[Tt]||null;if(typeof i=="function")u||b0(n);else if(u){var c=null;if(i&&i.hasAttribute("formAction")){if(a=i,u=i[Tt]||null)c=u.formAction;else if(Us(a)!==null)continue}else c=u.action;typeof c=="function"?n[l+1]=c:(n.splice(l,3),l-=3),b0(n)}}}function S0(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return a=u})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),l||setTimeout(n,20)}function n(){if(!l&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function Hs(e){this._internalRoot=e}uo.prototype.render=Hs.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));var n=t.current,l=kt();f0(n,l,e,t,null,null)},uo.prototype.unmount=Hs.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;f0(e.current,2,null,e,null,null),Qu(),t[Gl]=null}};function uo(e){this._internalRoot=e}uo.prototype.unstable_scheduleHydration=function(e){if(e){var t=cr();e={blockedOn:null,target:e,priority:t};for(var n=0;n<sl.length&&t!==0&&t<sl[n].priority;n++);sl.splice(n,0,e),n===0&&x0(e)}};var z0=T.version;if(z0!=="19.3.1")throw Error(s(527,z0,"19.3.1"));F.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=Z(t),e=e!==null?E(e):null,e=e===null?null:e.stateNode,e};var Ty={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:q,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var oo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!oo.isDisabled&&oo.supportsFiber)try{sn=oo.inject(Ty),Je=oo}catch{}}return Ei.createRoot=function(e,t){if(!j(e))throw Error(s(299));var n=!1,l="",a=df,i=ff,u=mf;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),t=r0(e,1,!1,null,null,n,l,null,a,i,u,S0),e[Gl]=t.current,hs(e),new Hs(t)},Ei.hydrateRoot=function(e,t,n){if(!j(e))throw Error(s(299));var l=!1,a="",i=df,u=ff,c=mf,r=null;return n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(i=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(c=n.onRecoverableError),n.formState!==void 0&&(r=n.formState)),t=r0(e,1,!0,t,n??null,l,a,r,i,u,c,S0),t.context=d0(null),n=t.current,l=kt(),l=mo(l),a=$n(l),a.callback=null,In(n,a,l),n=l,t.current.lanes=n,Ha(t,n),bn(t),e[Gl]=t.current,hs(e),new uo(t)},Ei.version="19.3.1",Ei}var _0;function Oy(){if(_0)return Gs.exports;_0=1;function g(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(g)}catch(T){console.error(T)}}return g(),Gs.exports=_y(),Gs.exports}var Ry=Oy();const By=g=>(g.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function Uy(g,T,f=[]){if(T==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:By(g),size:24,node:T,...f.length>0?{aliases:f}:{}}}const ky=g=>{let T="",f=!1;for(const s of g){if(s==="-"||s==="_"||s<=" "){f=T.length>0;continue}T.length===0?T+=s.toLowerCase():T+=f?s.toUpperCase():s,f=!1}return T},Hy=g=>{const T=ky(g);return T.charAt(0).toUpperCase()+T.slice(1)},Ks=(...g)=>{const T=new Set;for(const f of g)if(typeof f=="string")for(const s of f.split(/\s+/))s&&T.add(s);return[...T].join(" ")},Ea={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function Xs(g){return g!=null}function qy(g,T={}){var A,J;const f=T.attributeNames??{},s=te=>f[te]??te,j=g.size??g.width??Ea.width,R=g.size??g.height??Ea.height,K=((A=g.aliases)==null?void 0:A.filter(te=>typeof te=="string"&&te.trim()!=="").map(te=>`lucide-${te}`))??[],W=[...g.name?[`lucide-${g.name}`]:[],...K],P=((J=T.className)==null?void 0:J.split(" ").filter(Boolean))??[],Z=T.includeDefaultClasses===!1?Ks(...P):Ks("lucide",...W,...P);let E=T.strokeWidth??Ea["stroke-width"];if(T.absoluteStrokeWidth){const te=Number(E)*Number(g.size??g.width??Ea.width)/Number(T.size??T.width??Ea.width);Number.isFinite(te)&&(E=te)}return["svg",{...Object.entries(Ea).reduce((te,[ce,H])=>(te[s(ce)]=H,te),{}),..."color"in T&&T.color&&{[s("stroke")]:T.color},..."size"in T&&Xs(T.size)&&{[s("width")]:T.size,[s("height")]:T.size},..."width"in T&&Xs(T.width)&&{[s("width")]:T.width},..."height"in T&&Xs(T.height)&&{[s("height")]:T.height},[s("stroke-width")]:E,...Z&&{[s("class")]:Z},[s("viewBox")]:`0 0 ${j} ${R}`,...T.hasA11yProp===!1?{[s("aria-hidden")]:"true"}:{},..."attributes"in T&&T.attributes},g.node.map(te=>{const[ce,H,C]=te,le=T.nonScalingStroke?{[s("vector-effect")]:"non-scaling-stroke",...H}:H;return C?[ce,le,C]:[ce,le]})]}function Ly(g,T={}){return qy(g,{...T,attributeNames:{...T.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const Gy=g=>{if(g==null||typeof g!="object")return!1;for(const T in g)if(Object.prototype.hasOwnProperty.call(g,T)&&(T.startsWith("aria-")||T==="role"||T==="title")&&g[T]!=null)return!0;return!1},Yy=U.createContext({}),Vy=()=>U.useContext(Yy),Qy=U.forwardRef(({color:g,size:T,width:f,height:s,strokeWidth:j,absoluteStrokeWidth:R,nonScalingStroke:K,className:W="",children:P,iconNode:Z=[],icon:E={node:Z,aliases:[],size:24},...h},A)=>{const{size:J=24,strokeWidth:te=2,absoluteStrokeWidth:ce=!1,nonScalingStroke:H=!1,color:C="currentColor",className:le=""}=Vy()??{},tt=!!P||Gy(h),[bt,Le,nt=[]]=Ly(E,{color:g??C,width:f??T??J,height:s??T??J,strokeWidth:j??te,absoluteStrokeWidth:R??ce,nonScalingStroke:K??H,className:Ks(le,W),hasA11yProp:tt,attributes:h});return U.createElement(bt,{ref:A,...Le},[...nt.map(([X,ue])=>U.createElement(X,ue)),...Array.isArray(P)?P:[P]])});function ne(g,T=[],f=[]){const s=typeof g=="string"?Uy(g,T,f):g,j=U.forwardRef(({className:R,...K},W)=>U.createElement(Qy,{ref:W,icon:s,className:R,...K}));return s.name&&(j.displayName=Hy(s.name)),j}const H0={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};H0.node;const Xy=ne(H0),q0={name:"bell",size:24,node:[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]]};q0.node;const Zy=ne(q0),L0={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};L0.node;const _i=ne(L0),G0={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};G0.node;const $y=ne(G0),Y0={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};Y0.node;const Iy=ne(Y0),V0={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};V0.node;const co=ne(V0),Q0={name:"circle-check",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16 9-5.5 5.5L8 12",key:"xofnsj"}]],aliases:["check-circle-2"]};Q0.node;const Ky=ne(Q0),X0={name:"cloud-upload",size:24,node:[["path",{d:"M12 13v8",key:"1l5pq0"}],["path",{d:"M5 16.75A7 7 0 1115.71 9h1.79a4.5 4.5 0 011.5 8.742",key:"3yx0o9"}],["path",{d:"m9 16 3-3 3 3",key:"1idcnm"}]],aliases:["upload-cloud"]};X0.node;const Jy=ne(X0),Z0={name:"code-xml",size:24,node:[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],aliases:["code-2"]};Z0.node;const Fy=ne(Z0),$0={name:"contrast",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 18a6 6 0 0 0 0-12v12z",key:"j4l70d"}]]};$0.node;const Wy=ne($0),I0={name:"copy",size:24,node:[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]};I0.node;const so=ne(I0),K0={name:"cpu",size:24,node:[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]]};K0.node;const Py=ne(K0),J0={name:"eye",size:24,node:[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};J0.node;const e1=ne(J0),F0={name:"file-text",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]};F0.node;const Zs=ne(F0),W0={name:"folder-open",size:24,node:[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]};W0.node;const O0=ne(W0),P0={name:"folder-plus",size:24,node:[["path",{d:"M12 10v6",key:"1bos4e"}],["path",{d:"M9 13h6",key:"1uhe8q"}],["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]]};P0.node;const t1=ne(P0),eh={name:"folder",size:24,node:[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]]};eh.node;const n1=ne(eh),th={name:"grid-3x3",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]],aliases:["grid","grid-3-x-3"]};th.node;const l1=ne(th),nh={name:"image",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]};nh.node;const $s=ne(nh),lh={name:"key-round",size:24,node:[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]]};lh.node;const a1=ne(lh),ah={name:"layers",size:24,node:[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],aliases:["layers-3"]};ah.node;const i1=ne(ah),ih={name:"list",size:24,node:[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]]};ih.node;const u1=ne(ih),uh={name:"maximize-2",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]]};uh.node;const o1=ne(uh),oh={name:"monitor",size:24,node:[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]};oh.node;const Ws=ne(oh),ch={name:"moon",size:24,node:[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]]};ch.node;const Ps=ne(ch),sh={name:"panel-right-close",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M15 3v18",key:"14nvp0"}],["path",{d:"m8 9 3 3-3 3",key:"12hl5m"}]]};sh.node;const c1=ne(sh),rh={name:"panel-right-open",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M15 3v18",key:"14nvp0"}],["path",{d:"m10 15-3-3 3-3",key:"1pgupc"}]]};rh.node;const s1=ne(rh),dh={name:"pen-line",size:24,node:[["path",{d:"M13 21h8",key:"1jsn5i"}],["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}]],aliases:["edit-3"]};dh.node;const r1=ne(dh),fh={name:"refresh-cw",size:24,node:[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]};fh.node;const mh=ne(fh),hh={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};hh.node;const d1=ne(hh),ph={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]]};ph.node;const er=ne(ph),gh={name:"send",size:24,node:[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]};gh.node;const f1=ne(gh),yh={name:"shield-check",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]};yh.node;const m1=ne(yh),xh={name:"shopping-cart",size:24,node:[["path",{d:"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18",key:"uebgi3"}],["path",{d:"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25",key:"1j7c9p"}],["circle",{cx:"18",cy:"20",r:"2",key:"t9985n"}],["circle",{cx:"8",cy:"20",r:"2",key:"ckkr5m"}]]};xh.node;const h1=ne(xh),vh={name:"sliders-horizontal",size:24,node:[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]]};vh.node;const p1=ne(vh),bh={name:"smartphone",size:24,node:[["rect",{x:"6",y:"2",width:"12",height:"20",rx:"2",ry:"2",key:"681lq1"}],["path",{d:"M12 18h.01",key:"mhygvu"}]]};bh.node;const tr=ne(bh),Sh={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};Sh.node;const zh=ne(Sh),Th={name:"star",size:24,node:[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]};Th.node;const g1=ne(Th),Nh={name:"sun",size:24,node:[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]};Nh.node;const nr=ne(Nh),Mh={name:"tablet",size:24,node:[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",ry:"2",key:"76otgf"}],["line",{x1:"12",x2:"12.01",y1:"18",y2:"18",key:"1dp563"}]]};Mh.node;const Dh=ne(Mh),Ch={name:"trash",size:24,node:[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],aliases:["trash-2"]};Ch.node;const R0=ne(Ch),jh={name:"trending-up",size:24,node:[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]]};jh.node;const y1=ne(jh),wh={name:"upload",size:24,node:[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]]};wh.node;const x1=ne(wh),Eh={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};Eh.node;const v1=ne(Eh),Ah={name:"zap",size:24,node:[["path",{d:"M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z",key:"1v7up4"}]]};Ah.node;const b1=ne(Ah),_h=[{id:"inputs",name:"Inputs & Forms",count:200,description:"Accessible inputs, OTP fields, command comboboxes, dropzones, and multi-step controls.",iconName:"FormInput",archetypes:["Aurax MediaGalleryDialog & Picker","OTP Verification Field","Command Search Bar","File Dropzone Upload","Dual Range Slider","Multi-Tag Select","Currency & Crypto Input","Date Range Picker","Color Swatch Picker","Credit Card Checkout Input","Phone Country Input","Password Strength Input","Inline Editable Field","Rich Text Toolbar Input","Mention Autocomplete","Schedule Time Slot Picker","Toggle Switch Group","Segmented Radio Pill","Stepper Counter Input","API Key Masked Input"]},{id:"buttons",name:"Buttons & Actions",count:150,description:"Micro-interaction buttons, split dropdown triggers, async loaders, and floating action bars.",iconName:"MousePointerClick",archetypes:["Primary CTA Button","Split Action Dropdown","Async Loading Button","Copy to Clipboard Pill","Floating Action Trigger","Social OAuth Button","Keyboard Shortcut Button","Magnetic Shine Button","Destructive Hold Button","Toggle Bookmark Button","Icon Morph Action","Multi-Action Button Group","Voice Record Trigger","Download Progress Button","Theme Switcher Pill"]},{id:"navigation",name:"Navigation & Menus",count:150,description:"Responsive top navbars, collapsible sidebars, mobile bottom docks, and command palettes.",iconName:"Compass",archetypes:["Responsive Top Navbar","Collapsible App Sidebar","Mobile Bottom Tab Bar","Breadcrumb Trail","Mega Menu Popover","Cursor Pagination Bar","Command Palette (⌘K)","Multi-Step Wizard Header","Vertical Settings Tabs","Floating MacOS Dock","Contextual Action Bar","Workspace Switcher Menu","Notification Bell Menu","Anchor Table of Contents","Filter Pill Sub-Navbar"]},{id:"cards",name:"Cards & Containers",count:150,description:"Bento grid cells, SaaS pricing cards, user profile headers, and interactive media containers.",iconName:"LayoutGrid",archetypes:["Bento Feature Cell","SaaS Tier Pricing Card","Developer Profile Card","Article Preview Card","Customer Testimonial Card","Remote Job Listing Card","Live Event Ticket Card","KPI Metric Summary Card","Interactive Audio/Video Card","Project Milestone Card","Integration App Card","Changelog Release Card","Team Member Bio Card","NFT / Digital Asset Card","Collapsible Accordion Card"]},{id:"data-display",name:"Data Display & Tables",count:150,description:"Sortable data tables, kanban lanes, activity timelines, tree explorers, and code diffs.",iconName:"Table2",archetypes:["Sortable Enterprise Table","Kanban Task Column","Git Commit Timeline","Key-Value Description List","File Tree Explorer","Feature Comparison Matrix","Real-Time Audit Log","Syntax Code Block","Interactive JSON Inspector","Monthly Schedule Grid","Leaderboard Ranking List","API Endpoint Reference","Diff Viewer Block","Environment Variable Table","Webhook Delivery Log"]},{id:"charts",name:"Charts & Micro-Viz",count:120,description:"SVG sparklines, radial gauges, contribution heatmaps, usage quotas, and funnel metrics.",iconName:"BarChart3",archetypes:["Revenue Area Sparkline","KPI Delta Stat Card","Circular Quota Ring","Stacked Bar Breakdown","Latency Gauge Meter","Contribution Heatmap Grid","Conversion Funnel Bar","Storage Usage Bar","Live Ticker Tape","Multi-Axis Radar Widget","Uptime Status Strip","Cohort Retention Matrix"]},{id:"overlays",name:"Overlays & Feedback",count:130,description:"Confirmation dialogs, slide-over drawers, stacked toasts, context menus, and mobile sheets.",iconName:"Layers",archetypes:[" Glass Modal Dialog","Slide-Over Detail Drawer","Stacked Toast Notification","Rich Profile Popover","Keyboard Shortcut Tooltip","System Announcement Banner","Destructive Confirm Modal","Right-Click Context Menu","Mobile Pull Bottom Sheet","Feature Spotlight Tour","Cookie Consent Floating Bar","Share Link Dialog","Feedback Emoji Popover"]},{id:"marketing",name:"Hero & Marketing",count:150,description:"High-converting SaaS heroes, bento grids, social proof clouds, FAQs, and newsletter footers.",iconName:"Sparkles",archetypes:["SaaS Split Hero Section","3-Column Feature Grid","Bento Product Showcase","Trusted Logo Cloud","Interactive FAQ Accordion","Gradient CTA Banner","Newsletter Capture Box","Multi-Column Mega Footer","Plan Comparison Section","Founder Quote Spotlight","Stats Counter Banner","Video Demo Showcase","Integration Ecosystem Ring","Customer Story Carousel","Launch Countdown Hero"]},{id:"auth",name:"Auth & Onboarding",count:100,description:"Passkey logins, split sign-up screens, 2FA TOTP prompts, and workspace onboarding checklists.",iconName:"ShieldCheck",archetypes:["Passkey & OAuth Login","Split Screen Sign-Up","2FA Authenticator Prompt","Magic Link Sent View","Workspace Organization Picker","Onboarding Progress Checklist","Role & Permission Selector","Invite Team Members Modal","Session Device Manager","API Token Generator Card"]},{id:"ecommerce",name:"E-Commerce UI",count:80,description:"Slide-out shopping carts, variant swatches, order tracking timelines, and verified review cards.",iconName:"ShoppingBag",archetypes:["Slide-Over Shopping Cart","Product Quick-View Card","Color & Size Swatch Picker","Order Summary Checkout","Shipment Tracking Timeline","Verified Review Breakdown","Flash Promo Countdown Bar","Saved Wishlist Grid"]},{id:"ai-chat",name:"AI & Chat Interfaces",count:70,description:"Multimodal prompt composers, streaming markdown bubbles, model switchers, and reasoning traces.",iconName:"Bot",archetypes:["Multimodal Prompt Composer","Streaming Response Bubble","LLM Model Switcher Pill","Source Citation Chip List","Token & Cost Meter","Chain-of-Thought Accordion","Voice Waveform Visualizer"]},{id:"feedback-states",name:"Empty & Skeleton States",count:50,description:"Zero-data illustrations, shimmer loading skeletons, 404 recovery blocks, and permission locks.",iconName:"Loader",archetypes:["Zero-Data Empty State","Shimmer Card Skeleton","404 Diagnostic Recovery","Scheduled Maintenance Card","RBAC Permission Locked View"]}],Oh=[{id:"v1",label:"Obsidian Glass",badge:"Glassmorphism",styleTone:"glass"},{id:"v2",label:"Minimal Studio",badge:"Ultra Clean",styleTone:"minimal"},{id:"v3",label:"Precision Border",badge:"1px Hairline",styleTone:"bordered"},{id:"v4",label:"Soft Elevated",badge:"Layered Shadow",styleTone:"elevated"},{id:"v5",label:"Aurora Mesh",badge:"Gradient Accent",styleTone:"gradient"},{id:"v6",label:"Neo-Brutalist",badge:"High Contrast",styleTone:"brutalist"},{id:"v7",label:"Tactile Matte",badge:"Soft Surface",styleTone:"soft"},{id:"v8",label:"Cyber Pulse",badge:"Glow Ring",styleTone:"neon"},{id:"v9",label:"Dual Split",badge:"Two-Tone Layout",styleTone:"split"},{id:"v10",label:"Micro-Interactive",badge:"Stateful Motion",styleTone:"interactive"}],S1=(()=>{const g=[];let T=1;for(const f of _h)f.archetypes.forEach((s,j)=>{Oh.forEach((R,K)=>{const W=String(T).padStart(4,"0"),P=`${f.id}-${s.toLowerCase().replace(/[^a-z0-9]+/g,"-")}-${R.id}`;g.push({id:P,codeId:`NV-${W}`,name:`${s} — ${R.label}`,category:f.id,categoryName:f.name,archetype:s,archetypeIndex:j,variant:R,variantIndex:K,description:`Production-ready ${s.toLowerCase()} engineered with the ${R.label} (${R.badge}) design system preset. Supports scoped dark/light themes and container-responsive breakpoints.`,tags:[f.name.split(" ")[0].toLowerCase(),R.styleTone,R.badge.toLowerCase(),"responsive","dark-mode","a11y"],responsiveFeatures:["Stacks vertically under 420px mobile container","Touch-friendly 44px hit targets on mobile","Adaptive typography & horizontal overflow protection"],a11yNotes:"WAI-ARIA compliant roles, keyboard focus-visible rings, and AA/AAA contrast ratios."}),T++})});return g})(),z1={indigo:{bg:"bg-indigo-600",hover:"hover:bg-indigo-500",text:"text-indigo-500",softDark:"bg-indigo-500/15 text-indigo-300 border-indigo-500/30",softLight:"bg-indigo-50 text-indigo-700 border-indigo-200",ring:"focus:ring-indigo-500/30",border:"border-indigo-500"},emerald:{bg:"bg-emerald-600",hover:"hover:bg-emerald-500",text:"text-emerald-500",softDark:"bg-emerald-500/15 text-emerald-300 border-emerald-500/30",softLight:"bg-emerald-50 text-emerald-700 border-emerald-200",ring:"focus:ring-emerald-500/30",border:"border-emerald-500"},rose:{bg:"bg-rose-600",hover:"hover:bg-rose-500",text:"text-rose-500",softDark:"bg-rose-500/15 text-rose-300 border-rose-500/30",softLight:"bg-rose-50 text-rose-700 border-rose-200",ring:"focus:ring-rose-500/30",border:"border-rose-500"},amber:{bg:"bg-amber-600",hover:"hover:bg-amber-500",text:"text-amber-500",softDark:"bg-amber-500/15 text-amber-300 border-amber-500/30",softLight:"bg-amber-50 text-amber-800 border-amber-200",ring:"focus:ring-amber-500/30",border:"border-amber-500"},violet:{bg:"bg-violet-600",hover:"hover:bg-violet-500",text:"text-violet-500",softDark:"bg-violet-500/15 text-violet-300 border-violet-500/30",softLight:"bg-violet-50 text-violet-700 border-violet-200",ring:"focus:ring-violet-500/30",border:"border-violet-500"},cyan:{bg:"bg-cyan-600",hover:"hover:bg-cyan-500",text:"text-cyan-500",softDark:"bg-cyan-500/15 text-cyan-300 border-cyan-500/30",softLight:"bg-cyan-50 text-cyan-700 border-cyan-200",ring:"focus:ring-cyan-500/30",border:"border-cyan-500"}},T1={none:{card:"rounded-none",btn:"rounded-none"},md:{card:"rounded-lg",btn:"rounded-md"},xl:{card:"rounded-2xl",btn:"rounded-xl"},full:{card:"rounded-3xl",btn:"rounded-full"}},N1={compact:{pad:"p-3.5",gap:"gap-2.5"},default:{pad:"p-5",gap:"gap-4"},spacious:{pad:"p-7",gap:"gap-6"}};function Rh(g,T){const f=T.theme==="light",s=T.theme==="contrast",j=z1[T.accent],R=T1[T.radius],K=N1[T.density],W=g.variant.styleTone;let P=f?"bg-white":s?"bg-black":"bg-zinc-900/90",Z=f?"border border-zinc-200/90":s?"border-2 border-white":"border border-zinc-800";return W==="glass"?(P=f?"bg-white/80 backdrop-blur-md shadow-sm":"bg-zinc-900/65 backdrop-blur-md",Z=f?"border border-zinc-200/70":"border border-white/10"):W==="elevated"?P=f?"bg-white shadow-xl shadow-zinc-200/70":"bg-zinc-900 shadow-2xl shadow-black/70":W==="brutalist"?Z=f?"border-2 border-zinc-900 shadow-[4px_4px_0px_0px_#18181b]":"border-2 border-zinc-100 shadow-[4px_4px_0px_0px_#f4f4f5]":W==="neon"?Z=`border ${j.border} shadow-lg`:W==="minimal"&&(Z=f?"border border-transparent":"border border-zinc-800/40"),{stageBg:f?"nv-preview-light bg-zinc-100/90 text-zinc-900":s?"nv-preview-contrast bg-black text-white":"nv-preview-dark bg-zinc-950 text-zinc-100",cardBg:P,cardBorder:Z,textPrimary:f?"text-zinc-900":"text-zinc-100",textSecondary:f?"text-zinc-600":"text-zinc-300",textMuted:f?"text-zinc-400":"text-zinc-500",surfaceSubtle:f?"bg-zinc-100/80 border-zinc-200/80":"bg-zinc-800/60 border-zinc-700/60",inputBg:f?"bg-white border-zinc-300 text-zinc-900 placeholder:text-zinc-400":"bg-zinc-950/90 border-zinc-800 text-zinc-100 placeholder:text-zinc-500",accentBg:j.bg,accentHover:j.hover,accentText:j.text,accentSoft:f?j.softLight:j.softDark,accentRing:j.ring,accentBorder:j.border,radiusClass:R.card,buttonRadius:R.btn,padClass:K.pad,gapClass:K.gap}}function Js(g,T,f){const s=Rh(g,T),j=g.name.replace(/[^a-zA-Z0-9]/g,""),R=f==="tsx",K=R?"({ className = '' }: { className?: string })":"({ className = '' })";return`import React, { useState } from 'react';

/**
 * NvAULT Component: ${g.codeId} — ${g.name}
 * Category: ${g.categoryName} | Variant: ${g.variant.badge}
 * Pre-configured Settings:
 * - Theme: ${T.theme}
 * - Responsive: Mobile-first + Container Query ready (@container)
 * - Accent: ${T.accent} | Radius: ${T.radius} | Density: ${T.density}
 */
export function ${j}${K} {
  const [active, setActive] = useState${R?"<boolean>":""}(false);

  return (
    <div className={\`@container w-full ${s.stageBg} p-4 \${className}\`}>
      <div className="mx-auto w-full max-w-xl ${s.cardBg} ${s.cardBorder} ${s.radiusClass} ${s.padClass} transition-all duration-200">
        <div className="flex flex-col @sm:flex-row @sm:items-center justify-between ${s.gapClass}">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium border ${s.accentSoft} ${s.buttonRadius}">
              <span>${g.codeId}</span>
              <span>•</span>
              <span>${g.variant.badge}</span>
            </div>
            <h3 className="text-base font-semibold tracking-tight ${s.textPrimary}">
              ${g.archetype}
            </h3>
            <p className="text-xs ${s.textSecondary}">
              ${g.description}
            </p>
          </div>

          <div className="flex items-center gap-2 pt-2 @sm:pt-0 shrink-0">
            <button
              type="button"
              onClick={() => setActive(!active)}
              className="px-3.5 py-2 text-xs font-medium text-white ${s.accentBg} ${s.accentHover} ${s.buttonRadius} transition-transform active:scale-95 cursor-pointer"
            >
              {active ? 'Active State' : 'Trigger Action'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
`}const Bh=({component:g,settings:T})=>{const f=Rh(g,T),[s,j]=U.useState(!1),[R,K]=U.useState(42),[W,P]=U.useState(""),[Z,E]=U.useState(0),[h,A]=U.useState(68),J=T.viewport==="mobile",te=g.archetypeIndex%5,ce=()=>{switch(g.category){case"inputs":return te===0?o.jsxs("div",{className:"w-full space-y-3",children:[o.jsx("label",{className:`block text-xs font-medium ${f.textSecondary}`,children:g.archetype}),o.jsxs("div",{className:"relative flex items-center",children:[o.jsx(er,{className:`w-4 h-4 absolute left-3 ${f.textMuted}`}),o.jsx("input",{type:"text",value:W,onChange:H=>P(H.target.value),placeholder:`Type to test ${g.variant.label.toLowerCase()}...`,className:`w-full pl-9 pr-16 py-2 text-xs border ${f.inputBg} ${f.buttonRadius} focus:outline-none focus:ring-2 ${f.accentRing}`}),o.jsx("span",{className:`absolute right-2.5 px-1.5 py-0.5 text-[10px] font-mono border ${f.surfaceSubtle} ${f.textMuted} rounded`,children:"⌘K"})]}),o.jsxs("div",{className:"flex items-center justify-between text-[11px]",children:[o.jsxs("span",{className:f.textMuted,children:["Variant: ",g.variant.badge]}),o.jsxs("span",{className:f.accentText,children:[W.length,"/64 chars"]})]})]}):te===1?o.jsxs("div",{className:"w-full space-y-3",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("span",{className:`text-xs font-medium ${f.textPrimary}`,children:"6-Digit Security Code"}),o.jsx("span",{className:`text-[11px] ${f.accentText}`,children:"00:45s"})]}),o.jsx("div",{className:"grid grid-cols-6 gap-1.5",children:["4","8","2","9","•",""].map((H,C)=>o.jsx("div",{className:`h-9 flex items-center justify-center font-mono text-sm font-semibold border ${C===4?`${f.accentBorder} ring-2 ${f.accentRing}`:f.inputBg} ${f.buttonRadius}`,children:H},C))})]}):te===2?o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:"flex justify-between text-xs",children:[o.jsx("span",{className:f.textSecondary,children:g.archetype}),o.jsxs("span",{className:`font-mono font-semibold ${f.accentText}`,children:[h,"%"]})]}),o.jsx("input",{type:"range",min:0,max:100,value:h,onChange:H=>A(Number(H.target.value)),className:"w-full accent-indigo-500 cursor-pointer"}),o.jsxs("div",{className:"flex justify-between text-[10px] font-mono opacity-60",children:[o.jsx("span",{children:"0%"}),o.jsx("span",{children:"50%"}),o.jsx("span",{children:"100%"})]})]}):te===3?o.jsxs("div",{onClick:()=>j(!s),className:`w-full border-2 border-dashed ${f.surfaceSubtle} ${f.radiusClass} p-4 text-center cursor-pointer transition hover:opacity-90`,children:[o.jsx(Jy,{className:`w-6 h-6 mx-auto mb-1.5 ${f.accentText}`}),o.jsx("p",{className:`text-xs font-medium ${f.textPrimary}`,children:s?"nvault-schema.json staged (14 KB)":"Drop React files or click to browse"}),o.jsx("p",{className:`text-[11px] ${f.textMuted}`,children:"SVG, PNG, JSON up to 25MB"})]}):o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("span",{className:`text-xs font-medium ${f.textPrimary}`,children:g.archetype}),o.jsx("button",{type:"button",onClick:()=>j(!s),className:`w-10 h-5 flex items-center rounded-full p-0.5 transition-colors cursor-pointer ${s?f.accentBg:"bg-zinc-600/50"}`,children:o.jsx("div",{className:`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${s?"translate-x-5":"translate-x-0"}`})})]}),o.jsx("div",{className:"flex flex-wrap gap-1.5",children:["React 19","Tailwind v4","A11y"].map(H=>o.jsx("span",{className:`px-2 py-0.5 text-[11px] font-medium border ${f.accentSoft} ${f.buttonRadius}`,children:H},H))})]});case"buttons":return o.jsxs("div",{className:"w-full flex flex-wrap items-center justify-between gap-2.5",children:[o.jsxs("button",{type:"button",onClick:()=>{j(!s),K(H=>H+1)},className:`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white ${f.accentBg} ${f.accentHover} ${f.buttonRadius} shadow-sm transition-all active:scale-95 cursor-pointer`,children:[o.jsx(b1,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:s?"Executed":g.archetype}),o.jsx("span",{className:"px-1.5 py-0.2 bg-black/25 rounded text-[10px] font-mono",children:R})]}),o.jsx("div",{className:"inline-flex items-center",children:o.jsxs("button",{type:"button",onClick:()=>j(!s),className:`px-3 py-2 text-xs font-medium border ${f.surfaceSubtle} ${f.textPrimary} ${f.buttonRadius} hover:opacity-80 cursor-pointer flex items-center gap-1.5`,children:[s?o.jsx(_i,{className:"w-3.5 h-3.5 text-emerald-400"}):o.jsx(so,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:s?"Copied":"Trigger"})]})})]});case"navigation":{const H=J?["Home","Vault","Config"]:["Overview","Components","Tokens","Deploy"];return o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:`flex items-center justify-between p-1.5 border ${f.surfaceSubtle} ${f.buttonRadius}`,children:[o.jsx("div",{className:"flex items-center gap-1 overflow-x-auto",children:H.map((C,le)=>o.jsx("button",{type:"button",onClick:()=>E(le),className:`px-2.5 py-1 text-xs font-medium transition cursor-pointer ${f.buttonRadius} ${Z===le?`${f.accentBg} text-white shadow-xs`:`${f.textSecondary} hover:opacity-80`}`,children:C},C))}),o.jsx("span",{className:`hidden sm:inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 ${f.accentSoft} border ${f.buttonRadius}`,children:"v4.2"})]}),o.jsxs("div",{className:`flex items-center gap-1.5 text-[11px] ${f.textMuted}`,children:[o.jsx("span",{children:"NvAULT"}),o.jsx(co,{className:"w-3 h-3"}),o.jsx("span",{children:g.categoryName}),o.jsx(co,{className:"w-3 h-3"}),o.jsx("span",{className:f.textPrimary,children:H[Z]})]})]})}case"cards":return o.jsxs("div",{className:"w-full space-y-3",children:[o.jsxs("div",{className:"flex items-start justify-between gap-2",children:[o.jsxs("div",{className:"flex items-center gap-2.5",children:[o.jsx("div",{className:`w-9 h-9 flex items-center justify-center ${f.accentBg} text-white ${f.buttonRadius} font-bold text-xs shrink-0`,children:"NV"}),o.jsxs("div",{children:[o.jsx("h4",{className:`text-xs font-semibold ${f.textPrimary}`,children:g.archetype}),o.jsxs("p",{className:`text-[11px] ${f.textMuted}`,children:[g.variant.label," Edition"]})]})]}),o.jsx("span",{className:`px-2 py-0.5 text-[10px] font-medium border ${f.accentSoft} ${f.buttonRadius}`,children:g.variant.badge})]}),o.jsx("p",{className:`text-xs leading-relaxed ${f.textSecondary}`,children:"Adaptive layout card responds seamlessly to mobile (375px), tablet, and desktop containers."}),o.jsxs("div",{className:"flex items-center justify-between pt-1 border-t border-zinc-500/15 text-[11px]",children:[o.jsx("span",{className:f.textMuted,children:"Updated 2m ago"}),o.jsxs("button",{type:"button",onClick:()=>j(!s),className:`font-medium inline-flex items-center gap-1 ${f.accentText} cursor-pointer`,children:[o.jsx("span",{children:s?"Bookmarked ★":"Inspect"}),o.jsx(Xy,{className:"w-3 h-3"})]})]})]});case"data-display":{const H=[{id:"NV-01",metric:"Bundle Size",val:"1.8 kB",status:"Optimal"},{id:"NV-02",metric:"A11y Score",val:"100%",status:"Verified"}];return o.jsxs("div",{className:"w-full overflow-hidden",children:[o.jsxs("div",{className:"flex items-center justify-between mb-2",children:[o.jsx("span",{className:`text-xs font-semibold ${f.textPrimary}`,children:g.archetype}),o.jsx("span",{className:`text-[10px] font-mono ${f.textMuted}`,children:"2 of 1,500 rows"})]}),o.jsx("div",{className:`border ${f.surfaceSubtle} ${f.buttonRadius} divide-y divide-zinc-500/15 text-xs`,children:H.map(C=>o.jsxs("div",{className:"flex items-center justify-between px-3 py-2",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:`font-mono text-[10px] ${f.textMuted}`,children:C.id}),o.jsx("span",{className:`font-medium ${f.textPrimary}`,children:C.metric})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"font-mono text-[11px]",children:C.val}),o.jsx("span",{className:`px-1.5 py-0.5 text-[10px] border ${f.accentSoft} rounded`,children:C.status})]})]},C.id))})]})}case"charts":{const H=[42,68,55,89,74,96,82];return o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:"flex items-baseline justify-between",children:[o.jsxs("div",{children:[o.jsx("span",{className:`text-[11px] ${f.textMuted}`,children:g.archetype}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:`text-lg font-bold tracking-tight ${f.textPrimary}`,children:"98.4%"}),o.jsxs("span",{className:"text-[11px] font-medium text-emerald-400 flex items-center",children:[o.jsx(y1,{className:"w-3 h-3 mr-0.5"})," +14.2%"]})]})]}),o.jsx("span",{className:`text-[10px] font-mono px-2 py-0.5 border ${f.accentSoft} ${f.buttonRadius}`,children:"LIVE"})]}),o.jsx("div",{className:"h-14 flex items-end gap-1.5 pt-2",children:H.map((C,le)=>o.jsx("div",{onClick:()=>E(le),style:{height:`${C}%`},className:`flex-1 ${f.buttonRadius} transition-all cursor-pointer ${le===Z||le===H.length-2?f.accentBg:"bg-zinc-500/25 hover:bg-zinc-500/40"}`},le))})]})}case"overlays":return o.jsx("div",{className:"w-full space-y-2.5",children:o.jsxs("div",{className:`flex items-start justify-between gap-3 p-3 border ${f.surfaceSubtle} ${f.buttonRadius}`,children:[o.jsxs("div",{className:"flex items-start gap-2.5",children:[o.jsx(Zy,{className:`w-4 h-4 mt-0.5 shrink-0 ${f.accentText}`}),o.jsxs("div",{children:[o.jsx("h5",{className:`text-xs font-semibold ${f.textPrimary}`,children:g.archetype}),o.jsx("p",{className:`text-[11px] ${f.textSecondary}`,children:"Instant theme & viewport synchronization enabled."})]})]}),o.jsx("button",{type:"button",onClick:()=>j(!s),className:`px-2.5 py-1 text-[11px] font-semibold text-white ${f.accentBg} ${f.buttonRadius} shrink-0 cursor-pointer`,children:s?"Dismissed":"Confirm"})]})});case"marketing":return o.jsxs("div",{className:"w-full text-center space-y-2.5 py-1",children:[o.jsxs("span",{className:`inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-semibold border ${f.accentSoft} rounded-full`,children:[o.jsx(zh,{className:"w-3 h-3"})," ",g.variant.badge]}),o.jsx("h4",{className:`text-sm font-bold tracking-tight ${f.textPrimary}`,children:g.archetype}),o.jsx("p",{className:`text-[11px] max-w-xs mx-auto ${f.textSecondary}`,children:"Ship accessible React components 10× faster with zero lock-in."}),o.jsxs("div",{className:`flex ${J?"flex-col":"flex-row"} items-center justify-center gap-2 pt-1`,children:[o.jsx("button",{type:"button",onClick:()=>j(!s),className:`w-full sm:w-auto px-3.5 py-1.5 text-xs font-semibold text-white ${f.accentBg} ${f.buttonRadius} cursor-pointer`,children:"Get Started Free"}),o.jsx("button",{type:"button",className:`w-full sm:w-auto px-3 py-1.5 text-xs font-medium border ${f.surfaceSubtle} ${f.buttonRadius}`,children:"Live Demo"})]})]});case"auth":return o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx(m1,{className:`w-4 h-4 ${f.accentText}`}),o.jsx("span",{className:`text-xs font-semibold ${f.textPrimary}`,children:g.archetype})]}),o.jsx("span",{className:`text-[10px] font-mono ${f.textMuted}`,children:"SSO / Passkey"})]}),o.jsx("input",{type:"email",placeholder:"developer@nvault.dev",className:`w-full px-3 py-1.5 text-xs border ${f.inputBg} ${f.buttonRadius}`}),o.jsxs("button",{type:"button",onClick:()=>j(!s),className:`w-full py-1.5 text-xs font-semibold text-white ${f.accentBg} ${f.buttonRadius} flex items-center justify-center gap-1.5 cursor-pointer`,children:[o.jsx(a1,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:s?"Authenticated ✓":"Continue with Passkey"})]})]});case"ecommerce":return o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsxs("div",{children:[o.jsx("span",{className:`text-[10px] uppercase tracking-wider font-semibold ${f.accentText}`,children:"In Stock"}),o.jsx("h4",{className:`text-xs font-bold ${f.textPrimary}`,children:g.archetype})]}),o.jsx("span",{className:`text-sm font-extrabold font-mono ${f.textPrimary}`,children:"$49.00"})]}),o.jsxs("div",{className:"flex items-center justify-between gap-2 pt-1",children:[o.jsx("div",{className:"flex items-center gap-1.5",children:["bg-indigo-500","bg-emerald-500","bg-rose-500"].map((H,C)=>o.jsx("button",{type:"button",onClick:()=>E(C),className:`w-4 h-4 rounded-full ${H} ${Z===C?"ring-2 ring-offset-1 ring-white":"opacity-60"} cursor-pointer`},H))}),o.jsxs("button",{type:"button",onClick:()=>j(!s),className:`px-3 py-1.5 text-xs font-semibold text-white ${f.accentBg} ${f.buttonRadius} inline-flex items-center gap-1.5 cursor-pointer`,children:[o.jsx(h1,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:s?"Added":"Add to Bag"})]})]})]});case"ai-chat":return o.jsxs("div",{className:"w-full space-y-2.5",children:[o.jsxs("div",{className:`p-2.5 border ${f.surfaceSubtle} ${f.buttonRadius} text-xs space-y-1`,children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsxs("span",{className:`text-[10px] font-semibold ${f.accentText} flex items-center gap-1`,children:[o.jsx(Py,{className:"w-3 h-3"})," NvAULT AI Agent"]}),o.jsx("span",{className:`text-[10px] font-mono ${f.textMuted}`,children:"142 tok/s"})]}),o.jsxs("p",{className:`text-[11px] ${f.textSecondary}`,children:["Generated responsive ",g.archetype.toLowerCase()," with dark/light tokens."]})]}),o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsx("input",{type:"text",placeholder:"Ask AI to refine variant...",className:`flex-1 px-2.5 py-1.5 text-xs border ${f.inputBg} ${f.buttonRadius}`}),o.jsx("button",{type:"button",onClick:()=>j(!s),className:`p-1.5 text-white ${f.accentBg} ${f.buttonRadius} cursor-pointer`,children:o.jsx(f1,{className:"w-3.5 h-3.5"})})]})]});case"feedback-states":default:return o.jsxs("div",{className:"w-full text-center py-2 space-y-2",children:[o.jsx("div",{className:`w-8 h-8 mx-auto flex items-center justify-center border ${f.accentSoft} ${f.buttonRadius}`,children:o.jsx(i1,{className:"w-4 h-4"})}),o.jsxs("div",{children:[o.jsx("h5",{className:`text-xs font-semibold ${f.textPrimary}`,children:g.archetype}),o.jsx("p",{className:`text-[11px] ${f.textMuted}`,children:"Ready for zero-data or skeleton fallback"})]}),o.jsxs("button",{type:"button",onClick:()=>j(!s),className:`px-3 py-1 text-[11px] font-medium border ${f.surfaceSubtle} ${f.buttonRadius} inline-flex items-center gap-1 cursor-pointer`,children:[o.jsx(mh,{className:`w-3 h-3 ${s?"animate-spin":""}`}),o.jsx("span",{children:s?"Reloading...":"Retry Action"})]})]})}};return o.jsx("div",{className:`w-full ${f.stageBg} p-3.5 transition-colors duration-200 flex items-center justify-center min-h-[190px]`,children:o.jsx("div",{className:`w-full transition-all duration-300 ${T.viewport==="mobile"?"max-w-[320px]":T.viewport==="tablet"?"max-w-[520px]":"max-w-full"}`,children:o.jsx("div",{className:`w-full ${f.cardBg} ${f.cardBorder} ${f.radiusClass} ${f.padClass} transition-all`,children:ce()})})})},M1=({component:g,globalSettings:T,onInspect:f})=>{const[s,j]=U.useState(null),[R,K]=U.useState(null),[W,P]=U.useState(!1),[Z,E]=U.useState(!1),h={...T,theme:s??T.theme,viewport:R??T.viewport},A=h.theme==="light",J=h.viewport==="mobile",te=()=>{const ce=Js(g,h,"tsx");navigator.clipboard.writeText(ce),E(!0),setTimeout(()=>E(!1),1500)};return o.jsxs("div",{className:"group flex flex-col rounded-xl border border-zinc-800/70 bg-zinc-900/40 hover:border-zinc-700 transition-colors overflow-hidden",children:[o.jsxs("div",{className:"flex items-center justify-between gap-2 px-3.5 py-2 border-b border-zinc-800/60",children:[o.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[o.jsx("span",{className:"text-[11px] font-mono text-zinc-500 shrink-0",children:g.codeId}),o.jsx("h3",{className:"text-xs font-medium text-zinc-200 truncate",title:g.name,children:g.archetype})]}),o.jsxs("div",{className:"flex items-center gap-1 shrink-0",children:[o.jsx("button",{type:"button",onClick:()=>j(A?"dark":"light"),title:A?"Switch card to Dark":"Switch card to Light",className:"p-1.5 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/80 transition cursor-pointer",children:A?o.jsx(nr,{className:"w-3.5 h-3.5 text-amber-400"}):o.jsx(Ps,{className:"w-3.5 h-3.5"})}),o.jsx("button",{type:"button",onClick:()=>K(J?"desktop":"mobile"),title:J?"Switch to Desktop width":"Switch to Mobile (375px)",className:`p-1.5 rounded-md transition cursor-pointer ${J?"text-indigo-400 bg-indigo-500/10":"text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/80"}`,children:J?o.jsx(tr,{className:"w-3.5 h-3.5"}):o.jsx(Ws,{className:"w-3.5 h-3.5"})}),o.jsx("button",{type:"button",onClick:()=>P(!W),title:W?"Show Preview":"View React Code",className:`p-1.5 rounded-md transition cursor-pointer ${W?"text-indigo-400 bg-indigo-500/10":"text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/80"}`,children:W?o.jsx(e1,{className:"w-3.5 h-3.5"}):o.jsx(Fy,{className:"w-3.5 h-3.5"})}),o.jsxs("button",{type:"button",onClick:te,title:"Copy TSX Code",className:"px-2 py-1 rounded-md text-[11px] font-medium text-zinc-300 hover:text-white hover:bg-zinc-800 flex items-center gap-1 transition cursor-pointer",children:[Z?o.jsx(_i,{className:"w-3 h-3 text-emerald-400"}):o.jsx(so,{className:"w-3 h-3"}),o.jsx("span",{children:Z?"Copied":"Copy"})]}),o.jsx("button",{type:"button",onClick:()=>f(g,h),title:"Customize in Workbench",className:"p-1.5 rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800/80 transition cursor-pointer",children:o.jsx(o1,{className:"w-3 h-3"})})]})]}),o.jsx("div",{className:"relative flex-1 flex flex-col justify-center overflow-hidden",children:W?o.jsx("div",{className:"bg-zinc-950 p-3.5 h-[190px] overflow-auto text-[11px] font-mono text-zinc-300 leading-relaxed",children:o.jsx("pre",{className:"whitespace-pre-wrap",children:Js(g,h,"tsx")})}):o.jsx(Bh,{component:g,settings:h})})]})},D1=["indigo","emerald","rose","amber","violet","cyan"],C1=["none","md","xl","full"],j1=["compact","default","spacious"],w1=({component:g,initialSettings:T,onClose:f})=>{if(!g)return null;const[s,j]=U.useState(T),[R,K]=U.useState("tsx"),[W,P]=U.useState(!1),Z=Js(g,s,R),E=()=>{navigator.clipboard.writeText(Z),P(!0),setTimeout(()=>P(!1),1800)};return o.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto",children:o.jsxs("div",{className:"relative w-full max-w-5xl rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl overflow-hidden my-8",children:[o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-zinc-800 bg-zinc-900/50",children:[o.jsxs("div",{className:"flex items-center gap-3",children:[o.jsx("span",{className:"px-2.5 py-1 text-xs font-mono font-bold rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",children:g.codeId}),o.jsxs("div",{children:[o.jsx("h2",{className:"text-base font-bold text-white",children:g.name}),o.jsxs("p",{className:"text-xs text-zinc-400",children:[g.categoryName," • ",g.variant.badge," Preset"]})]})]}),o.jsx("button",{type:"button",onClick:f,className:"p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 cursor-pointer",children:o.jsx(v1,{className:"w-5 h-5"})})]}),o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 px-6 py-3 border-b border-zinc-800 bg-zinc-900/30 text-xs",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"text-zinc-400 font-medium",children:"Mode:"}),o.jsx("div",{className:"flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5",children:["light","dark","contrast"].map(h=>o.jsxs("button",{type:"button",onClick:()=>j({...s,theme:h}),className:`px-2.5 py-1 rounded-md capitalize font-medium flex items-center gap-1 cursor-pointer ${s.theme===h?"bg-indigo-600 text-white":"text-zinc-400 hover:text-zinc-200"}`,children:[h==="light"&&o.jsx(nr,{className:"w-3 h-3"}),h==="dark"&&o.jsx(Ps,{className:"w-3 h-3"}),h==="contrast"&&o.jsx(Wy,{className:"w-3 h-3"}),h]},h))})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"text-zinc-400 font-medium",children:"Viewport:"}),o.jsx("div",{className:"flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5",children:[{id:"mobile",label:"Mobile (375px)",icon:tr},{id:"tablet",label:"Tablet (768px)",icon:Dh},{id:"desktop",label:"Desktop (100%)",icon:Ws}].map(h=>{const A=h.icon;return o.jsxs("button",{type:"button",onClick:()=>j({...s,viewport:h.id}),className:`px-2.5 py-1 rounded-md font-medium flex items-center gap-1 cursor-pointer ${s.viewport===h.id?"bg-indigo-600 text-white":"text-zinc-400 hover:text-zinc-200"}`,children:[o.jsx(A,{className:"w-3 h-3"}),o.jsx("span",{children:h.label})]},h.id)})})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"text-zinc-400 font-medium",children:"Accent:"}),o.jsx("div",{className:"flex items-center gap-1.5",children:D1.map(h=>o.jsx("button",{type:"button",onClick:()=>j({...s,accent:h}),title:h,className:`w-4 h-4 rounded-full capitalize cursor-pointer transition-transform ${h==="indigo"?"bg-indigo-500":h==="emerald"?"bg-emerald-500":h==="rose"?"bg-rose-500":h==="amber"?"bg-amber-500":h==="violet"?"bg-violet-500":"bg-cyan-500"} ${s.accent===h?"ring-2 ring-white scale-110":"opacity-60 hover:opacity-100"}`},h))})]}),o.jsxs("div",{className:"flex items-center gap-3",children:[o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsx("span",{className:"text-zinc-400",children:"Radius:"}),o.jsx("select",{value:s.radius,onChange:h=>j({...s,radius:h.target.value}),className:"bg-zinc-900 border border-zinc-800 rounded-md px-2 py-1 text-zinc-200",children:C1.map(h=>o.jsx("option",{value:h,children:h.toUpperCase()},h))})]}),o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsx("span",{className:"text-zinc-400",children:"Density:"}),o.jsx("select",{value:s.density,onChange:h=>j({...s,density:h.target.value}),className:"bg-zinc-900 border border-zinc-800 rounded-md px-2 py-1 text-zinc-200",children:j1.map(h=>o.jsx("option",{value:h,children:h},h))})]})]})]}),o.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12",children:[o.jsxs("div",{className:"lg:col-span-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-800",children:[o.jsx("div",{className:"flex-1 flex items-center justify-center p-4 min-h-[280px]",children:o.jsx(Bh,{component:g,settings:s})}),o.jsxs("div",{className:"p-4 border-t border-zinc-800/80 bg-zinc-900/30 space-y-2",children:[o.jsxs("div",{className:"text-xs font-semibold text-zinc-300 flex items-center gap-1.5",children:[o.jsx(Ky,{className:"w-3.5 h-3.5 text-emerald-400"}),"Responsive & Accessibility Guarantees"]}),o.jsx("ul",{className:"grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-zinc-400",children:g.responsiveFeatures.map(h=>o.jsxs("li",{className:"flex items-center gap-1.5",children:[o.jsx("span",{className:"w-1 h-1 rounded-full bg-indigo-400"}),h]},h))})]})]}),o.jsxs("div",{className:"lg:col-span-6 flex flex-col bg-zinc-950",children:[o.jsxs("div",{className:"flex items-center justify-between px-4 py-2.5 border-b border-zinc-800",children:[o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsx("button",{type:"button",onClick:()=>K("tsx"),className:`px-2.5 py-1 rounded text-xs font-mono font-semibold cursor-pointer ${R==="tsx"?"bg-indigo-600 text-white":"text-zinc-400 hover:text-white"}`,children:"React TSX"}),o.jsx("button",{type:"button",onClick:()=>K("jsx"),className:`px-2.5 py-1 rounded text-xs font-mono font-semibold cursor-pointer ${R==="jsx"?"bg-amber-600 text-white":"text-zinc-400 hover:text-white"}`,children:"React JSX"})]}),o.jsxs("button",{type:"button",onClick:E,className:"px-3 py-1 rounded-md text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-white flex items-center gap-1.5 cursor-pointer",children:[W?o.jsx(_i,{className:"w-3.5 h-3.5 text-emerald-400"}):o.jsx(so,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:W?"Copied to Clipboard":"Copy Code"})]})]}),o.jsx("pre",{className:"p-4 text-xs font-mono text-zinc-300 overflow-auto max-h-[340px] leading-relaxed",children:Z})]})]})]})})},E1=({size:g=30,showWordmark:T=!0})=>o.jsxs("div",{className:"inline-flex items-center gap-2.5 select-none group",children:[o.jsxs("svg",{width:g,height:g,viewBox:"0 0 64 64",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:"shrink-0 transition-transform duration-200 group-hover:scale-105",children:[o.jsxs("defs",{children:[o.jsxs("linearGradient",{id:"nv-bg-grad",x1:"0",y1:"0",x2:"64",y2:"64",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{offset:"0%",stopColor:"#18181b"}),o.jsx("stop",{offset:"100%",stopColor:"#09090b"})]}),o.jsxs("linearGradient",{id:"nv-n-grad",x1:"10",y1:"12",x2:"54",y2:"54",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{offset:"0%",stopColor:"#818cf8"}),o.jsx("stop",{offset:"50%",stopColor:"#6366f1"}),o.jsx("stop",{offset:"100%",stopColor:"#22d3ee"})]}),o.jsxs("linearGradient",{id:"nv-v-grad",x1:"30",y1:"16",x2:"52",y2:"48",gradientUnits:"userSpaceOnUse",children:[o.jsx("stop",{offset:"0%",stopColor:"#22d3ee"}),o.jsx("stop",{offset:"100%",stopColor:"#a855f7"})]})]}),o.jsx("rect",{x:"2",y:"2",width:"60",height:"60",rx:"16",fill:"url(#nv-bg-grad)",stroke:"url(#nv-n-grad)",strokeWidth:"2.5"}),o.jsx("rect",{x:"7",y:"7",width:"50",height:"50",rx:"12",stroke:"#ffffff",strokeOpacity:"0.07",strokeWidth:"1"}),o.jsx("path",{d:"M15 46V18L31 44V18",stroke:"url(#nv-n-grad)",strokeWidth:"5.5",strokeLinecap:"round",strokeLinejoin:"round"}),o.jsx("path",{d:"M31 18L40.5 46L50 18",stroke:"url(#nv-v-grad)",strokeWidth:"5.5",strokeLinecap:"round",strokeLinejoin:"round"}),o.jsx("circle",{cx:"31",cy:"18",r:"3",fill:"#22d3ee"})]}),T&&o.jsx("div",{className:"flex items-baseline gap-1.5",children:o.jsxs("span",{className:"font-extrabold text-base tracking-tight text-white",children:["Nv",o.jsx("span",{className:"bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent",children:"AULT"})]})})]}),A1=`import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
`,_1=`import { useState, useEffect } from "react";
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
`,O1=`// Exact pixel sizes for image fields. A field declares e.g. "800 x 800" and the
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
`,R1=`import axiosInstance from "utils/axiosInstance";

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
`,ke="#1b74ff",B1=[{id:101,name:"Tour Galleries (1200×800)",parentId:null,fileCount:4},{id:102,name:"Hero Banners (1920×600)",parentId:null,fileCount:2},{id:103,name:"Luxury Hotels & Villas",parentId:null,fileCount:3},{id:104,name:"Day-by-Day Highlights",parentId:101,fileCount:2}],Ai=[{id:1,name:"sigiriya-fortress-sunrise.jpg",url:"https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=800&q=80",mimeType:"image/jpeg",size:428500,width:1200,height:800,alt:"Sigiriya Rock Fortress aerial view at sunrise",folderId:null,trashed:!1,createdAt:"2026-11-12T09:15:00Z"},{id:2,name:"ella-nine-arch-bridge.jpg",url:"https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=800&q=80",mimeType:"image/jpeg",size:512400,width:1200,height:800,alt:"Blue highland train crossing Nine Arch Bridge in Ella",folderId:null,trashed:!1,createdAt:"2026-11-11T14:20:00Z"},{id:3,name:"mirissa-coast-hero-1920x600.jpg",url:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",mimeType:"image/jpeg",size:684200,width:1920,height:600,alt:"Southern palm coast hero panoramic banner",folderId:null,trashed:!1,createdAt:"2026-11-10T11:05:00Z"},{id:4,name:"yala-leopard-encounter.jpg",url:"https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=800&q=80",mimeType:"image/jpeg",size:389100,width:1200,height:800,alt:"Sri Lankan leopard resting in Yala National Park",folderId:null,trashed:!1,createdAt:"2026-11-09T16:40:00Z"},{id:5,name:"galle-fort-heritage-villa.jpg",url:"https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",mimeType:"image/jpeg",size:462e3,width:1200,height:800,alt:"Courtyard pool at Galle Fort heritage boutique hotel",folderId:101,trashed:!1,createdAt:"2026-11-08T08:00:00Z"},{id:6,name:"aurax-signature-itinerary.pdf",url:"https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80",mimeType:"application/pdf",size:145e4,width:800,height:800,alt:"14-Day Signature Island Tour PDF Document",folderId:null,trashed:!1,createdAt:"2026-11-05T10:30:00Z"}],B0=g=>{if(!g)return"—";const T=["B","KB","MB"];let f=g,s=0;for(;f>=1024&&s<T.length-1;)f/=1024,s+=1;return`${f.toFixed(s===0?0:1)} ${T[s]}`},U0=g=>{if(!g)return"—";try{return new Date(g).toLocaleDateString(void 0,{year:"numeric",month:"short",day:"numeric"})}catch{return"—"}},U1=g=>{if(!g||g==="none")return null;const T=String(g).match(/(\d+)\s*[x×]\s*(\d+)/i);return T?{width:Number(T[1]),height:Number(T[2])}:null},dl=({width:g,height:T})=>`${g} × ${T}`,Hl=(g,T)=>!T||Number(g==null?void 0:g.width)===T.width&&Number(g==null?void 0:g.height)===T.height,k0=g=>new Promise(T=>{const f=URL.createObjectURL(g),s=new Image;s.onload=()=>{T({width:s.naturalWidth,height:s.naturalHeight}),URL.revokeObjectURL(f)},s.onerror=()=>{T(null),URL.revokeObjectURL(f)},s.src=f}),k1=({settings:g})=>{const T=g.theme!=="light",f=g.viewport==="mobile",[s,j]=U.useState("dialog"),[R,K]=U.useState("MediaGalleryDialog.js"),[W,P]=U.useState(!1),[Z,E]=U.useState(B1),[h,A]=U.useState(Ai),[J,te]=U.useState(null),[ce,H]=U.useState(""),[C,le]=U.useState("all"),[tt,bt]=U.useState("media"),[Le,nt]=U.useState("-createdAt"),[X,ue]=U.useState([1,2]),[St,ht]=U.useState("grid"),[rt,pt]=U.useState(!0),[qt,Sn]=U.useState("1200 x 800"),[Ge,_]=U.useState(!1),[Q,$]=U.useState(""),[ye,xe]=U.useState(null),[dt,Lt]=U.useState(""),[cn,m]=U.useState(null),[D,L]=U.useState([]),[Y,se]=U.useState(null),[fe,be]=U.useState({101:!0}),[q,F]=U.useState(null),[wt,ql]=U.useState([Ai[0],Ai[1],Ai[3]]),[kn,Gt]=U.useState(Ai[0].url),Ye=U.useRef(null),je=U.useRef(null),Se=U.useMemo(()=>U1(qt),[qt]),Ve=tt==="trash",Wt=U.useMemo(()=>{const z=[{id:null,name:Ve?"Recycle bin":"All media"}];if(J!==null&&!Ve){const O=Z.find(G=>G.id===J);if(O){if(O.parentId){const G=Z.find(pe=>pe.id===O.parentId);G&&z.push({id:G.id,name:G.name})}z.push({id:O.id,name:O.name})}}return z},[J,Z,Ve]),fl=U.useMemo(()=>Ve?[]:Z.filter(z=>z.parentId===J),[Z,J,Ve]),ml=U.useMemo(()=>h.filter(z=>{if((Ve?!z.trashed:z.trashed)||!Ve&&z.folderId!==J||C==="image"&&!z.mimeType.startsWith("image/")||C==="video"&&!z.mimeType.startsWith("video/")||C==="document"&&!z.mimeType.includes("pdf"))return!1;if(ce.trim()){const O=ce.toLowerCase();return z.name.toLowerCase().includes(O)||z.alt.toLowerCase().includes(O)}return!0}).sort((z,O)=>Le==="name"?z.name.localeCompare(O.name):Le==="-name"?O.name.localeCompare(z.name):Le==="-size"?O.size-z.size:Le==="size"?z.size-O.size:Le==="createdAt"?z.createdAt.localeCompare(O.createdAt):O.createdAt.localeCompare(z.createdAt)),[h,Ve,J,C,ce,Le]),zt=U.useMemo(()=>h.filter(z=>X.includes(z.id)),[h,X]),Ke=zt[zt.length-1]??null,Pt=U.useMemo(()=>Se?zt.filter(z=>!Hl(z,Se)):[],[zt,Se]),hl=z=>z.width&&z.height?`${dl(z)} px`:"size unknown",Aa=z=>{ue(O=>O.includes(z.id)?O.filter(G=>G!==z.id):[...O,z.id])},en=z=>{ue([]),te(z)},_a=async z=>{const O=z.target;let G=Array.from(O.files??[]);if(!G.length)return;if(m(null),Se){const He=await Promise.all(G.map(async ge=>({file:ge,size:await k0(ge)}))),Yt=He.filter(({size:ge})=>!Hl(ge,Se));if(G=He.filter(({size:ge})=>Hl(ge,Se)).map(({file:ge})=>ge),Yt.length){const ge=Yt.map(({file:Ua,size:sn})=>`${Ua.name} (${sn?dl(sn):"unreadable"})`).join(", ");m(`Not uploaded — images here must be exactly ${dl(Se)} px: ${ge}.`)}if(!G.length){O.value="";return}}const pe=await Promise.all(G.map(async(He,Yt)=>{const ge=await k0(He)??Se??{width:1200,height:800};return{id:Date.now()+Yt,name:He.name,url:URL.createObjectURL(He),mimeType:He.type||"image/jpeg",size:He.size,width:ge.width,height:ge.height,alt:He.name.replace(/\.[^.]+$/,""),folderId:J,trashed:!1,createdAt:new Date().toISOString()}}));A(He=>[...pe,...He]),ue(pe.map(He=>He.id)),O.value=""},Ll=()=>{if(!Q.trim())return;const z={id:Date.now(),name:Q.trim(),parentId:J,fileCount:0};E(O=>[...O,z]),$(""),_(!1)},Oi=()=>{!dt.trim()||!ye||(ye.kind==="folder"?E(z=>z.map(O=>O.id===ye.id?{...O,name:dt.trim()}:O)):A(z=>z.map(O=>O.id===ye.id?{...O,name:dt.trim()}:O)),xe(null))},Ri=()=>{A(z=>z.map(O=>X.includes(O.id)?{...O,trashed:!0}:O)),ue([])},Oa=()=>{A(z=>z.map(O=>X.includes(O.id)?{...O,trashed:!1}:O)),ue([])},Ra=(z,O)=>{const G=X.includes(O.id)?X:[O.id];L(G),z.dataTransfer.effectAllowed="move",z.dataTransfer.setData("text/plain",String(G.join(",")))},Ba=()=>{L([]),se(null)},Bi=(z,O)=>{z.preventDefault(),se(null),!(!D.length||O===J)&&(A(G=>G.map(pe=>D.includes(pe.id)?{...pe,folderId:O}:pe)),L([]),ue([]))},ro=U.useMemo(()=>{const z=[],O=(G,pe)=>{const He=Z.filter(ge=>ge.parentId===G),Yt=h.filter(ge=>ge.folderId===G&&(Ve?ge.trashed:!ge.trashed));He.forEach(ge=>{if(z.push({key:`folder-${ge.id}`,kind:"folder",item:ge,depth:pe}),fe[ge.id]){const Ua=Z.filter(Je=>Je.parentId===ge.id),sn=h.filter(Je=>Je.folderId===ge.id&&!Je.trashed);!Ua.length&&!sn.length?z.push({key:`empty-${ge.id}`,kind:"note",text:"Empty",depth:pe+1}):O(ge.id,pe+1)}}),Yt.forEach(ge=>{z.push({key:`file-${ge.id}`,kind:"file",item:ge,depth:pe})})};return O(J,0),z},[Z,h,J,fe,Ve]),ft={"MediaGalleryDialog.js":A1,"MediaPickerField.js":_1,"imageSize.js":O1,"mediaApi.js":R1};return o.jsxs("div",{className:`rounded-2xl border overflow-hidden shadow-2xl transition-colors ${T?"bg-[#111318] border-zinc-800 text-zinc-100":"bg-white border-zinc-200 text-zinc-900"}`,children:[o.jsxs("div",{className:`px-4 sm:px-6 py-3 border-b flex flex-wrap items-center justify-between gap-3 ${T?"bg-zinc-900/80 border-zinc-800":"bg-zinc-50 border-zinc-200"}`,children:[o.jsxs("div",{className:"flex items-center gap-2.5",children:[o.jsx("span",{style:{backgroundColor:"rgba(27,116,255,0.15)",color:ke},className:"px-2.5 py-0.5 rounded-md text-xs font-mono font-bold border border-blue-500/30",children:"NV-AURAX"}),o.jsx("h2",{className:"text-sm font-bold",children:"Aurax Media Gallery & Dimension-Locked Picker"})]}),o.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[o.jsxs("div",{className:"flex items-center gap-1.5 text-xs",children:[o.jsx("span",{className:"text-zinc-400 hidden sm:inline",children:"requiredSize:"}),o.jsxs("select",{value:qt,onChange:z=>Sn(z.target.value),className:`px-2 py-1 rounded-lg text-xs font-mono border ${T?"bg-zinc-950 border-zinc-800 text-zinc-200":"bg-white border-zinc-300 text-zinc-800"}`,children:[o.jsx("option",{value:"1200 x 800",children:"1200 × 800 px (Gallery 3:2)"}),o.jsx("option",{value:"1920 x 600",children:"1920 × 600 px (Hero Banner)"}),o.jsx("option",{value:"800 x 800",children:"800 × 800 px (Square 1:1)"}),o.jsx("option",{value:"none",children:"null (Allow any size)"})]})]}),o.jsxs("div",{className:"inline-flex rounded-lg p-0.5 bg-zinc-950/90 border border-zinc-800 text-xs",children:[o.jsx("button",{type:"button",onClick:()=>j("dialog"),style:s==="dialog"?{backgroundColor:ke}:void 0,className:`px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${s==="dialog"?"text-white":"text-zinc-400 hover:text-white"}`,children:"MediaGalleryDialog"}),o.jsxs("button",{type:"button",onClick:()=>j("picker"),style:s==="picker"?{backgroundColor:ke}:void 0,className:`px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${s==="picker"?"text-white":"text-zinc-400 hover:text-white"}`,children:["MediaPickerField (",wt.length,")"]}),o.jsx("button",{type:"button",onClick:()=>j("code"),className:`px-2.5 py-1 rounded-md font-mono font-medium transition cursor-pointer ${s==="code"?"bg-indigo-600 text-white":"text-zinc-400 hover:text-white"}`,children:"Exact Source (4)"})]})]})]}),s==="dialog"&&o.jsxs("div",{className:"flex flex-col",children:[o.jsxs("div",{className:`px-4 sm:px-6 pt-3 pb-2.5 border-b space-y-2.5 ${T?"border-zinc-800":"border-zinc-200"}`,children:[o.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[o.jsxs("button",{type:"button",disabled:Ve,onClick:()=>{var z;return(z=Ye.current)==null?void 0:z.click()},style:{backgroundColor:ke},className:"px-3.5 py-2 rounded-lg text-xs font-semibold text-white flex items-center gap-1.5 hover:opacity-90 disabled:opacity-40 cursor-pointer",children:[o.jsx(x1,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Upload"})]}),o.jsx("button",{type:"button",disabled:Ve,onClick:()=>_(z=>!z),style:{backgroundColor:ke},title:"New folder",className:"p-2 rounded-lg text-white hover:opacity-90 disabled:opacity-40 cursor-pointer",children:o.jsx(t1,{className:"w-4 h-4"})}),o.jsx("button",{type:"button",onClick:()=>m(null),style:{backgroundColor:ke},title:"Refresh",className:"p-2 rounded-lg text-white hover:opacity-90 cursor-pointer",children:o.jsx(mh,{className:"w-4 h-4"})}),o.jsxs("select",{value:C,onChange:z=>le(z.target.value),style:{backgroundColor:ke},"aria-label":"Filter media by file type",className:"px-3 py-2 rounded-lg text-xs font-semibold text-white cursor-pointer",children:[o.jsx("option",{value:"all",children:"( Everything )"}),o.jsx("option",{value:"image",children:"( Images )"}),o.jsx("option",{value:"video",children:"( Videos )"}),o.jsx("option",{value:"document",children:"( Documents )"})]}),o.jsxs("select",{value:tt,onChange:z=>{bt(z.target.value),ue([])},style:{backgroundColor:ke},"aria-label":"Filter media by scope",className:"px-3 py-2 rounded-lg text-xs font-semibold text-white cursor-pointer",children:[o.jsx("option",{value:"media",children:"( All media )"}),o.jsx("option",{value:"trash",children:"( Recycle bin )"})]}),o.jsxs("div",{className:"flex items-stretch ml-auto w-full sm:w-64",children:[o.jsx("input",{type:"text",placeholder:"Search in current folder",value:ce,onChange:z=>H(z.target.value),className:`flex-1 px-3 py-1.5 text-xs rounded-l-lg border focus:outline-none ${T?"bg-zinc-950 border-zinc-800 text-zinc-100":"bg-white border-zinc-300 text-zinc-900"}`}),o.jsx("button",{type:"button",className:`px-3 border border-l-0 rounded-r-lg flex items-center justify-center ${T?"border-zinc-800 bg-zinc-900":"border-zinc-300 bg-zinc-100"}`,children:o.jsx(er,{className:"w-3.5 h-3.5"})})]})]}),Se&&o.jsxs("div",{style:{backgroundColor:T?"rgba(27,116,255,0.15)":"#eaf2ff"},className:"flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs",children:[o.jsx(zh,{className:"w-3.5 h-3.5 shrink-0",style:{color:ke}}),o.jsxs("span",{className:"font-medium",children:["This field needs images of exactly"," ",o.jsxs("strong",{children:[dl(Se)," px"]}),". Other sizes can't be uploaded or inserted here."]})]}),Ge&&o.jsxs("div",{className:"flex items-center gap-2 pt-1",children:[o.jsx("input",{type:"text",autoFocus:!0,placeholder:"Folder name",value:Q,onChange:z=>$(z.target.value),onKeyDown:z=>z.key==="Enter"&&Ll(),className:`px-3 py-1.5 text-xs rounded-lg border ${T?"bg-zinc-950 border-zinc-800":"bg-white border-zinc-300"}`}),o.jsx("button",{type:"button",onClick:Ll,style:{backgroundColor:ke},className:"px-3 py-1.5 rounded-lg text-xs font-semibold text-white cursor-pointer",children:"Create"}),o.jsx("button",{type:"button",onClick:()=>_(!1),className:"px-2.5 py-1.5 rounded-lg text-xs text-zinc-400 hover:text-white cursor-pointer",children:"Cancel"})]}),o.jsx("input",{ref:Ye,type:"file",hidden:!0,multiple:!0,accept:"image/*",onChange:_a})]}),o.jsxs("div",{className:`px-4 sm:px-6 py-2 border-b flex flex-wrap items-center justify-between gap-2 text-xs ${T?"border-zinc-800":"border-zinc-200"}`,children:[o.jsxs("div",{className:"flex items-center gap-1 flex-wrap",children:[o.jsx($s,{className:"w-4 h-4 mr-1",style:{color:ke}}),Wt.map((z,O)=>{const G=O===Wt.length-1;return o.jsxs("div",{onDragOver:pe=>{!D.length||G||pe.preventDefault()},onDrop:pe=>!G&&Bi(pe,z.id),className:"flex items-center gap-1",children:[O>0&&o.jsx("span",{className:"text-zinc-500",children:"/"}),o.jsx("button",{type:"button",disabled:G,onClick:()=>!G&&en(z.id),style:G?void 0:{color:ke},className:`${G?"font-semibold cursor-default":"hover:underline cursor-pointer"}`,children:z.name})]},String(z.id??"root"))})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsxs("select",{value:Le,onChange:z=>nt(z.target.value),"aria-label":"Sort media items",className:`px-2.5 py-1 rounded-lg border text-xs ${T?"bg-zinc-900 border-zinc-800":"bg-white border-zinc-300"}`,children:[o.jsx("option",{value:"-createdAt",children:"Newest first"}),o.jsx("option",{value:"createdAt",children:"Oldest first"}),o.jsx("option",{value:"name",children:"Name (A-Z)"}),o.jsx("option",{value:"-name",children:"Name (Z-A)"}),o.jsx("option",{value:"-size",children:"Largest first"}),o.jsx("option",{value:"size",children:"Smallest first"})]}),o.jsxs("div",{className:`inline-flex rounded-lg border p-0.5 ${T?"border-zinc-800":"border-zinc-300"}`,children:[o.jsx("button",{type:"button",onClick:()=>ht("grid"),title:"Grid view",style:St==="grid"?{color:ke}:void 0,className:"p-1 rounded cursor-pointer",children:o.jsx(l1,{className:"w-4 h-4"})}),o.jsx("button",{type:"button",onClick:()=>ht("list"),title:"VS Code Explorer Tree view",style:St==="list"?{color:ke}:void 0,className:"p-1 rounded cursor-pointer",children:o.jsx(u1,{className:"w-4 h-4"})})]}),!f&&o.jsx("button",{type:"button",onClick:()=>pt(z=>!z),title:rt?"Hide details panel":"Show details panel",className:`p-1.5 rounded-lg border cursor-pointer ${T?"border-zinc-800":"border-zinc-300"}`,children:rt?o.jsx(c1,{className:"w-4 h-4"}):o.jsx(s1,{className:"w-4 h-4"})})]})]}),o.jsxs("div",{className:`flex ${f?"flex-col":"flex-row"} min-h-[380px]`,children:[o.jsxs("div",{className:"flex-1 p-4 overflow-y-auto",children:[cn&&o.jsx("div",{className:"mb-3 px-3 py-2 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-400 text-xs font-medium",children:cn}),St==="grid"?o.jsxs("div",{className:"grid gap-3",style:{gridTemplateColumns:`repeat(auto-fill, minmax(${f?110:150}px, 1fr))`},children:[fl.map(z=>{const O=Y===z.id;return o.jsxs("div",{onClick:()=>en(z.id),onDragOver:G=>{D.length&&(G.preventDefault(),se(z.id))},onDragLeave:()=>se(G=>G===z.id?null:G),onDrop:G=>Bi(G,z.id),style:{outline:O?`2px dashed ${ke}`:"none"},className:`group relative rounded-[10px] aspect-[3/2] flex flex-col items-center justify-center gap-1.5 cursor-pointer transition ${T?"bg-white/[0.06] hover:bg-white/[0.12]":"bg-[#f5f6f8] hover:bg-[#eceff3]"}`,children:[o.jsx(O0,{className:"w-11 h-11",style:{color:T?"#c9d3e0":"#5b6b80"}}),o.jsx("span",{className:"text-xs font-medium px-2 truncate max-w-full",children:z.name})]},`folder-${z.id}`)}),ml.map(z=>{const O=X.includes(z.id),G=z.mimeType.startsWith("image/"),pe=Hl(z,Se);return o.jsxs("div",{onClick:()=>Aa(z),draggable:!Ve,onDragStart:He=>Ra(He,z),onDragEnd:Ba,style:{opacity:D.includes(z.id)?.4:pe?1:.55,outline:O?`2px solid ${ke}`:"none",outlineOffset:"-2px"},className:`relative rounded-[10px] aspect-[3/2] overflow-hidden flex flex-col cursor-pointer transition ${T?"bg-white/[0.06] hover:bg-white/[0.12]":"bg-[#f5f6f8] hover:bg-[#eceff3]"}`,children:[o.jsx("div",{className:"flex-1 min-h-0 flex items-center justify-center overflow-hidden",children:G?o.jsx("img",{src:z.url,alt:z.alt,className:"w-full h-full object-cover block"}):o.jsx(Zs,{className:"w-10 h-10 text-zinc-400"})}),o.jsx("div",{className:`px-2 py-1 text-[11px] truncate ${T?"bg-black/30":"bg-white"}`,children:z.name}),!pe&&o.jsx("span",{style:{backgroundColor:"rgba(211,47,47,0.92)"},className:"absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded text-[10px] font-semibold text-white",children:hl(z)}),O&&o.jsx("span",{style:{backgroundColor:ke},className:"absolute top-1.5 right-1.5 w-5 h-5 rounded-full flex items-center justify-center text-white shadow",children:o.jsx(_i,{className:"w-3 h-3 stroke-[3]"})})]},`file-${z.id}`)})]}):o.jsxs("div",{ref:je,role:"tree",className:`rounded-lg border overflow-hidden text-xs ${T?"border-zinc-800":"border-zinc-200"}`,children:[o.jsxs("div",{className:`h-7 pl-8 pr-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider border-b ${T?"bg-white/[0.03] border-zinc-800 text-zinc-400":"bg-[#fbfcfd] border-zinc-200 text-zinc-500"}`,children:[o.jsx("span",{children:"Name"}),o.jsxs("div",{className:"flex items-center gap-6",children:[o.jsx("span",{className:"w-20 text-right",children:"Size"}),!f&&o.jsx("span",{className:"w-28 text-right",children:"Added"})]})]}),o.jsx("div",{className:"py-1",children:ro.map(z=>{const O=8+z.depth*16;if(z.kind==="note")return o.jsx("div",{style:{paddingLeft:`${O+22}px`},className:"h-6 flex items-center italic text-zinc-500",children:z.text},z.key);const G=z.kind==="folder",pe=G&&!!fe[z.item.id],He=!G&&X.includes(z.item.id),Yt=G||Hl(z.item,Se);return o.jsxs("div",{onClick:()=>{F(z.key),G?be(ge=>({...ge,[z.item.id]:!ge[z.item.id]})):Aa(z.item)},style:{paddingLeft:`${O}px`,opacity:Yt?1:.55,backgroundColor:He?T?"rgba(27,116,255,0.24)":"#e4edfb":void 0},className:"relative h-7 pr-3 flex items-center gap-1.5 cursor-pointer select-none hover:bg-white/[0.04]",children:[o.jsx("span",{className:"w-4 flex justify-center shrink-0",children:G&&(pe?o.jsx($y,{className:"w-3.5 h-3.5"}):o.jsx(co,{className:"w-3.5 h-3.5"}))}),G?o.jsx(n1,{className:"w-4 h-4 shrink-0 text-[#dcb67a] fill-[#dcb67a]/30"}):z.item.mimeType.startsWith("image/")?o.jsx($s,{className:"w-4 h-4 shrink-0 text-[#a074c4]"}):o.jsx(Zs,{className:"w-4 h-4 shrink-0 text-[#e5534b]"}),o.jsxs("span",{className:"flex-1 truncate",children:[z.item.name,!Yt&&o.jsxs("span",{className:"ml-2 text-[11px] text-rose-400",children:[hl(z.item)," — doesn't fit here"]})]}),o.jsx("span",{className:"w-20 text-right text-[11px] opacity-75 shrink-0",children:G?`${z.item.fileCount} files`:B0(z.item.size)}),!f&&o.jsx("span",{className:"w-28 text-right text-[11px] opacity-75 shrink-0",children:G?"":U0(z.item.createdAt)})]},z.key)})})]})]}),(f?Ke!==null:rt)&&o.jsx("div",{className:`${f?"w-full border-t":"w-[310px] shrink-0 border-l"} p-4 ${T?"bg-white/[0.03] border-zinc-800":"bg-[#fbfcfd] border-zinc-200"}`,children:Ke?o.jsxs("div",{className:"space-y-3",children:[o.jsxs("div",{className:`flex ${f?"flex-row items-center gap-3":"flex-col gap-2"}`,children:[o.jsx("img",{src:Ke.url,alt:Ke.alt,className:f?"w-16 h-16 rounded-lg object-cover shrink-0":"w-full max-h-48 object-contain rounded-xl bg-black/20"}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("div",{className:"text-xs font-semibold break-words",children:Ke.name}),o.jsxs("div",{className:"text-[11px] text-zinc-400",children:[Ke.width," × ",Ke.height," · ",B0(Ke.size)," ·"," ",U0(Ke.createdAt)]}),!Hl(Ke,Se)&&Se&&o.jsxs("div",{className:"text-[11px] text-rose-400 font-medium mt-1",children:["This field needs ",dl(Se)," px, so this image can't be used here."]})]})]}),o.jsxs("div",{className:"space-y-1",children:[o.jsx("label",{className:"block text-[11px] text-zinc-400",children:"Alt text"}),o.jsx("input",{type:"text",value:Ke.alt,onChange:z=>{const O=z.target.value;A(G=>G.map(pe=>pe.id===Ke.id?{...pe,alt:O}:pe))},className:`w-full px-2.5 py-1.5 text-xs rounded-lg border ${T?"bg-zinc-950 border-zinc-800":"bg-white border-zinc-300"}`}),o.jsx("p",{className:"text-[10px] text-zinc-500",children:"Describes the image for screen readers and search."})]}),o.jsxs("div",{className:"flex items-center gap-2 pt-1",children:[o.jsxs("button",{type:"button",onClick:()=>{xe({kind:"file",id:Ke.id}),Lt(Ke.name)},className:`px-2.5 py-1 rounded-lg border text-xs flex items-center gap-1 cursor-pointer ${T?"border-zinc-700 hover:bg-zinc-800":"border-zinc-300"}`,children:[o.jsx(r1,{className:"w-3 h-3"})," Rename"]}),Ve?o.jsxs("button",{type:"button",onClick:Oa,className:"px-2.5 py-1 rounded-lg text-xs text-blue-400 hover:bg-blue-500/10 flex items-center gap-1 cursor-pointer",children:[o.jsx(d1,{className:"w-3 h-3"})," Restore"]}):o.jsxs("button",{type:"button",onClick:Ri,className:"px-2.5 py-1 rounded-lg text-xs text-rose-400 hover:bg-rose-500/10 flex items-center gap-1 cursor-pointer",children:[o.jsx(R0,{className:"w-3 h-3"})," Delete"]})]}),ye&&o.jsxs("div",{className:"p-2.5 rounded-lg border border-blue-500/40 bg-blue-500/10 space-y-2",children:[o.jsxs("div",{className:"text-[11px] font-semibold",children:["Rename ",ye.kind]}),o.jsx("input",{type:"text",value:dt,onChange:z=>Lt(z.target.value),onKeyDown:z=>z.key==="Enter"&&Oi(),className:"w-full px-2 py-1 text-xs rounded bg-zinc-950 border border-zinc-800 text-white"}),o.jsxs("div",{className:"flex justify-end gap-1.5",children:[o.jsx("button",{type:"button",onClick:()=>xe(null),className:"px-2 py-0.5 text-[11px] text-zinc-400 cursor-pointer",children:"Cancel"}),o.jsx("button",{type:"button",onClick:Oi,style:{backgroundColor:ke},className:"px-2.5 py-0.5 rounded text-[11px] font-semibold text-white cursor-pointer",children:"Save"})]})]})]}):o.jsxs("div",{className:"h-full flex flex-col items-center justify-center text-center py-12 text-zinc-500",children:[o.jsx($s,{className:"w-14 h-14 mb-2 opacity-30"}),o.jsx("span",{className:"text-xs",children:"Select a file to see its details"})]})})]}),o.jsxs("div",{className:`px-4 sm:px-6 py-3 border-t flex flex-wrap items-center justify-between gap-2 text-xs ${T?"border-zinc-800":"border-zinc-200"}`,children:[o.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[o.jsxs("span",{className:"flex items-center gap-1 text-zinc-400",children:[o.jsx(O0,{className:"w-3.5 h-3.5"})," ",fl.length," folders"]}),o.jsxs("span",{className:"flex items-center gap-1 text-zinc-400",children:[o.jsx(Zs,{className:"w-3.5 h-3.5"})," ",ml.length," files"]}),X.length>0&&o.jsxs("span",{className:"font-medium",children:["· ",X.length," selected"]}),Pt.length>0&&Se&&o.jsx("span",{className:"text-rose-400 font-medium",children:Pt.length===zt.length&&Pt.length===1?`Needs ${dl(Se)} px — this image is ${hl(Pt[0])}.`:`${Pt.length} of ${zt.length} selected aren't ${dl(Se)} px. Deselect them to insert.`})]}),o.jsx("button",{type:"button",disabled:!X.length||Pt.length>0,onClick:()=>{const z=zt.filter(G=>Hl(G,Se));if(!z.length)return;const O=[...wt];z.forEach(G=>{O.some(pe=>pe.id===G.id)||O.push(G)}),ql(O),j("picker")},style:{backgroundColor:ke},className:"px-5 py-2 rounded-lg text-xs font-semibold text-white disabled:opacity-40 cursor-pointer",children:"Insert"})]})]}),s==="picker"&&o.jsxs("div",{className:"p-5 space-y-4",children:[o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[o.jsxs("div",{children:[o.jsx("h3",{className:"text-sm font-bold",children:"Tour Gallery Images (`MediaPickerField.js`)"}),o.jsxs("p",{className:"text-xs text-zinc-400",children:["Recommended: ",Se?dl(Se):"Any"," px · Requires 3–10 photos · Click a tile's star to set the public Spotlight cover image"]})]}),o.jsx("button",{type:"button",onClick:()=>j("dialog"),style:{backgroundColor:ke},className:"px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white cursor-pointer",children:"+ Open MediaGalleryDialog"})]}),o.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3",children:wt.map(z=>{const O=kn===z.url;return o.jsxs("div",{className:`rounded-xl border overflow-hidden relative group ${O?"border-blue-500 ring-2 ring-blue-500/30":T?"border-zinc-800":"border-zinc-200"}`,children:[o.jsxs("div",{className:"aspect-[3/2] bg-zinc-950 relative",children:[o.jsx("img",{src:z.url,alt:z.alt,className:"w-full h-full object-cover"}),o.jsxs("button",{type:"button",onClick:()=>Gt(z.url),style:O?{backgroundColor:ke}:void 0,className:`absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-semibold flex items-center gap-1 cursor-pointer ${O?"text-white shadow":"bg-black/65 text-zinc-200 hover:bg-black/85"}`,children:[o.jsx(g1,{className:`w-3 h-3 ${O?"fill-white":""}`}),o.jsx("span",{children:O?"Spotlight":"Set Spotlight"})]}),o.jsx("button",{type:"button",onClick:()=>ql(G=>G.filter(pe=>pe.id!==z.id)),className:"absolute top-2 right-2 p-1 rounded bg-black/65 text-zinc-300 hover:text-rose-400 cursor-pointer",children:o.jsx(R0,{className:"w-3.5 h-3.5"})})]}),o.jsxs("div",{className:"p-2 flex items-center justify-between text-xs",children:[o.jsx("span",{className:"truncate font-medium",children:z.name}),o.jsxs("span",{className:"font-mono text-[10px] text-zinc-400",children:[z.width,"×",z.height]})]})]},z.id)})})]}),s==="code"&&o.jsxs("div",{className:"p-4 bg-zinc-950 text-zinc-100 space-y-3",children:[o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-zinc-800",children:[o.jsx("div",{className:"flex flex-wrap items-center gap-1.5",children:["MediaGalleryDialog.js","MediaPickerField.js","imageSize.js","mediaApi.js"].map(z=>o.jsx("button",{type:"button",onClick:()=>K(z),style:R===z?{backgroundColor:ke}:void 0,className:`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer ${R===z?"text-white font-semibold":"bg-zinc-900 text-zinc-400 hover:text-white"}`,children:z},z))}),o.jsxs("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(ft[R]),P(!0),setTimeout(()=>P(!1),1600)},className:"px-3 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-medium flex items-center gap-1.5 cursor-pointer",children:[W?o.jsx(_i,{className:"w-3.5 h-3.5 text-emerald-400"}):o.jsx(so,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:W?"Copied Full File!":`Copy ${R}`})]})]}),o.jsx("pre",{className:"p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 text-[11px] font-mono text-zinc-300 overflow-auto max-h-[460px] leading-relaxed",children:ft[R]})]})]})};function H1(g){return g.replace(/[\u0000-\u001F\u007F<>`"']/g,"").slice(0,120).trim()}const q1=[{id:"indigo",dot:"bg-indigo-500"},{id:"emerald",dot:"bg-emerald-500"},{id:"rose",dot:"bg-rose-500"},{id:"amber",dot:"bg-amber-500"},{id:"violet",dot:"bg-violet-500"},{id:"cyan",dot:"bg-cyan-500"}],Is=18;function L1(){const[g,T]=U.useState("all"),[f,s]=U.useState("all"),[j,R]=U.useState(""),[K,W]=U.useState(1),[P,Z]=U.useState(!0),[E,h]=U.useState({theme:"dark",viewport:"desktop",accent:"indigo",radius:"xl",density:"default"}),[A,J]=U.useState(null);U.useEffect(()=>{const C=le=>{var tt;(le.metaKey||le.ctrlKey)&&le.key.toLowerCase()==="k"&&(le.preventDefault(),(tt=document.getElementById("nvault-search-input"))==null||tt.focus())};return window.addEventListener("keydown",C),()=>window.removeEventListener("keydown",C)},[]);const te=U.useMemo(()=>{const C=H1(j).toLowerCase();return S1.filter(le=>g!=="all"&&le.category!==g||f!=="all"&&le.variant.id!==f?!1:C?le.name.toLowerCase().includes(C)||le.codeId.toLowerCase().includes(C)||le.categoryName.toLowerCase().includes(C)||le.variant.badge.toLowerCase().includes(C):!0)},[g,f,j]),ce=Math.max(1,Math.ceil(te.length/Is)),H=U.useMemo(()=>{const C=(K-1)*Is;return te.slice(C,C+Is)},[te,K]);return U.useEffect(()=>{W(1)},[g,f,j]),o.jsxs("div",{className:"min-h-screen bg-zinc-950 text-zinc-100 flex flex-col",children:[o.jsxs("header",{className:"sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md",children:[o.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3",children:[o.jsxs("div",{className:"flex items-center gap-2.5 shrink-0",children:[o.jsx(E1,{size:30,showWordmark:!0}),o.jsx("span",{className:"hidden sm:inline-block text-[11px] font-mono text-zinc-500",children:"1,500 components"})]}),o.jsxs("div",{className:"flex-1 max-w-sm relative",children:[o.jsx(er,{className:"w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2"}),o.jsx("input",{id:"nvault-search-input",type:"text",value:j,onChange:C=>R(C.target.value),placeholder:"Search components (⌘K)...",className:"w-full pl-8 pr-8 py-1.5 text-xs rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"}),j&&o.jsx("button",{type:"button",onClick:()=>R(""),className:"absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] text-zinc-400 hover:text-white cursor-pointer",children:"×"})]}),o.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[o.jsxs("div",{className:"inline-flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5 text-xs",children:[o.jsxs("button",{type:"button",onClick:()=>h({...E,theme:"light"}),title:"Light Mode",className:`px-2 py-1 rounded-md flex items-center gap-1 transition cursor-pointer ${E.theme==="light"?"bg-zinc-100 text-zinc-900 font-medium":"text-zinc-400 hover:text-zinc-200"}`,children:[o.jsx(nr,{className:"w-3.5 h-3.5"}),o.jsx("span",{className:"hidden md:inline",children:"Light"})]}),o.jsxs("button",{type:"button",onClick:()=>h({...E,theme:"dark"}),title:"Dark Mode",className:`px-2 py-1 rounded-md flex items-center gap-1 transition cursor-pointer ${E.theme==="dark"?"bg-zinc-800 text-white font-medium":"text-zinc-400 hover:text-zinc-200"}`,children:[o.jsx(Ps,{className:"w-3.5 h-3.5"}),o.jsx("span",{className:"hidden md:inline",children:"Dark"})]})]}),o.jsx("div",{className:"inline-flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5 text-xs",children:[{id:"mobile",label:"Mobile",icon:tr},{id:"tablet",label:"Tablet",icon:Dh},{id:"desktop",label:"Desktop",icon:Ws}].map(C=>{const le=C.icon;return o.jsxs("button",{type:"button",onClick:()=>h({...E,viewport:C.id}),title:`${C.label} Viewport`,className:`px-2 py-1 rounded-md flex items-center gap-1 transition cursor-pointer ${E.viewport===C.id?"bg-indigo-600 text-white font-medium":"text-zinc-400 hover:text-zinc-200"}`,children:[o.jsx(le,{className:"w-3.5 h-3.5"}),o.jsx("span",{className:"hidden lg:inline",children:C.label})]},C.id)})}),o.jsx("div",{className:"hidden sm:flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1.5",children:q1.map(C=>o.jsx("button",{type:"button",onClick:()=>h({...E,accent:C.id}),title:`Accent: ${C.id}`,className:`w-3.5 h-3.5 rounded-full ${C.dot} transition-transform cursor-pointer ${E.accent===C.id?"ring-2 ring-white scale-110":"opacity-45 hover:opacity-90"}`},C.id))})]})]}),o.jsx("div",{className:"border-t border-zinc-900 bg-zinc-950",children:o.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-4 overflow-x-auto",children:[o.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[o.jsx("button",{type:"button",onClick:()=>Z(C=>!C),className:`px-3 py-1 rounded-full text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer ${P?"bg-[#1b74ff] text-white shadow-sm":"bg-blue-500/10 text-blue-400 border border-blue-500/30 hover:bg-blue-500/20"}`,children:o.jsx("span",{children:"★ Aurax Media Library"})}),o.jsx("button",{type:"button",onClick:()=>T("all"),className:`px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${g==="all"?"bg-zinc-100 text-zinc-950":"text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"}`,children:"All (1,500)"}),_h.map(C=>o.jsx("button",{type:"button",onClick:()=>T(C.id),className:`px-3 py-1 rounded-full text-xs font-medium transition whitespace-nowrap cursor-pointer ${g===C.id?"bg-zinc-100 text-zinc-950":"text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"}`,children:C.name},C.id))]}),o.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[o.jsx(p1,{className:"w-3.5 h-3.5 text-zinc-500"}),o.jsxs("select",{value:f,onChange:C=>s(C.target.value),"aria-label":"Filter by style preset",className:"bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1 text-xs text-zinc-300 focus:outline-none focus:border-indigo-500",children:[o.jsx("option",{value:"all",children:"All 10 Styles"}),Oh.map(C=>o.jsxs("option",{value:C.id,children:[C.label," (",C.badge,")"]},C.id))]})]})]})})]}),o.jsxs("main",{className:"max-w-7xl w-full mx-auto flex-1 px-4 sm:px-6 py-6 space-y-6",children:[P&&o.jsx(k1,{settings:E}),o.jsxs("div",{className:"flex items-center justify-between text-xs text-zinc-400",children:[o.jsxs("span",{children:["Showing ",o.jsx("strong",{className:"text-zinc-200",children:te.length.toLocaleString()})," components"]}),o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsx("button",{type:"button",disabled:K<=1,onClick:()=>W(C=>Math.max(1,C-1)),className:"p-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 disabled:opacity-30 hover:bg-zinc-800 cursor-pointer",children:o.jsx(Iy,{className:"w-3.5 h-3.5"})}),o.jsxs("span",{className:"font-mono px-2 text-zinc-300",children:[K," / ",ce]}),o.jsx("button",{type:"button",disabled:K>=ce,onClick:()=>W(C=>Math.min(ce,C+1)),className:"p-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 disabled:opacity-30 hover:bg-zinc-800 cursor-pointer",children:o.jsx(co,{className:"w-3.5 h-3.5"})})]})]}),H.length===0?o.jsxs("div",{className:"rounded-xl border border-zinc-800/80 bg-zinc-900/20 p-12 text-center space-y-3",children:[o.jsxs("p",{className:"text-sm text-zinc-300",children:['No components found for "',j,'"']}),o.jsx("button",{type:"button",onClick:()=>{R(""),T("all"),s("all")},className:"px-3.5 py-1.5 rounded-lg text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-white cursor-pointer",children:"Clear filters"})]}):o.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",children:H.map(C=>o.jsx(M1,{component:C,globalSettings:E,onInspect:(le,tt)=>J({component:le,settings:tt})},C.id))}),ce>1&&o.jsxs("div",{className:"flex items-center justify-center gap-2 pt-2",children:[o.jsx("button",{type:"button",disabled:K<=1,onClick:()=>W(C=>Math.max(1,C-1)),className:"px-3 py-1.5 rounded-lg text-xs border border-zinc-800 bg-zinc-900 text-zinc-300 disabled:opacity-30 hover:bg-zinc-800 cursor-pointer",children:"Previous"}),o.jsxs("span",{className:"text-xs font-mono text-zinc-400 px-2",children:["Page ",K," of ",ce]}),o.jsx("button",{type:"button",disabled:K>=ce,onClick:()=>W(C=>Math.min(ce,C+1)),className:"px-3 py-1.5 rounded-lg text-xs border border-zinc-800 bg-zinc-900 text-zinc-300 disabled:opacity-30 hover:bg-zinc-800 cursor-pointer",children:"Next"})]})]}),o.jsx(w1,{component:(A==null?void 0:A.component)??null,initialSettings:(A==null?void 0:A.settings)??E,onClose:()=>J(null)})]})}Ry.createRoot(document.getElementById("root")).render(o.jsx(U.StrictMode,{children:o.jsx(L1,{})}));
