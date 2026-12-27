window.__ModuleLoader__.load({id:"dsh-pathwaylens",factory:require=>{var module={exports:{}};var exports=module.exports;const __PL_LOAD__=key=>({"reactome-human":()=>require.async("./client.reactome-human.js").then(mod=>mod.data),"wikipathways-human":()=>require.async("./client.wikipathways-human.js").then(mod=>mod.data),"go-bp-human":()=>require.async("./client.go-bp-human.js").then(mod=>mod.data),"go-mf-human":()=>require.async("./client.go-mf-human.js").then(mod=>mod.data),"go-cc-human":()=>require.async("./client.go-cc-human.js").then(mod=>mod.data),"reactome-mouse":()=>require.async("./client.reactome-mouse.js").then(mod=>mod.data),"wikipathways-mouse":()=>require.async("./client.wikipathways-mouse.js").then(mod=>mod.data),"go-bp-mouse":()=>require.async("./client.go-bp-mouse.js").then(mod=>mod.data),"go-mf-mouse":()=>require.async("./client.go-mf-mouse.js").then(mod=>mod.data),"go-cc-mouse":()=>require.async("./client.go-cc-mouse.js").then(mod=>mod.data),"identities":()=>require.async("./client.identities.js").then(mod=>mod.data)})[key]();var is=Object.create;var vt=Object.defineProperty;var ns=Object.getOwnPropertyDescriptor;var os=Object.getOwnPropertyNames;var as=Object.getPrototypeOf,ls=Object.prototype.hasOwnProperty;var yt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(s){throw t=0,s}},rs=(e,t)=>{for(var s in t)vt(e,s,{get:t[s],enumerable:!0})},ie=(e,t,s,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of os(t))!ls.call(e,n)&&n!==s&&vt(e,n,{get:()=>t[n],enumerable:!(i=ns(t,n))||i.enumerable});return e};var ot=(e,t,s)=>(s=e!=null?is(as(e)):{},ie(t||!e||!e.__esModule?vt(s,"default",{value:e,enumerable:!0}):s,e)),ps=e=>ie(vt({},"__esModule",{value:!0}),e);var oe=yt(E=>{"use strict";/**
 * Character classes and associated utilities for the 5th edition of XML 1.0.
 *
 * @author Louis-Dominique Dubeau
 * @license MIT
 * @copyright Louis-Dominique Dubeau
 */Object.defineProperty(E,"__esModule",{value:!0});E.CHAR=`	
\r -퟿-�𐀀-􏿿`;E.S=` 	\r
`;E.NAME_START_CHAR=":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";E.NAME_CHAR="-"+E.NAME_START_CHAR+".0-9·̀-ͯ‿-⁀";E.CHAR_RE=new RegExp("^["+E.CHAR+"]$","u");E.S_RE=new RegExp("^["+E.S+"]+$","u");E.NAME_START_CHAR_RE=new RegExp("^["+E.NAME_START_CHAR+"]$","u");E.NAME_CHAR_RE=new RegExp("^["+E.NAME_CHAR+"]$","u");E.NAME_RE=new RegExp("^["+E.NAME_START_CHAR+"]["+E.NAME_CHAR+"]*$","u");E.NMTOKEN_RE=new RegExp("^["+E.NAME_CHAR+"]+$","u");var Pt=9,Lt=10,Bt=13,Ot=32;E.S_LIST=[Ot,Lt,Bt,Pt];function ds(e){return e>=Ot&&e<=55295||e===Lt||e===Bt||e===Pt||e>=57344&&e<=65533||e>=65536&&e<=1114111}E.isChar=ds;function cs(e){return e===Ot||e===Lt||e===Bt||e===Pt}E.isS=cs;function ne(e){return e>=65&&e<=90||e>=97&&e<=122||e===58||e===95||e===8204||e===8205||e>=192&&e<=214||e>=216&&e<=246||e>=248&&e<=767||e>=880&&e<=893||e>=895&&e<=8191||e>=8304&&e<=8591||e>=11264&&e<=12271||e>=12289&&e<=55295||e>=63744&&e<=64975||e>=65008&&e<=65533||e>=65536&&e<=983039}E.isNameStartChar=ne;function us(e){return ne(e)||e>=48&&e<=57||e===45||e===46||e===183||e>=768&&e<=879||e>=8255&&e<=8256}E.isNameChar=us});var de=yt(N=>{"use strict";/**
 * Character classes and associated utilities for the 2nd edition of XML 1.1.
 *
 * @author Louis-Dominique Dubeau
 * @license MIT
 * @copyright Louis-Dominique Dubeau
 */Object.defineProperty(N,"__esModule",{value:!0});N.CHAR="-퟿-�𐀀-􏿿";N.RESTRICTED_CHAR="-\b\v\f---";N.S=` 	\r
`;N.NAME_START_CHAR=":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";N.NAME_CHAR="-"+N.NAME_START_CHAR+".0-9·̀-ͯ‿-⁀";N.CHAR_RE=new RegExp("^["+N.CHAR+"]$","u");N.RESTRICTED_CHAR_RE=new RegExp("^["+N.RESTRICTED_CHAR+"]$","u");N.S_RE=new RegExp("^["+N.S+"]+$","u");N.NAME_START_CHAR_RE=new RegExp("^["+N.NAME_START_CHAR+"]$","u");N.NAME_CHAR_RE=new RegExp("^["+N.NAME_CHAR+"]$","u");N.NAME_RE=new RegExp("^["+N.NAME_START_CHAR+"]["+N.NAME_CHAR+"]*$","u");N.NMTOKEN_RE=new RegExp("^["+N.NAME_CHAR+"]+$","u");var ae=9,le=10,re=13,pe=32;N.S_LIST=[pe,le,re,ae];function fs(e){return e>=1&&e<=55295||e>=57344&&e<=65533||e>=65536&&e<=1114111}N.isChar=fs;function ms(e){return e>=1&&e<=8||e===11||e===12||e>=14&&e<=31||e>=127&&e<=132||e>=134&&e<=159}N.isRestrictedChar=ms;function gs(e){return e===9||e===10||e===13||e>31&&e<127||e===133||e>159&&e<=55295||e>=57344&&e<=65533||e>=65536&&e<=1114111}N.isCharAndNotRestricted=gs;function xs(e){return e===pe||e===le||e===re||e===ae}N.isS=xs;function he(e){return e>=65&&e<=90||e>=97&&e<=122||e===58||e===95||e===8204||e===8205||e>=192&&e<=214||e>=216&&e<=246||e>=248&&e<=767||e>=880&&e<=893||e>=895&&e<=8191||e>=8304&&e<=8591||e>=11264&&e<=12271||e>=12289&&e<=55295||e>=63744&&e<=64975||e>=65008&&e<=65533||e>=65536&&e<=983039}N.isNameStartChar=he;function bs(e){return he(e)||e>=48&&e<=57||e===45||e===46||e===183||e>=768&&e<=879||e>=8255&&e<=8256}N.isNameChar=bs});var ue=yt(z=>{"use strict";/**
 * Character class utilities for XML NS 1.0 edition 3.
 *
 * @author Louis-Dominique Dubeau
 * @license MIT
 * @copyright Louis-Dominique Dubeau
 */Object.defineProperty(z,"__esModule",{value:!0});z.NC_NAME_START_CHAR="A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";z.NC_NAME_CHAR="-"+z.NC_NAME_START_CHAR+".0-9·̀-ͯ‿-⁀";z.NC_NAME_START_CHAR_RE=new RegExp("^["+z.NC_NAME_START_CHAR+"]$","u");z.NC_NAME_CHAR_RE=new RegExp("^["+z.NC_NAME_CHAR+"]$","u");z.NC_NAME_RE=new RegExp("^["+z.NC_NAME_START_CHAR+"]["+z.NC_NAME_CHAR+"]*$","u");function ce(e){return e>=65&&e<=90||e===95||e>=97&&e<=122||e>=192&&e<=214||e>=216&&e<=246||e>=248&&e<=767||e>=880&&e<=893||e>=895&&e<=8191||e>=8204&&e<=8205||e>=8304&&e<=8591||e>=11264&&e<=12271||e>=12289&&e<=55295||e>=63744&&e<=64975||e>=65008&&e<=65533||e>=65536&&e<=983039}z.isNCNameStartChar=ce;function ws(e){return ce(e)||e===45||e===46||e>=48&&e<=57||e===183||e>=768&&e<=879||e>=8255&&e<=8256}z.isNCNameChar=ws});var Pe=yt(ht=>{"use strict";Object.defineProperty(ht,"__esModule",{value:!0});ht.SaxesParser=ht.EVENTS=void 0;var dt=oe(),Cs=de(),Yt=ue(),H=dt.isS,vs=dt.isChar,mt=dt.isNameStartChar,fe=dt.isNameChar,Te=dt.S_LIST,ys=dt.NAME_RE,As=Cs.isChar,Ns=Yt.isNCNameStartChar,Ss=Yt.isNCNameChar,Es=Yt.NC_NAME_RE,Tt="http://www.w3.org/XML/1998/namespace",pt="http://www.w3.org/2000/xmlns/",ks={__proto__:null,xml:Tt,xmlns:pt},Ts={__proto__:null,amp:"&",gt:">",lt:"<",quot:'"',apos:"'"},T=-1,K=-2,me=0,Fs=1,It=2,Ms=3,at=4,Ds=5,_s=6,Ps=7,zt=8,Ls=9,Bs=10,Os=11,Is=12,I=13,At=14,Ht=15,zs=16,Gt=17,Hs=18,Gs=19,jt=20,js=21,qs=22,Xs=23,ge=24,qt=25,Nt=26,xe=27,Us=28,$s=29,be=30,Ws=31,Vs=32,R=33,Ks=34,Xt=35,gt=36,Ut=37,Qs=38,we=39,Ce=40,Ys=41,ve=42,Zs=43,Js=44,$t=9,$=10,Wt=13,ye=32,Ae=33,Fe=34,xt=38,Me=39,St=45,Et=47,Rs=59,Y=60,lt=61,L=62,B=63,De=91,rt=93,Ne=133,Se=8232,kt=e=>e===Fe||e===Me,_e=[Fe,Me],ti=[..._e,De,L],ei=[..._e,Y,rt],si=[lt,B,...Te],ii=[...Te,L,xt,Y];function Kt(e,t,s){switch(t){case"xml":s!==Tt&&e.fail(`xml prefix must be bound to ${Tt}.`);break;case"xmlns":s!==pt&&e.fail(`xmlns prefix must be bound to ${pt}.`);break;default:}switch(s){case pt:e.fail(t===""?`the default namespace may not be set to ${s}.`:`may not assign a prefix (even "xmlns") to the URI ${pt}.`);break;case Tt:switch(t){case"xml":break;case"":e.fail(`the default namespace may not be set to ${s}.`);break;default:e.fail("may not assign the xml namespace to another prefix.")}break;default:}}function ni(e,t){for(let s of Object.keys(t))Kt(e,s,t[s])}var oi=e=>Es.test(e),ai=e=>ys.test(e),tt=0,Ee=1,Vt=2;ht.EVENTS=["xmldecl","text","processinginstruction","doctype","comment","opentagstart","attribute","opentag","closetag","cdata","error","end","ready"];var ke={xmldecl:"xmldeclHandler",text:"textHandler",processinginstruction:"piHandler",doctype:"doctypeHandler",comment:"commentHandler",opentagstart:"openTagStartHandler",attribute:"attributeHandler",opentag:"openTagHandler",closetag:"closeTagHandler",cdata:"cdataHandler",error:"errorHandler",end:"endHandler",ready:"readyHandler"},Qt=class{constructor(t){this.opt=t??{},this.fragmentOpt=!!this.opt.fragment;let s=this.xmlnsOpt=!!this.opt.xmlns;if(this.trackPosition=this.opt.position!==!1,this.fileName=this.opt.fileName,s){this.nameStartCheck=Ns,this.nameCheck=Ss,this.isName=oi,this.processAttribs=this.processAttribsNS,this.pushAttrib=this.pushAttribNS,this.ns=Object.assign({__proto__:null},ks);let i=this.opt.additionalNamespaces;i!=null&&(ni(this,i),Object.assign(this.ns,i))}else this.nameStartCheck=mt,this.nameCheck=fe,this.isName=ai,this.processAttribs=this.processAttribsPlain,this.pushAttrib=this.pushAttribPlain;this.stateTable=[this.sBegin,this.sBeginWhitespace,this.sDoctype,this.sDoctypeQuote,this.sDTD,this.sDTDQuoted,this.sDTDOpenWaka,this.sDTDOpenWakaBang,this.sDTDComment,this.sDTDCommentEnding,this.sDTDCommentEnded,this.sDTDPI,this.sDTDPIEnding,this.sText,this.sEntity,this.sOpenWaka,this.sOpenWakaBang,this.sComment,this.sCommentEnding,this.sCommentEnded,this.sCData,this.sCDataEnding,this.sCDataEnding2,this.sPIFirstChar,this.sPIRest,this.sPIBody,this.sPIEnding,this.sXMLDeclNameStart,this.sXMLDeclName,this.sXMLDeclEq,this.sXMLDeclValueStart,this.sXMLDeclValue,this.sXMLDeclSeparator,this.sXMLDeclEnding,this.sOpenTag,this.sOpenTagSlash,this.sAttrib,this.sAttribName,this.sAttribNameSawWhite,this.sAttribValue,this.sAttribValueQuoted,this.sAttribValueClosed,this.sAttribValueUnquoted,this.sCloseTag,this.sCloseTagSawWhite],this._init()}get closed(){return this._closed}_init(){var t;this.openWakaBang="",this.text="",this.name="",this.piTarget="",this.entity="",this.q=null,this.tags=[],this.tag=null,this.topNS=null,this.chunk="",this.chunkPosition=0,this.i=0,this.prevI=0,this.carriedFromPrevious=void 0,this.forbiddenState=tt,this.attribList=[];let{fragmentOpt:s}=this;this.state=s?I:me,this.reportedTextBeforeRoot=this.reportedTextAfterRoot=this.closedRoot=this.sawRoot=s,this.xmlDeclPossible=!s,this.xmlDeclExpects=["version"],this.entityReturnState=void 0;let{defaultXMLVersion:i}=this.opt;if(i===void 0){if(this.opt.forceXMLVersion===!0)throw new Error("forceXMLVersion set but defaultXMLVersion is not set");i="1.0"}this.setXMLVersion(i),this.positionAtNewLine=0,this.doctype=!1,this._closed=!1,this.xmlDecl={version:void 0,encoding:void 0,standalone:void 0},this.line=1,this.column=0,this.ENTITIES=Object.create(Ts),(t=this.readyHandler)===null||t===void 0||t.call(this)}get position(){return this.chunkPosition+this.i}get columnIndex(){return this.position-this.positionAtNewLine}on(t,s){this[ke[t]]=s}off(t){this[ke[t]]=void 0}makeError(t){var s;let i=(s=this.fileName)!==null&&s!==void 0?s:"";return this.trackPosition&&(i.length>0&&(i+=":"),i+=`${this.line}:${this.column}`),i.length>0&&(i+=": "),new Error(i+t)}fail(t){let s=this.makeError(t),i=this.errorHandler;if(i===void 0)throw s;return i(s),this}write(t){if(this.closed)return this.fail("cannot write after close; assign an onready handler.");let s=!1;t===null?(s=!0,t=""):typeof t=="object"&&(t=t.toString()),this.carriedFromPrevious!==void 0&&(t=`${this.carriedFromPrevious}${t}`,this.carriedFromPrevious=void 0);let i=t.length,n=t.charCodeAt(i-1);!s&&(n===Wt||n>=55296&&n<=56319)&&(this.carriedFromPrevious=t[i-1],i--,t=t.slice(0,i));let{stateTable:a}=this;for(this.chunk=t,this.i=0;this.i<i;)a[this.state].call(this);return this.chunkPosition+=i,s?this.end():this}close(){return this.write(null)}getCode10(){let{chunk:t,i:s}=this;if(this.prevI=s,this.i=s+1,s>=t.length)return T;let i=t.charCodeAt(s);if(this.column++,i<55296){if(i>=ye||i===$t)return i;switch(i){case $:return this.line++,this.column=0,this.positionAtNewLine=this.position,$;case Wt:return t.charCodeAt(s+1)===$&&(this.i=s+2),this.line++,this.column=0,this.positionAtNewLine=this.position,K;default:return this.fail("disallowed character."),i}}if(i>56319)return i>=57344&&i<=65533||this.fail("disallowed character."),i;let n=65536+(i-55296)*1024+(t.charCodeAt(s+1)-56320);return this.i=s+2,n>1114111&&this.fail("disallowed character."),n}getCode11(){let{chunk:t,i:s}=this;if(this.prevI=s,this.i=s+1,s>=t.length)return T;let i=t.charCodeAt(s);if(this.column++,i<55296){if(i>31&&i<127||i>159&&i!==Se||i===$t)return i;switch(i){case $:return this.line++,this.column=0,this.positionAtNewLine=this.position,$;case Wt:{let a=t.charCodeAt(s+1);(a===$||a===Ne)&&(this.i=s+2)}case Ne:case Se:return this.line++,this.column=0,this.positionAtNewLine=this.position,K;default:return this.fail("disallowed character."),i}}if(i>56319)return i>=57344&&i<=65533||this.fail("disallowed character."),i;let n=65536+(i-55296)*1024+(t.charCodeAt(s+1)-56320);return this.i=s+2,n>1114111&&this.fail("disallowed character."),n}getCodeNorm(){let t=this.getCode();return t===K?$:t}unget(){this.i=this.prevI,this.column--}captureTo(t){let{i:s}=this,{chunk:i}=this;for(;;){let n=this.getCode(),a=n===K,l=a?$:n;if(l===T||t.includes(l))return this.text+=i.slice(s,this.prevI),l;a&&(this.text+=`${i.slice(s,this.prevI)}
`,s=this.i)}}captureToChar(t){let{i:s}=this,{chunk:i}=this;for(;;){let n=this.getCode();switch(n){case K:this.text+=`${i.slice(s,this.prevI)}
`,s=this.i,n=$;break;case T:return this.text+=i.slice(s),!1;default:}if(n===t)return this.text+=i.slice(s,this.prevI),!0}}captureNameChars(){let{chunk:t,i:s}=this;for(;;){let i=this.getCode();if(i===T)return this.name+=t.slice(s),T;if(!fe(i))return this.name+=t.slice(s,this.prevI),i===K?$:i}}skipSpaces(){for(;;){let t=this.getCodeNorm();if(t===T||!H(t))return t}}setXMLVersion(t){this.currentXMLVersion=t,t==="1.0"?(this.isChar=vs,this.getCode=this.getCode10):(this.isChar=As,this.getCode=this.getCode11)}sBegin(){this.chunk.charCodeAt(0)===65279&&(this.i++,this.column++),this.state=Fs}sBeginWhitespace(){let t=this.i,s=this.skipSpaces();switch(this.prevI!==t&&(this.xmlDeclPossible=!1),s){case Y:if(this.state=Ht,this.text.length!==0)throw new Error("no-empty text at start");break;case T:break;default:this.unget(),this.state=I,this.xmlDeclPossible=!1}}sDoctype(){var t;let s=this.captureTo(ti);switch(s){case L:{(t=this.doctypeHandler)===null||t===void 0||t.call(this,this.text),this.text="",this.state=I,this.doctype=!0;break}case T:break;default:this.text+=String.fromCodePoint(s),s===De?this.state=at:kt(s)&&(this.state=Ms,this.q=s)}}sDoctypeQuote(){let t=this.q;this.captureToChar(t)&&(this.text+=String.fromCodePoint(t),this.q=null,this.state=It)}sDTD(){let t=this.captureTo(ei);t!==T&&(this.text+=String.fromCodePoint(t),t===rt?this.state=It:t===Y?this.state=_s:kt(t)&&(this.state=Ds,this.q=t))}sDTDQuoted(){let t=this.q;this.captureToChar(t)&&(this.text+=String.fromCodePoint(t),this.state=at,this.q=null)}sDTDOpenWaka(){let t=this.getCodeNorm();switch(this.text+=String.fromCodePoint(t),t){case Ae:this.state=Ps,this.openWakaBang="";break;case B:this.state=Os;break;default:this.state=at}}sDTDOpenWakaBang(){let t=String.fromCodePoint(this.getCodeNorm()),s=this.openWakaBang+=t;this.text+=t,s!=="-"&&(this.state=s==="--"?zt:at,this.openWakaBang="")}sDTDComment(){this.captureToChar(St)&&(this.text+="-",this.state=Ls)}sDTDCommentEnding(){let t=this.getCodeNorm();this.text+=String.fromCodePoint(t),this.state=t===St?Bs:zt}sDTDCommentEnded(){let t=this.getCodeNorm();this.text+=String.fromCodePoint(t),t===L?this.state=at:(this.fail("malformed comment."),this.state=zt)}sDTDPI(){this.captureToChar(B)&&(this.text+="?",this.state=Is)}sDTDPIEnding(){let t=this.getCodeNorm();this.text+=String.fromCodePoint(t),t===L&&(this.state=at)}sText(){this.tags.length!==0?this.handleTextInRoot():this.handleTextOutsideRoot()}sEntity(){let{i:t}=this,{chunk:s}=this;t:for(;;)switch(this.getCode()){case K:this.entity+=`${s.slice(t,this.prevI)}
`,t=this.i;break;case Rs:{let{entityReturnState:i}=this,n=this.entity+s.slice(t,this.prevI);this.state=i;let a;n===""?(this.fail("empty entity name."),a="&;"):(a=this.parseEntity(n),this.entity=""),(i!==I||this.textHandler!==void 0)&&(this.text+=a);break t}case T:this.entity+=s.slice(t);break t;default:}}sOpenWaka(){let t=this.getCode();if(mt(t))this.state=Ks,this.unget(),this.xmlDeclPossible=!1;else switch(t){case Et:this.state=Zs,this.xmlDeclPossible=!1;break;case Ae:this.state=zs,this.openWakaBang="",this.xmlDeclPossible=!1;break;case B:this.state=Xs;break;default:this.fail("disallowed character in tag name"),this.state=I,this.xmlDeclPossible=!1}}sOpenWakaBang(){switch(this.openWakaBang+=String.fromCodePoint(this.getCodeNorm()),this.openWakaBang){case"[CDATA[":!this.sawRoot&&!this.reportedTextBeforeRoot&&(this.fail("text data outside of root node."),this.reportedTextBeforeRoot=!0),this.closedRoot&&!this.reportedTextAfterRoot&&(this.fail("text data outside of root node."),this.reportedTextAfterRoot=!0),this.state=jt,this.openWakaBang="";break;case"--":this.state=Gt,this.openWakaBang="";break;case"DOCTYPE":this.state=It,(this.doctype||this.sawRoot)&&this.fail("inappropriately located doctype declaration."),this.openWakaBang="";break;default:this.openWakaBang.length>=7&&this.fail("incorrect syntax.")}}sComment(){this.captureToChar(St)&&(this.state=Hs)}sCommentEnding(){var t;let s=this.getCodeNorm();s===St?(this.state=Gs,(t=this.commentHandler)===null||t===void 0||t.call(this,this.text),this.text=""):(this.text+=`-${String.fromCodePoint(s)}`,this.state=Gt)}sCommentEnded(){let t=this.getCodeNorm();t!==L?(this.fail("malformed comment."),this.text+=`--${String.fromCodePoint(t)}`,this.state=Gt):this.state=I}sCData(){this.captureToChar(rt)&&(this.state=js)}sCDataEnding(){let t=this.getCodeNorm();t===rt?this.state=qs:(this.text+=`]${String.fromCodePoint(t)}`,this.state=jt)}sCDataEnding2(){var t;let s=this.getCodeNorm();switch(s){case L:{(t=this.cdataHandler)===null||t===void 0||t.call(this,this.text),this.text="",this.state=I;break}case rt:this.text+="]";break;default:this.text+=`]]${String.fromCodePoint(s)}`,this.state=jt}}sPIFirstChar(){let t=this.getCodeNorm();this.nameStartCheck(t)?(this.piTarget+=String.fromCodePoint(t),this.state=ge):t===B||H(t)?(this.fail("processing instruction without a target."),this.state=t===B?Nt:qt):(this.fail("disallowed character in processing instruction name."),this.piTarget+=String.fromCodePoint(t),this.state=ge)}sPIRest(){let{chunk:t,i:s}=this;for(;;){let i=this.getCodeNorm();if(i===T){this.piTarget+=t.slice(s);return}if(!this.nameCheck(i)){this.piTarget+=t.slice(s,this.prevI);let n=i===B;n||H(i)?this.piTarget==="xml"?(this.xmlDeclPossible||this.fail("an XML declaration must be at the start of the document."),this.state=n?R:xe):this.state=n?Nt:qt:(this.fail("disallowed character in processing instruction name."),this.piTarget+=String.fromCodePoint(i));break}}}sPIBody(){if(this.text.length===0){let t=this.getCodeNorm();t===B?this.state=Nt:H(t)||(this.text=String.fromCodePoint(t))}else this.captureToChar(B)&&(this.state=Nt)}sPIEnding(){var t;let s=this.getCodeNorm();if(s===L){let{piTarget:i}=this;i.toLowerCase()==="xml"&&this.fail("the XML declaration must appear at the start of the document."),(t=this.piHandler)===null||t===void 0||t.call(this,{target:i,body:this.text}),this.piTarget=this.text="",this.state=I}else s===B?this.text+="?":(this.text+=`?${String.fromCodePoint(s)}`,this.state=qt);this.xmlDeclPossible=!1}sXMLDeclNameStart(){let t=this.skipSpaces();if(t===B){this.state=R;return}t!==T&&(this.state=Us,this.name=String.fromCodePoint(t))}sXMLDeclName(){let t=this.captureTo(si);if(t===B){this.state=R,this.name+=this.text,this.text="",this.fail("XML declaration is incomplete.");return}if(H(t)||t===lt){if(this.name+=this.text,this.text="",!this.xmlDeclExpects.includes(this.name))switch(this.name.length){case 0:this.fail("did not expect any more name/value pairs.");break;case 1:this.fail(`expected the name ${this.xmlDeclExpects[0]}.`);break;default:this.fail(`expected one of ${this.xmlDeclExpects.join(", ")}`)}this.state=t===lt?be:$s}}sXMLDeclEq(){let t=this.getCodeNorm();if(t===B){this.state=R,this.fail("XML declaration is incomplete.");return}H(t)||(t!==lt&&this.fail("value required."),this.state=be)}sXMLDeclValueStart(){let t=this.getCodeNorm();if(t===B){this.state=R,this.fail("XML declaration is incomplete.");return}H(t)||(kt(t)?this.q=t:(this.fail("value must be quoted."),this.q=ye),this.state=Ws)}sXMLDeclValue(){let t=this.captureTo([this.q,B]);if(t===B){this.state=R,this.text="",this.fail("XML declaration is incomplete.");return}if(t===T)return;let s=this.text;switch(this.text="",this.name){case"version":{this.xmlDeclExpects=["encoding","standalone"];let i=s;this.xmlDecl.version=i,/^1\.[0-9]+$/.test(i)?this.opt.forceXMLVersion||this.setXMLVersion(i):this.fail("version number must match /^1\\.[0-9]+$/.");break}case"encoding":/^[A-Za-z][A-Za-z0-9._-]*$/.test(s)||this.fail("encoding value must match /^[A-Za-z0-9][A-Za-z0-9._-]*$/."),this.xmlDeclExpects=["standalone"],this.xmlDecl.encoding=s;break;case"standalone":s!=="yes"&&s!=="no"&&this.fail('standalone value must match "yes" or "no".'),this.xmlDeclExpects=[],this.xmlDecl.standalone=s;break;default:}this.name="",this.state=Vs}sXMLDeclSeparator(){let t=this.getCodeNorm();if(t===B){this.state=R;return}H(t)||(this.fail("whitespace required."),this.unget()),this.state=xe}sXMLDeclEnding(){var t;this.getCodeNorm()===L?(this.piTarget!=="xml"?this.fail("processing instructions are not allowed before root."):this.name!=="version"&&this.xmlDeclExpects.includes("version")&&this.fail("XML declaration must contain a version."),(t=this.xmldeclHandler)===null||t===void 0||t.call(this,this.xmlDecl),this.name="",this.piTarget=this.text="",this.state=I):this.fail("The character ? is disallowed anywhere in XML declarations."),this.xmlDeclPossible=!1}sOpenTag(){var t;let s=this.captureNameChars();if(s===T)return;let i=this.tag={name:this.name,attributes:Object.create(null)};switch(this.name="",this.xmlnsOpt&&(this.topNS=i.ns=Object.create(null)),(t=this.openTagStartHandler)===null||t===void 0||t.call(this,i),this.sawRoot=!0,!this.fragmentOpt&&this.closedRoot&&this.fail("documents may contain only one root."),s){case L:this.openTag();break;case Et:this.state=Xt;break;default:H(s)||this.fail("disallowed character in tag name."),this.state=gt}}sOpenTagSlash(){this.getCode()===L?this.openSelfClosingTag():(this.fail("forward-slash in opening tag not followed by >."),this.state=gt)}sAttrib(){let t=this.skipSpaces();t!==T&&(mt(t)?(this.unget(),this.state=Ut):t===L?this.openTag():t===Et?this.state=Xt:this.fail("disallowed character in attribute name."))}sAttribName(){let t=this.captureNameChars();t===lt?this.state=we:H(t)?this.state=Qs:t===L?(this.fail("attribute without value."),this.pushAttrib(this.name,this.name),this.name=this.text="",this.openTag()):t!==T&&this.fail("disallowed character in attribute name.")}sAttribNameSawWhite(){let t=this.skipSpaces();switch(t){case T:return;case lt:this.state=we;break;default:this.fail("attribute without value."),this.text="",this.name="",t===L?this.openTag():mt(t)?(this.unget(),this.state=Ut):(this.fail("disallowed character in attribute name."),this.state=gt)}}sAttribValue(){let t=this.getCodeNorm();kt(t)?(this.q=t,this.state=Ce):H(t)||(this.fail("unquoted attribute value."),this.state=ve,this.unget())}sAttribValueQuoted(){let{q:t,chunk:s}=this,{i}=this;for(;;)switch(this.getCode()){case t:this.pushAttrib(this.name,this.text+s.slice(i,this.prevI)),this.name=this.text="",this.q=null,this.state=Ys;return;case xt:this.text+=s.slice(i,this.prevI),this.state=At,this.entityReturnState=Ce;return;case $:case K:case $t:this.text+=`${s.slice(i,this.prevI)} `,i=this.i;break;case Y:this.text+=s.slice(i,this.prevI),this.fail("disallowed character.");return;case T:this.text+=s.slice(i);return;default:}}sAttribValueClosed(){let t=this.getCodeNorm();H(t)?this.state=gt:t===L?this.openTag():t===Et?this.state=Xt:mt(t)?(this.fail("no whitespace between attributes."),this.unget(),this.state=Ut):this.fail("disallowed character in attribute name.")}sAttribValueUnquoted(){let t=this.captureTo(ii);switch(t){case xt:this.state=At,this.entityReturnState=ve;break;case Y:this.fail("disallowed character.");break;case T:break;default:this.text.includes("]]>")&&this.fail('the string "]]>" is disallowed in char data.'),this.pushAttrib(this.name,this.text),this.name=this.text="",t===L?this.openTag():this.state=gt}}sCloseTag(){let t=this.captureNameChars();t===L?this.closeTag():H(t)?this.state=Js:t!==T&&this.fail("disallowed character in closing tag.")}sCloseTagSawWhite(){switch(this.skipSpaces()){case L:this.closeTag();break;case T:break;default:this.fail("disallowed character in closing tag.")}}handleTextInRoot(){let{i:t,forbiddenState:s}=this,{chunk:i,textHandler:n}=this;t:for(;;)switch(this.getCode()){case Y:{if(this.state=Ht,n!==void 0){let{text:a}=this,l=i.slice(t,this.prevI);a.length!==0?(n(a+l),this.text=""):l.length!==0&&n(l)}s=tt;break t}case xt:this.state=At,this.entityReturnState=I,n!==void 0&&(this.text+=i.slice(t,this.prevI)),s=tt;break t;case rt:switch(s){case tt:s=Ee;break;case Ee:s=Vt;break;case Vt:break;default:throw new Error("impossible state")}break;case L:s===Vt&&this.fail('the string "]]>" is disallowed in char data.'),s=tt;break;case K:n!==void 0&&(this.text+=`${i.slice(t,this.prevI)}
`),t=this.i,s=tt;break;case T:n!==void 0&&(this.text+=i.slice(t));break t;default:s=tt}this.forbiddenState=s}handleTextOutsideRoot(){let{i:t}=this,{chunk:s,textHandler:i}=this,n=!1;t:for(;;){let a=this.getCode();switch(a){case Y:{if(this.state=Ht,i!==void 0){let{text:l}=this,r=s.slice(t,this.prevI);l.length!==0?(i(l+r),this.text=""):r.length!==0&&i(r)}break t}case xt:this.state=At,this.entityReturnState=I,i!==void 0&&(this.text+=s.slice(t,this.prevI)),n=!0;break t;case K:i!==void 0&&(this.text+=`${s.slice(t,this.prevI)}
`),t=this.i;break;case T:i!==void 0&&(this.text+=s.slice(t));break t;default:H(a)||(n=!0)}}n&&(!this.sawRoot&&!this.reportedTextBeforeRoot&&(this.fail("text data outside of root node."),this.reportedTextBeforeRoot=!0),this.closedRoot&&!this.reportedTextAfterRoot&&(this.fail("text data outside of root node."),this.reportedTextAfterRoot=!0))}pushAttribNS(t,s){var i;let{prefix:n,local:a}=this.qname(t),l={name:t,prefix:n,local:a,value:s};if(this.attribList.push(l),(i=this.attributeHandler)===null||i===void 0||i.call(this,l),n==="xmlns"){let r=s.trim();this.currentXMLVersion==="1.0"&&r===""&&this.fail("invalid attempt to undefine prefix in XML 1.0"),this.topNS[a]=r,Kt(this,a,r)}else if(t==="xmlns"){let r=s.trim();this.topNS[""]=r,Kt(this,"",r)}}pushAttribPlain(t,s){var i;let n={name:t,value:s};this.attribList.push(n),(i=this.attributeHandler)===null||i===void 0||i.call(this,n)}end(){var t,s;this.sawRoot||this.fail("document must contain a root element.");let{tags:i}=this;for(;i.length>0;){let a=i.pop();this.fail(`unclosed tag: ${a.name}`)}this.state!==me&&this.state!==I&&this.fail("unexpected end.");let{text:n}=this;return n.length!==0&&((t=this.textHandler)===null||t===void 0||t.call(this,n),this.text=""),this._closed=!0,(s=this.endHandler)===null||s===void 0||s.call(this),this._init(),this}resolve(t){var s,i;let n=this.topNS[t];if(n!==void 0)return n;let{tags:a}=this;for(let l=a.length-1;l>=0;l--)if(n=a[l].ns[t],n!==void 0)return n;return n=this.ns[t],n!==void 0?n:(i=(s=this.opt).resolvePrefix)===null||i===void 0?void 0:i.call(s,t)}qname(t){let s=t.indexOf(":");if(s===-1)return{prefix:"",local:t};let i=t.slice(s+1),n=t.slice(0,s);return(n===""||i===""||i.includes(":"))&&this.fail(`malformed name: ${t}.`),{prefix:n,local:i}}processAttribsNS(){var t;let{attribList:s}=this,i=this.tag;{let{prefix:l,local:r}=this.qname(i.name);i.prefix=l,i.local=r;let p=i.uri=(t=this.resolve(l))!==null&&t!==void 0?t:"";l!==""&&(l==="xmlns"&&this.fail('tags may not have "xmlns" as prefix.'),p===""&&(this.fail(`unbound namespace prefix: ${JSON.stringify(l)}.`),i.uri=l))}if(s.length===0)return;let{attributes:n}=i,a=new Set;for(let l of s){let{name:r,prefix:p,local:f}=l,h,x;p===""?(h=r==="xmlns"?pt:"",x=r):(h=this.resolve(p),h===void 0&&(this.fail(`unbound namespace prefix: ${JSON.stringify(p)}.`),h=p),x=`{${h}}${f}`),a.has(x)&&this.fail(`duplicate attribute: ${x}.`),a.add(x),l.uri=h,n[r]=l}this.attribList=[]}processAttribsPlain(){let{attribList:t}=this,s=this.tag.attributes;for(let{name:i,value:n}of t)s[i]!==void 0&&this.fail(`duplicate attribute: ${i}.`),s[i]=n;this.attribList=[]}openTag(){var t;this.processAttribs();let{tags:s}=this,i=this.tag;i.isSelfClosing=!1,(t=this.openTagHandler)===null||t===void 0||t.call(this,i),s.push(i),this.state=I,this.name=""}openSelfClosingTag(){var t,s,i;this.processAttribs();let{tags:n}=this,a=this.tag;a.isSelfClosing=!0,(t=this.openTagHandler)===null||t===void 0||t.call(this,a),(s=this.closeTagHandler)===null||s===void 0||s.call(this,a),(this.tag=(i=n[n.length-1])!==null&&i!==void 0?i:null)===null&&(this.closedRoot=!0),this.state=I,this.name=""}closeTag(){let{tags:t,name:s}=this;if(this.state=I,this.name="",s===""){this.fail("weird empty close tag."),this.text+="</>";return}let i=this.closeTagHandler,n=t.length;for(;n-- >0;){let a=this.tag=t.pop();if(this.topNS=a.ns,i?.(a),a.name===s)break;this.fail("unexpected close tag.")}n===0?this.closedRoot=!0:n<0&&(this.fail(`unmatched closing tag: ${s}.`),this.text+=`</${s}>`)}parseEntity(t){if(t[0]!=="#"){let i=this.ENTITIES[t];return i!==void 0?i:(this.fail(this.isName(t)?"undefined entity.":"disallowed character in entity name."),`&${t};`)}let s=NaN;return t[1]==="x"&&/^#x[0-9a-f]+$/i.test(t)?s=parseInt(t.slice(2),16):/^#[0-9]+$/.test(t)&&(s=parseInt(t.slice(1),10)),this.isChar(s)?String.fromCodePoint(s):(this.fail("malformed character entity."),`&${t};`)}};ht.SaxesParser=Qt});var Li={};rs(Li,{apply:()=>Pi,inject:()=>Di});module.exports=ps(Li);var it=ot(require("react"),1);var d=ot(require("react"),1);var u=ot(require("react"),1);var J=[{id:"reactome-human",name:"Reactome",species:"human",version:"v99",source:"https://reactome.org/download-data/",terms:2855,genes:11513,license:"CC0-1.0",sha256:"7cba206ff2369a8c94292a7f807a9951ecf8358bffea563b9c173a80fec5c00b",jsonSha256:"05805977053f8ddfc478a115933160257e7e35087664cd6e4eb1314cbd22d441",evidence:"TAS, IEA"},{id:"wikipathways-human",name:"WikiPathways",species:"human",version:"2026-12-10",source:"https://doi.org/10.5281/zenodo.25265151",terms:991,genes:8973,license:"CC0-1.0",sha256:"744567b486eceb13d1238820088cc90d58bcc34d2ebcfed290840df24f47efca",jsonSha256:"ba2cb518b1280394969f99fd89ea85187ba05ce834dafad220cc232cf293c44e",doi:"10.5281/zenodo.25265151"},{id:"go-bp-human",name:"GO BP",species:"human",version:"2026-08-05",source:"https://doi.org/10.5281/zenodo.21844811",terms:13704,genes:17369,license:"CC-BY-4.0",sha256:"e3e302a4792209fe2d6d5056970477bb8d3dd7a2ca366c20555b40cd2b3c8837",jsonSha256:"7d68cda76d3a58bc3d9fc4835792496956635f8da3d1728e80b5c540868d2ea8",doi:"10.5281/zenodo.21844811"},{id:"go-mf-human",name:"GO MF",species:"human",version:"2026-08-05",source:"https://doi.org/10.5281/zenodo.21844811",terms:5167,genes:18185,license:"CC-BY-4.0",sha256:"743d523cf8b2be3343a2b28c425f842a7b8a16e703b481e67498febe63576c19",jsonSha256:"2390f2dce0e70a9e66c1a013515c1b74e4ff2c4cff4f05917494c5bbbacd4e27",doi:"10.5281/zenodo.21844811"},{id:"go-cc-human",name:"GO CC",species:"human",version:"2026-08-05",source:"https://doi.org/10.5281/zenodo.21844811",terms:2105,genes:18812,license:"CC-BY-4.0",sha256:"51b3e49de0af04955aea2f8956bfb2b9b8f1d891fc296f697a74bebc195e0a50",jsonSha256:"925fde3e7247f27ddaafffd7f8fec7353836bb24bf0f224fa52266cf15bc5a50",doi:"10.5281/zenodo.21844811"},{id:"reactome-mouse",name:"Reactome",species:"mouse",version:"v99",source:"https://reactome.org/download-data/",terms:1855,genes:9053,license:"CC0-1.0",sha256:"aa5f46f196f634600dafc72fba080aad47d2c0b4f4a1d1128db44b0698ab67b3",jsonSha256:"e607e1a53c3e544940dad525cd8eef4115f11db1e9c68e574891afea775662d1",evidence:"IEA"},{id:"wikipathways-mouse",name:"WikiPathways",species:"mouse",version:"2026-12-10",source:"https://doi.org/10.5281/zenodo.25265156",terms:214,genes:4830,license:"CC0-1.0",sha256:"df2acdbe4a985937c4fd751e9ac8b27cc6e572113f27e4391a1371b43d00b3a5",jsonSha256:"0ea357e1c0f2b7b4c30ae924cd5e182102d141cdebbb6bfb16ea8f57b825345f",doi:"10.5281/zenodo.25265156"},{id:"go-bp-mouse",name:"GO BP",species:"mouse",version:"2026-08-05",source:"https://doi.org/10.5281/zenodo.21844811",terms:14579,genes:21401,license:"CC-BY-4.0",sha256:"4a95699fdd9f7d03db4883f960c73fe9740ff75ff45be862b897d3f05b5f3dc9",jsonSha256:"c3e014ed3ffb7c1c08f08de39d74da8351b54fcacfcbb0491077511e0cb6bcda",doi:"10.5281/zenodo.21844811"},{id:"go-mf-mouse",name:"GO MF",species:"mouse",version:"2026-08-05",source:"https://doi.org/10.5281/zenodo.21844811",terms:5227,genes:18874,license:"CC-BY-4.0",sha256:"d4356f8a327d1052de7e51ba1360bd41c0aed822f1c18268282c3ceda78fd0c6",jsonSha256:"89d473f9c249b5613eeb364ccd20a5588488e8d7c646d2809ba8f2d9c2781247",doi:"10.5281/zenodo.21844811"},{id:"go-cc-mouse",name:"GO CC",species:"mouse",version:"2026-08-05",source:"https://doi.org/10.5281/zenodo.21844811",terms:2109,genes:22350,license:"CC-BY-4.0",sha256:"1e9e98f20f84a438d2aefcdfb09a0be0b9a52720f8ae5dcaca788013fea11fad",jsonSha256:"d1611df6920d0fa704ecbd6ed50dc3e7e648859bf89a12bda95430e10283f9f6",doi:"10.5281/zenodo.21844811"}];var li=ot(Pe(),1);function ri(e){if(!Array.isArray(e)||e.length>5e5||e.some(t=>typeof t!="string"||!t.trim()))throw new TypeError("请输入有效的基因标识符列表，单个列表最多 50 万项。")}function pi(e,t){return e<t?-1:e>t?1:0}function hi(e,t){if(!Number.isFinite(t)||t<0||t>2)throw new RangeError("GSEA 权重指数须在 0 至 2 之间。");if(!Array.isArray(e)||e.length<2||e.length>5e5)throw new RangeError("请提供 2 至 50 万个基因的完整排序分数。");for(let p of e)if(!Array.isArray(p)||typeof p[0]!="string"||!p[0].trim()||!Number.isFinite(p[1]))throw new TypeError("排序表的每一行都需要基因名和有限数值。");let s=e.slice().sort((p,f)=>f[1]-p[1]||pi(p[0],f[0])),i=s.length;if(s[0][1]===s[i-1][1])throw new RangeError("全部分数相同，无法排序。");let n=new Map,a=new Float64Array(i),l=Math.max(Math.abs(s[0][1]),Math.abs(s[i-1][1])),r=0;for(let p=0;p<i;p++){let[f,h]=s[p];if(n.has(f))throw new TypeError("排序表中存在重复基因，请先合并重复项。");if(n.set(f,p),p&&s[p-1][1]===h&&r++,a[p]=t===0?1:(Math.abs(h)/l)**t,h&&a[p]<1e-300)throw new RangeError("分数幅度跨度过大，请转换分数或减小权重指数。")}return{order:s,index:n,weights:a,N:i,tied:r}}function di(e,t){let s=new Set;for(let i of e){let n=t.get(i);n!==void 0&&s.add(n)}return[...s].sort((i,n)=>i-n)}function ci(e,t,s,i,n){let a=s.length-t,l=0,r=0,p=0,f=0,h=0,x=i===0;x&&(i=t);for(let A=0;A<t;A++){let v=e[A],C=(v-A)/a,F=l/i-C;l+=x?1:s[v];let S=l/i-C;if(F<r-1e-12&&(r=F,f=v),S>p+1e-12&&(p=S,h=v+1),n?.points){let D=n.points;D[D.length-1][0]<v&&D.push([v,F]),D.push([v+1,S])}}let b=p+r>=-1e-12;return n&&(n.peak=b?h:f),b?p:r}function ui(e,t,s){let{order:i,weights:n,N:a}=e,l=0;for(let f of t)l+=n[f];let r={uniformFallback:l===0};s&&(r.positions=t.map(f=>f+1),r.points=[[0,0]]);let p=ci(t,t.length,n,l,r);return s&&t[t.length-1]<a-1&&r.points.push([a,0]),r.es=p,r.genes=t.filter(f=>p>0?f<r.peak:f>=r.peak).map(f=>i[f][0]),r}function Le(e,t,s=1){let i=hi(e,s);ri(t);let n=di(t,i.index);if(n.length===0||n.length===i.N)throw new RangeError("绘制运行富集分数需至少一个命中和一个非命中。");return ui(i,n,!0)}var Ft={species:"human",library:"reactome-human",mode:"ora",minSize:5,maxSize:500,alpha:.05,weight:1,permutations:1e3,seed:42,direction:"up",absFC:1,adjP:.05},et={human:"人",mouse:"小鼠",custom:"自定义"},st={ora:"ORA",de:"差异表 ORA",gsea:"预排序 GSEA"};function Be(e,t){return e.id==="custom"?"":/^R-(HSA|MMU)-\d+$/.test(t)?"https://reactome.org/content/detail/"+t:/^WP\d+$/.test(t)?"https://www.wikipathways.org/pathways/"+t+".html":/^GO:\d+$/.test(t)?"https://amigo.geneontology.org/amigo/term/"+t:""}var Zt="CDK1 CCNB1 CCNB2 CDC20 MKI67 BUB1 AURKA AURKB PLK1 TOP2A CDC6 MCM2 MCM3 MCM4 MCM5 MCM6 MCM7 PCNA CDC45 ORC1 ORC2 ORC3 ORC4 ORC5 ORC6",Oe="ABL1 AKT1 ALB APOA1 AR ARID1A ATM ATR B2M BAX BCL2 BRAF BRCA1 BRCA2 CALM1 CAT CD14 CD19 CD28 CD34 CD36 CD40 CD44 CDK2 CDK4 CDK6 CDKN1A CDKN2A CFTR COL1A1 CREB1 CTNNB1 CXCR4 CYP2E1 DMD EGFR EGR1 EP300 ERBB2 ERBB3 ESR1 ETS1 FGF2 FOS FOXO1 FN1 GATA3 GSK3B HIF1A HLA-A HMGB1 HMOX1 HPRT1 HRAS HSP90AA1 INS INSR ITGA1 JAK1 JUN KDR KIT KRAS LCK LDLR MAPK1 MAPK3 MAPK8 MDM2 MET MMP2 MMP9 MTOR MYC NFKB1 NOS3 NOTCH1 NRAS PDGFRA PIK3CA PPARA PPARG PTEN RAF1 RB1 RELA RHOA SIRT1 SMAD2 SMAD3 SMAD4 SRC STAT1 STAT3 TBP TERT TGFB1 TGFBR1 TP53 TSC1 UBC VEGFA VHL VIM WNT1 YAP1 ACTB",Ie="HK1 HK2 GPI PFKM PFKL PFKP ALDOA ALDOB TPI1 GAPDH PGK1 PGAM1 ENO1 ENO2 ENO3 PKM LDHA LDHB";function ct(e="ora",t="human"){let s={...Ft,mode:e,species:t,library:t==="custom"?"custom":"reactome-"+t},i=r=>t==="mouse"?{TP53:"Trp53","HLA-A":"H2-K1",INS:"Ins1",GPI:"Gpi1"}[r]??r[0]+r.slice(1).toLowerCase():r,n=[...new Set((Zt+" "+Oe+" "+Ie).split(" ").map(i))],a=Zt.split(" ").map(i).join("  ");e==="gsea"&&(a=`gene	score
`+n.map((r,p)=>r+"	"+(4-p*8/(n.length-1)).toFixed(4)).join(`
`)),e==="de"&&(a=`gene	log2FoldChange	padj
`+n.map((r,p)=>r+"	"+(p<25?2.8-p/20:p>=n.length-18?-1.6-p/200:Math.sin(p)/2).toFixed(3)+"	"+(p<25||p>=n.length-18?"0.002":"0.68")).join(`
`));let l=t==="custom"?{name:"demo.gmt",text:["GROUP_A	示例分组 A	"+Zt.replaceAll(" ","	"),"GROUP_B	示例分组 B	"+Oe.replaceAll(" ","	"),"GROUP_C	示例分组 C	"+Ie.replaceAll(" ","	")].join(`
`)}:void 0;return{opts:s,input:{text:a,example:!0},gmt:l,demo:!0}}function M({name:e,size:t=16}){return u.default.createElement("svg",{width:t,height:t,"aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"},u.default.createElement("path",{d:{load:"M12 16V3m-5 5 5-5 5 5M4 14v6h16v-6",save:"M12 3v13m-5-5 5 5 5-5M4 15v5h16v-5",run:"m8 5 11 7-11 7z",info:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 16v-5m0-4v.2",cross:"M6 6l12 12M18 6 6 18",down:"m6 9 6 6 6-6",search:"M17 10.5A6.5 6.5 0 1 1 4 10.5a6.5 6.5 0 0 1 13 0Zm-2 4.5 6 6",check:"M4 12l5 5L20 6",settings:"M3 7h5m4 0h9M3 17h10m4 0h4M8 5h4v4H8zM13 15h4v4h-4z",plot:"M4 4v16h16M9 10a1 1 0 1 1 0 .01M14 15a1.5 1.5 0 1 1 0 .01M18 7a2 2 0 1 1 0 .01",stack:"m3 7 9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4",undo:"M5 12a7 7 0 1 1 2 5M5 5v7h7",table:"M3 4h18v16H3zM3 10h18M3 15h18M10 4v16",link:"M13 4h7v7M20 4 9 15M10 5H4v15h15v-6",back:"M15 6l-6 6 6 6",forward:"M9 6l6 6-6 6",stop:"M6 6h12v12H6z",clock:"M12 7v5l3 2M3 12a9 9 0 1 0 9-9 9 9 0 0 0-8 5M3 3v6h6"}[e]}))}function bt({map:e,value:t,change:s,label:i}){return u.default.createElement("div",{className:"pl-switch",role:"group","aria-label":i},Object.entries(e).map(([n,a])=>u.default.createElement("button",{key:n,"aria-pressed":t===n,onClick:()=>s(n)},a)))}function fi({value:e,onValue:t,label:s,error:i,gmt:n=!1}){let a=(0,u.useRef)(null);async function l(r){let p=r.target.files?.[0];if(r.target.value="",!!p){if(!p.size||p.size>(n?24:12)*1048576||!(n?/\.gmt$/i:/\.(csv|tsv|txt|xlsx|rnk)$/i).test(p.name))return i(n?"请选择非空 GMT（≤ 24 MiB）。":"请选择 12 MiB 以内的 TXT、CSV、TSV、RNK 或 XLSX。");try{t({bytes:new Uint8Array(await p.arrayBuffer()),name:p.name})}catch{i("无法读取文件，请检查是否已在本机保存。")}}}return u.default.createElement(u.default.Fragment,null,u.default.createElement("input",{"aria-label":s==="导入文件"?"基因表文件":s+"文件",type:"file",ref:a,style:{display:"none"},accept:n?".gmt":".txt,.csv,.tsv,.xlsx,.rnk",onChange:l}),u.default.createElement("button",{type:"button",className:"pl-link",onClick:()=>a.current.click()},u.default.createElement(M,{name:"load",size:14}),e?.name?"更换":s))}var mi={ora:"基因列表",de:"差异表",gsea:"预排序"},gi={ora:"支持 Symbol、Entrez、Ensembl、UniProt 等。可用空格、逗号或换行分隔。",de:"完整差异表需含基因、log2 倍数变化和校正 P 值。通过映射且有校正 P 值的行构成背景。",gsea:"每行一个基因和有符号分数，使用完整排名。相同基因须先合并。"},xi={"GO BP":"GO 生物过程","GO MF":"GO 分子功能","GO CC":"GO 细胞组分"};function ze({job:e,edit:t,run:s,cancel:i,busy:n,error:a}){let{input:l,opts:r,gmt:p,background:f}=e,{species:h,mode:x,library:b}=r,A=h==="custom",v=g=>t({...e,opts:{...r,...g}}),C=(g,m)=>t({...e,[g]:m}),F=()=>t({opts:{...r,geneColumn:"",scoreColumn:"",sheet:"",adjColumn:"",fcColumn:"",backgroundColumn:"",backgroundSheet:""},input:{text:""}});function S(g,m,y="number",k={}){return u.default.createElement("label",null,m,u.default.createElement("input",{type:y,"aria-label":m,step:y==="number"?"any":void 0,...k,value:r[g]??"",onChange:_=>v({[g]:y==="number"&&_.target.value!==""?Number(_.target.value):_.target.value})}))}let D=(g,m,y,k)=>u.default.createElement("div",{className:"pl-input"},u.default.createElement("div",{className:"pl-row pl-line"},u.default.createElement("b",null,y),u.default.createElement(fi,{value:m,onValue:_=>C(g,_),label:g==="gmt"?"导入 GMT":g==="input"?"导入文件":"导入背景",error:a,gmt:g==="gmt"})),m?.name?u.default.createElement("div",{className:"pl-file"},u.default.createElement(M,{name:"table"}),u.default.createElement("span",null,m.name),u.default.createElement("button",{"aria-label":"移除"+y,onClick:()=>C(g,g==="gmt"?void 0:{text:""})},u.default.createElement(M,{name:"cross"}))):g==="gmt"?u.default.createElement("small",null,"使用 GMT 文件，严格按编号匹配，区分大小写。"):u.default.createElement("textarea",{rows:g==="input"?6:3,"aria-label":y,spellCheck:!1,placeholder:k,value:m?.text||"",onChange:_=>C(g,{text:_.target.value})})),W=J.find(g=>g.id===b);return u.default.createElement("aside",{className:"pl-controls pl-card"},u.default.createElement("div",{className:"pl-row pl-line"},u.default.createElement("h2",null,"分析设置"),u.default.createElement("div",{className:"pl-line"},u.default.createElement("button",{className:"pl-link",onClick:()=>t(ct(x,h),!0)},"载入示例"),u.default.createElement("i",null),u.default.createElement("button",{className:"pl-muted",onClick:F},"清空"))),u.default.createElement(bt,{map:mi,value:x,label:"分析方法",change:g=>e.demo?t(ct(g,h),!0):t({...e,opts:{...r,mode:g},background:void 0})}),u.default.createElement("div",{className:"pl-split pl-species"},u.default.createElement("label",null,"物种",u.default.createElement("select",{"aria-label":"物种",value:h,onChange:g=>{let m=g.target.value;if(e.demo)return t(ct(x,m),!0);t({...e,gmt:void 0,opts:{...r,species:m,library:m==="custom"?"custom":(A?"reactome":b.split("-").slice(0,-1).join("-"))+"-"+m}})}},Object.entries(et).map(([g,m])=>u.default.createElement("option",{key:g,value:g},m)))),u.default.createElement("label",null,"基因集库",u.default.createElement("select",{"aria-label":"基因集库",value:b,disabled:A,onChange:g=>v({library:g.target.value})},A?u.default.createElement("option",{value:"custom"},"自定义 GMT"):J.filter(g=>g.species===h).map(g=>u.default.createElement("option",{key:g.id,value:g.id},xi[g.name]||g.name))))),W&&u.default.createElement("small",{className:"pl-lib"},u.default.createElement(M,{name:"stack",size:14}),W.name," ",W.version," · ",W.terms.toLocaleString("en-US")," 个集合"),A&&D("gmt",p,"自定义库"),u.default.createElement("div",null,D("input",l,{ora:"输入基因",de:"差异表达全表",gsea:"基因与排名分数"}[x],{ora:"粘贴基因编号，或导入表格",de:"gene	log2FoldChange	padj",gsea:"gene	score"}[x]),u.default.createElement("small",null,gi[x]," 支持 CSV、TSV、TXT、XLSX。")),x==="ora"&&u.default.createElement("div",null,u.default.createElement("label",null,"背景基因",u.default.createElement("select",{"aria-label":"背景基因",value:f?"custom":"library",onChange:g=>C("background",g.target.value==="custom"?{text:""}:void 0)},u.default.createElement("option",{value:"library"},"所选库的全部已注释基因"),u.default.createElement("option",{value:"custom"},"自定义 · 全部可测基因"))),f?u.default.createElement("div",{style:{marginTop:10}},D("background",f,"可测背景","包含所有测得的基因")):u.default.createElement("small",null,"建议使用实验中全部可测基因作背景。")),x==="de"&&u.default.createElement(u.default.Fragment,null,u.default.createElement(bt,{label:"筛选方向",value:r.direction,map:{up:"上调",down:"下调",both:"合并"},change:g=>v({direction:g})}),u.default.createElement("div",{className:"pl-split"},S("absFC","|log₂FC| ≥"),S("adjP","校正 P ≤"))),x==="gsea"&&u.default.createElement("div",{className:"pl-split"},S("permutations","置换次数"),S("seed","随机种子")),u.default.createElement("details",null,u.default.createElement("summary",null,u.default.createElement(M,{name:"settings"}),"参数与列名",u.default.createElement(M,{name:"down",size:14})),u.default.createElement("div",{className:"pl-split"},S("minSize","最小集合"),S("maxSize","最大集合"),S("alpha","BH 阈值"),x==="gsea"?S("weight","权重指数"):null),u.default.createElement("div",{className:"pl-split"},S("geneColumn","基因列","text",{placeholder:"自动识别"}),S("sheet","工作表","text",{placeholder:"第一张"}),x==="gsea"&&S("scoreColumn","分数列","text",{placeholder:"score"}),x==="de"&&u.default.createElement(u.default.Fragment,null,S("fcColumn","倍数变化列","text",{placeholder:"log2FC"}),S("adjColumn","校正 P 列","text",{placeholder:"padj"})),f&&u.default.createElement(u.default.Fragment,null,S("backgroundColumn","背景列","text",{placeholder:"gene"}),S("backgroundSheet","背景工作表","text",{placeholder:"第一张"}))),u.default.createElement("button",{className:"pl-link",onClick:()=>t({...e,opts:{...Ft,species:h,library:b,mode:x}},e.demo)},"恢复默认参数")),u.default.createElement("button",{className:"pl-primary pl-run",disabled:n==="export",onClick:n?i:()=>s(e)},u.default.createElement(M,{name:n?"stop":"run",size:18}),n==="run"?"取消分析":n?"正在导出…":"运行分析"))}var o=ot(require("react"),1);var c=ot(require("react"),1);var P=e=>e==null?"—":e===0?"0":Math.abs(e)<.001||Math.abs(e)>=1e3?e.toExponential(2):Number(e.toPrecision(3)).toString(),te=(e,t)=>e.length>t?e.slice(0,t-1)+"…":e,He=e=>Number(e.toPrecision(3)).toString(),Ge="#19374b",X="#587285",Z="#067f76",Mt="#c65c31",je="#dce6e9",Jt=["#438bbe","#448dba","#438fae","#398fa5","#2f9096","#188d84","#148479","#05766f","#056560"];function qe({text:e,x:t,active:s=!1}){let i=[""],n=0;for(let a of e.split(/(\s+|(?<=[^\x00-\xff]))/u)){let l=[...a].reduce((r,p)=>r+(/[^\x00-\xff]/.test(p)?2.1:/[mwWM]/.test(p)?1.45:/[il·.,' ]/.test(p)?.5:1),0);(n+l>34||i[i.length-1].length+a.length>38)&&n&&(i.push(""),n=0),!(!n&&!a.trim())&&(i[i.length-1]+=a,n+=l)}return c.default.createElement("text",{x:t,textAnchor:"end",fontWeight:s?650:450,fill:s?Z:Ge,fontSize:i.length===1?13.5:12},i.slice(0,2).map((a,l)=>{let r=te(a.trim(),50)+(l===1&&i.length>2?"…":""),p=[...r].reduce((f,h)=>f+(/[^\x00-\xff]/.test(h)?13:7.1),0);return c.default.createElement("tspan",{key:l,x:t,y:i.length===1?4.5:l===0?-2:11,textLength:p>t-17?t-17:void 0,lengthAdjust:"spacingAndGlyphs"},r)}))}function Rt(e,t){return 3+10*Math.sqrt(e/Math.max(1,t))}function bi(e){let t=10**Math.floor(Math.log10(e||1));return(Math.ceil(e/t*2)/2||1)*t}function ee({width:e,height:t,meta:s,title:i,children:n}){return c.default.createElement("svg",{className:"pl-figure",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 "+e+" "+t,width:e,height:t,role:"group","aria-label":i,fontFamily:"Segoe UI, Microsoft YaHei, sans-serif",fontSize:"13",fill:Ge},c.default.createElement("title",null,i+" · "+s.library.name),c.default.createElement("rect",{width:e,height:t,fill:"#fff"}),n,c.default.createElement("text",{x:"16",y:t-10,fontSize:"11.5",fill:X},s.example?"合成示例 · ":"",et[s.species]," · ",s.library.name," ",s.library.version," · ",st[s.mode]," · n ="," ",s.n," · BH / ",s.tested,s.library.doi?" · DOI "+s.library.doi:""),c.default.createElement("text",{x:e-14,y:t-10,textAnchor:"end",fontSize:"11.5",fontWeight:"600",fill:X},"PathwayLens"))}function Xe({r:e,y:t,selected:s,onPick:i,w:n,h:a=32,children:l}){let r=s?.id===e.id;return c.default.createElement("g",{transform:"translate(0,"+t+")",onClick:()=>i(e),onKeyDown:p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),i(e))},className:"pl-hit",tabIndex:0,role:"button","aria-pressed":r,"aria-label":e.name+" · BH "+P(e.q)},c.default.createElement("title",null,e.name+" · "+e.id+`
`+(e.es==null?"富集倍数 "+P(e.fold):"NES "+P(e.nes))+" · BH "+P(e.q)+" · "+e.hits+" 个基因"),c.default.createElement("rect",{className:"pl-band",x:"5",y:-a/2,rx:"5",width:n-10,height:a,fill:r?"#eaf7f4":"#ffffff",fillOpacity:r?".93":".01"}),r&&c.default.createElement("rect",{x:"5",y:-a/2+3,width:"3",height:a-6,rx:"1.5",fill:Z}),l)}function wi({rows:e,selected:t,onPick:s,meta:i,bar:n}){let a=i.mode==="gsea",l=850,r=310,p=l-98,f=35,h=48,x=h+e.length*f,b=Math.max(...e.map(m=>m.hits),1),A=m=>n?m.negLog10Q:a?m.nes:m.fold,v=e.map(A).filter(m=>m!=null),C=bi(Math.max(...v.map(Math.abs),0)),F=a&&!n,S=m=>r+(p-r)*(F?(1+m/C)/2:m/C),D=Math.max(...e.map(m=>m.negLog10Q),1),W=[...new Set([Math.max(1,Math.floor(b/3)),Math.max(1,Math.floor(2*b/3)),b])],g=n?"−log₁₀ (BH 校正 P)":F?"标准化富集分数  NES":"富集倍数  Fold enrichment";return c.default.createElement(ee,{width:l,height:x+81,title:g,meta:i},!n&&c.default.createElement("g",{fontSize:"12",fill:X},c.default.createElement("text",{x:"17",y:"23"},a?"核心基因":"命中数"),W.map((m,y)=>c.default.createElement("g",{key:m},c.default.createElement("circle",{cx:93+y*65,cy:"19",r:Rt(m,b),fill:"#deecef",stroke:"#87a6b1"}),c.default.createElement("text",{x:110+y*65,y:"23"},m))),c.default.createElement("text",{x:"304",y:"23"},"−log₁₀ (BH)"),c.default.createElement("text",{x:"386",y:"23",textAnchor:"end"},"0"),Jt.map((m,y)=>c.default.createElement("rect",{key:y,x:394+y*15,y:"13",width:"15.25",height:"10",fill:m})),c.default.createElement("text",{x:"538",y:"23"},He(D))),n&&c.default.createElement("g",{fontSize:"12",fill:X},c.default.createElement("rect",{x:"16",y:"12",rx:"3",width:"11",height:"11",fill:Z}),c.default.createElement("text",{x:"36",y:"22"},a?"正向富集":"BH ≤ "+i.alpha),c.default.createElement("rect",{x:"155",y:"12",rx:"3",width:"11",height:"11",fill:a?Mt:"#b1bdc7"}),c.default.createElement("text",{x:"175",y:"22"},a?"负向富集":"BH > "+i.alpha)),c.default.createElement("text",{x:l-17,y:"23",textAnchor:"end",fontWeight:"600",fill:X,fontSize:"12"},"BH 校正 P"),Array.from({length:F?7:6},(m,y)=>{let k=C*(F?(y-3)/3:y/5),_=S(k);return c.default.createElement("g",{key:y},c.default.createElement("line",{x1:_,x2:_,y1:h-12,y2:x,stroke:k===0?"#9cb4c0":je,strokeDasharray:k===0?void 0:"3 4"}),c.default.createElement("text",{x:_,y:x+18,textAnchor:"middle",fill:X,fontSize:"12"},He(k)))}),e.map((m,y)=>{let k=S(A(m)??0),_=h+f*(y+.2),O=t?.id===m.id,G=n?a?m.es>=0?Z:Mt:m.q<=i.alpha?Z:"#b1bdc7":Jt[Math.round((Jt.length-1)*m.negLog10Q/D)];return c.default.createElement(Xe,{r:m,y:_,selected:t,onPick:s,w:l,key:m.id},c.default.createElement(qe,{x:r-18,text:m.name,active:O}),n?c.default.createElement("rect",{x:r,y:"-8.5",width:Math.max(.4,k-r),height:"17",rx:"3",fill:G}):A(m)==null?c.default.createElement("text",{x:k,y:"4",textAnchor:"middle"},"NA"):c.default.createElement(c.default.Fragment,null,c.default.createElement("line",{x1:S(0),y1:"0",x2:k,y2:"0",stroke:G,strokeWidth:"1.5",opacity:".3"}),O&&c.default.createElement("circle",{cx:k,r:Rt(m.hits,b)+3,fill:"none",stroke:G,strokeWidth:"1.4"}),c.default.createElement("circle",{cx:k,r:Rt(m.hits,b),fill:G,opacity:".95",stroke:"white",strokeWidth:"1.4"})),c.default.createElement("text",{x:l-17,y:"4.5",textAnchor:"end",fill:m.q<=i.alpha?Z:X,fontWeight:"550",fontSize:"12.5"},P(m.q)))}),c.default.createElement("line",{x1:r,x2:p,y1:x,y2:x,stroke:"#acc1ca"}),c.default.createElement("text",{x:(r+p)/2,y:x+42,textAnchor:"middle",fontSize:"13",fontWeight:"600"},g))}function Ci({rows:e,selected:t,onPick:s,meta:i}){let n=new Map;e.forEach(b=>b.genes.forEach(A=>n.set(A,(n.get(A)||0)+1)));let a=[...n].sort((b,A)=>A[1]-b[1]||b[0].localeCompare(A[0])).slice(0,22),l=850,r=300,p=Math.min(44,(l-r-20)/Math.max(a.length,1)),f=138,h=30,x=f+e.length*h;return c.default.createElement(ee,{title:"命中基因矩阵",width:l,height:x+29,meta:i},c.default.createElement("text",{x:"16",y:"26",fontSize:"13.5",fontWeight:"600"},i.mode==="gsea"?"核心基因":"命中基因"," · 按出现频次排列"),c.default.createElement("text",{x:"16",y:"47",fill:X,fontSize:"12"},"显示 "+a.length+" / "+n.size+" 个基因，数字为关联条目数"),a.map(([b,A],v)=>c.default.createElement("g",{key:b,transform:"translate("+(r+p*(v+.5))+","+(f-29)+")"},c.default.createElement("title",null,b+" · "+A),c.default.createElement("text",{y:"-18",transform:"rotate(-58 0 -18)",fontSize:"12"},te(b,12)),c.default.createElement("text",{textAnchor:"middle",y:"6",fontSize:"11",fill:X},A))),e.map((b,A)=>{let v=new Set(b.genes);return c.default.createElement(Xe,{r:b,y:f+A*h,selected:t,onPick:s,w:l,h:28,key:b.id},c.default.createElement(qe,{x:r-12,text:b.name,active:t?.id===b.id}),a.map(([C],F)=>c.default.createElement("rect",{key:C,x:r+p*F+2,y:"-10",width:p-4,height:"20",rx:"3",fill:v.has(C)?b.es<0?Mt:Z:"#eaf0f3"},c.default.createElement("title",null,C+" · "+(v.has(C)?"命中":"未命中")))))}))}function vi({selected:e,meta:t,ranked:s}){let{points:i,positions:n,peak:a,es:l}=(0,c.useMemo)(()=>Le(s,e.members,t.weight),[e,s,t.weight]),r=850,p=380,f=65,h=821,x=C=>f+C*(h-f)/s.length,b=C=>170-121*C,A=i.map(([C,F])=>x(C)+","+b(F)).join(" "),v=l<0?Mt:Z;return c.default.createElement(ee,{title:"运行富集分数",width:r,height:p,meta:t},c.default.createElement("text",{x:"16",y:"23",fontSize:"15",fontWeight:"600"},te(e.name,56)),c.default.createElement("text",{x:h,y:"23",textAnchor:"end",fill:v,fontWeight:"600"},"ES ",P(l),"　NES ",P(e.nes),"　BH ",P(e.q)),[-1,-.5,0,.5,1].map(C=>c.default.createElement("g",{key:C},c.default.createElement("line",{x1:f,x2:h,y1:b(C),y2:b(C),stroke:C===0?"#8ea9b5":je}),c.default.createElement("text",{x:f-12,y:b(C)+4,textAnchor:"end",fill:X},C))),c.default.createElement("polygon",{points:A,fill:v,opacity:".09"}),c.default.createElement("polyline",{points:A,stroke:v,strokeWidth:"2.5",fill:"none",strokeLinejoin:"round"}),c.default.createElement("line",{x1:x(a),x2:x(a),y1:b(l),y2:320,stroke:v,strokeDasharray:"4 4"}),c.default.createElement("circle",{cx:x(a),cy:b(l),r:"5",fill:v,stroke:"white"}),c.default.createElement("text",{x:x(a)+(a>s.length/2?-9:9),y:b(l)+(l>=0?-10:18),textAnchor:a>s.length/2?"end":"start",fill:v},"排名 ",a),n.map(C=>c.default.createElement("line",{key:C,x1:x(C),x2:x(C),y1:"300",y2:"321",stroke:(l>0?C<=a:C>a)?v:"#a5b5bd",strokeWidth:"1.6"})),c.default.createElement("text",{x:f,y:"342",fill:X},"1 · 高分"),c.default.createElement("text",{x:(f+h)/2,textAnchor:"middle",y:"342"},"基因排名 · 刻线为集合成员，彩色为核心基因"),c.default.createElement("text",{x:h,y:"342",textAnchor:"end",fill:X},s.length," · 低分"))}function Ue({kind:e,...t}){return e==="matrix"?c.default.createElement(Ci,{...t}):e==="trace"&&t.selected?c.default.createElement(vi,{...t}):c.default.createElement(wi,{...t,bar:e==="bar"})}function $e(e,t){if(!e.size||!t.length)return 0;let s=0;for(let i of t)e.has(i)&&s++;return s/(e.size+t.length-s)}function We(e,t,s=!1){let i=[],n=[],a=0;for(let l of e)if(l.hits){if(s&&n.some(r=>r.direction===l.direction&&$e(r.ids,l.genes)>=.7)){a++;continue}if(i.push(l),s&&n.push({ids:new Set(l.genes),direction:l.direction}),i.length>=t)break}return{retained:i,skipped:a}}function Ve(e,t){if(!t||!t.hits)return[];let s=new Set(t.genes),i=[];for(let n of e){if(!n.hits||n.id===t.id||n.direction!==t.direction)continue;let a=$e(s,n.genes);a>0&&i.push({item:n,score:a})}return i.sort((n,a)=>a.score-n.score||n.item.p-a.item.p).slice(0,4)}function Dt(e,t,s){let i=URL.createObjectURL(new Blob([e],{type:s})),n=document.createElement("a");n.download=t,n.href=i,document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(i),3e4)}async function yi(e,t,s){if(!e)throw Error("请先选择有命中项的图。");let i=e.cloneNode(!0);i.querySelectorAll("[role=button]").forEach(l=>{l.removeAttribute("role"),l.removeAttribute("tabindex")});let n=new XMLSerializer().serializeToString(i);if(t==="svg")return Dt(n,s+".svg","image/svg+xml;charset=utf-8");let a=URL.createObjectURL(new Blob([n],{type:"image/svg+xml"}));try{let l=new Image;l.src=a,await l.decode();let r=document.createElement("canvas");r.width=l.width*3,r.height=l.height*3,r.getContext("2d").drawImage(l,0,0,r.width,r.height);let p=await new Promise(f=>r.toBlob(f,"image/png"));if(!p)throw Error("PNG 导出失败。");Dt(p,s+".png","image/png")}finally{URL.revokeObjectURL(a)}}var ut=e=>e.toLocaleString("en-US");function Ai({m:e,onAudit:t}){let s=[["纳入基因",ut(e.n),"/ "+ut(e.inputCount)],[e.mode==="gsea"?"有注释基因":"背景基因",ut(e.mode==="gsea"?e.annotated:e.N)],["检验集合",ut(e.tested)],["显著条目",ut(e.significant),"BH ≤ "+e.alpha]];return o.default.createElement("section",{className:"pl-summary pl-card"},s.map(([i,n,a],l)=>o.default.createElement("div",{key:i},o.default.createElement("div",{className:"pl-line"},o.default.createElement("span",null,i),l===0&&o.default.createElement("button",{className:"pl-link",onClick:t},"核对",o.default.createElement(M,{name:"forward",size:12}))),o.default.createElement("strong",null,n),a&&o.default.createElement("small",null,a))))}function Ke({items:e,columns:t,onPick:s,selected:i,limit:n=10,empty:a="无符合条件的条目。"}){let[l,r]=(0,o.useState)(0),p=Math.max(1,Math.ceil(e.length/n)),f=Math.min(p-1,l);return o.default.createElement(o.default.Fragment,null,o.default.createElement("div",{className:"pl-scroll"},o.default.createElement("table",null,o.default.createElement("thead",null,o.default.createElement("tr",null,t.map(([h])=>o.default.createElement("th",{key:h},h)))),o.default.createElement("tbody",null,e.slice(f*n,(f+1)*n).map((h,x)=>o.default.createElement("tr",{key:x,className:s?i?.id===h.id?"pl-active":"pl-click":"",onClick:s?()=>s(h):void 0},t.map(([b,A])=>o.default.createElement("td",{key:b},A(h)))))))),!e.length&&o.default.createElement("div",{className:"pl-nothing"},a),o.default.createElement("div",{className:"pl-row pl-pager"},o.default.createElement("small",null,"共 ",ut(e.length)," 条"),o.default.createElement("div",{className:"pl-line"},o.default.createElement("button",{className:"pl-icon","aria-label":"上一页",disabled:!f,onClick:()=>r(f-1)},o.default.createElement(M,{name:"back"})),o.default.createElement("span",null,f+1," / ",p),o.default.createElement("button",{className:"pl-icon","aria-label":"下一页",disabled:f===p-1,onClick:()=>r(f+1)},o.default.createElement(M,{name:"forward"})))))}function Ni({result:e}){let{meta:t,audit:s,backgroundAudit:i}=e,[n,a]=(0,o.useState)("all"),[l,r]=(0,o.useState)(""),f=(n==="bg"?i:s).filter(h=>(n!=="check"||!h.included&&h.status!=="仅背景"||h.note.startsWith("别名"))&&(!l||[h.id,h.symbol,h.note,h.status].join(" ").toLowerCase().includes(l.toLowerCase())));return o.default.createElement("section",{className:"pl-card pl-pad"},o.default.createElement("div",{className:"pl-row pl-wrap"},o.default.createElement("h2",null,"输入核对"),o.default.createElement(bt,{label:"核对范围",map:{all:"全部输入",check:"需复核",...i.length?{bg:"背景表"}:{}},value:n,change:a})),o.default.createElement("div",{className:"pl-row pl-wrap pl-qa-info"},o.default.createElement("div",null,Object.entries(n==="bg"?t.backgroundCounts:t.counts).map(([h,x])=>o.default.createElement("span",{className:"pl-chip",key:h},h," ",x))),o.default.createElement("input",{value:l,"aria-label":"查找编号",onChange:h=>r(h.target.value),placeholder:"查找编号或状态"})),o.default.createElement(Ke,{key:n+l,items:f,limit:14,empty:"此范围没有待显示的记录。",columns:[["原行",h=>h.row],["输入",h=>h.id||"空"],["标准符号",h=>o.default.createElement("b",null,h.symbol||"—")],["状态",h=>o.default.createElement("span",{className:h.included?"pl-good":"pl-muted"},h.status)],...t.mode==="ora"?[]:[["分数",h=>h.score??"—"]],...t.mode==="de"?[["校正 P",h=>h.adj??"—"]]:[],["依据与备注",h=>h.note]]}))}function Si({m:e}){let t={分析方法:st[e.mode]+" · "+et[e.species],基因集库:e.library.name+" "+e.library.version,来源:e.library.source,标识符版本:e.idSnapshot,背景定义:e.backgroundType+" · N = "+e.N,集合大小:e.minSize+" – "+e.maxSize+"（与背景或排名求交后）",多重检验:"对本轮 "+e.tested+" 项统一做 Benjamini–Hochberg 校正，阈值 "+e.alpha,数据来源:e.inputName,"数据库 SHA-256":e.library.sha256,...e.parameters};return o.default.createElement("section",{className:"pl-card pl-pad pl-methods"},o.default.createElement("h2",null,"分析记录"),o.default.createElement("p",null,e.mode==="gsea"?"按分数降序，使用基因集置换得到同号经验 P 值，加一修正后统一做 BH 校正。这里的 BH 校正 P 值与经典 GSEA 软件给出的汇总 FDR 估计不同。":"单侧超几何检验计算观察到当前命中数或更多的概率。富集倍数等于命中比例除以背景比例。所有符合大小条件的集合均参与校正，包括零命中项。"),o.default.createElement("dl",null,Object.entries(t).filter(([,s])=>s!==""&&s!=null).map(([s,i])=>o.default.createElement(o.default.Fragment,{key:s},o.default.createElement("dt",null,s),o.default.createElement("dd",null,i)))),e.library.id.startsWith("go-")&&o.default.createElement("p",null,"© Gene Ontology Consortium · CC BY 4.0 · DOI ",e.library.doi,"。按 is_a 和 part_of 关系累积祖先注释。"),o.default.createElement("p",null,"通路间可能共享大量基因。富集反映统计关联，仅凭这些结果无法判断通路激活、抑制或因果关系。"))}function Ei({row:e,m:t,onTrace:s,rows:i,pick:n}){let a=t.mode==="gsea",l=Be(t.library,e.id),r=(0,o.useMemo)(()=>Ve(i,e),[i,e]),[p,f]=(0,o.useState)(!1);return o.default.createElement("div",{className:"pl-evidence"},o.default.createElement("div",{className:"pl-row pl-wrap"},o.default.createElement("div",{className:"pl-name"},o.default.createElement("h3",null,e.name),l?o.default.createElement("a",{target:"_blank",rel:"noopener noreferrer",referrerPolicy:"no-referrer",href:l},e.id,o.default.createElement(M,{name:"link",size:12})):o.default.createElement("small",null,e.id)),o.default.createElement("span",{className:e.q<=t.alpha?"pl-yes":"pl-no"},e.q<=t.alpha?"显著":"未达阈值"," · BH ",P(e.q))),o.default.createElement("div",{className:"pl-stats"},(a?[["NES",P(e.nes)],["ES",P(e.es)],["集合大小",e.size],["同号置换",e.sameSign],["P",P(e.p)]]:[["命中比",e.hits+" / "+t.n],["背景比",e.size+" / "+t.N],["富集倍数",P(e.fold)],["期望命中",P(e.expected)],["P",P(e.p)]]).map(([h,x])=>o.default.createElement("span",{key:h},h," ",o.default.createElement("b",null,x))),a&&o.default.createElement("button",{className:"pl-link",onClick:s},"查看曲线",o.default.createElement(M,{name:"forward",size:13}))),o.default.createElement("div",{className:"pl-genes"},o.default.createElement("strong",null,a?"核心基因":"命中基因"," · ",e.hits)," ",e.genes.slice(0,p?500:14).map(h=>o.default.createElement("span",{className:"pl-chip",key:h},h)),e.hits>14&&o.default.createElement("button",{className:"pl-link",onClick:()=>f(!p)},p?"收起":"展开 "+Math.min(500,e.hits)+" 个")),r.length>0&&o.default.createElement("details",{className:"pl-related"},o.default.createElement("summary",null,"相似条目 ",o.default.createElement(M,{name:"down",size:14})),o.default.createElement("small",null,"按当前筛选结果中",a?"同向核心":"命中","基因的交集数除以并集数排序。相似度只用于比较。"),r.map(({item:h,score:x})=>o.default.createElement("button",{key:h.id,onClick:()=>n(h)},o.default.createElement("span",null,h.name),o.default.createElement("b",null,(x*100).toFixed(1),"%")))))}function Qe({result:e,demo:t,report:s,busy:i,error:n}){let{meta:a,rows:l,ranked:r}=e,[p,f]=(0,o.useState)("overview"),[h,x]=(0,o.useState)("bubble"),[b,A]=(0,o.useState)(10),[v,C]=(0,o.useState)(""),[F,S]=(0,o.useState)("hits"),[D,W]=(0,o.useState)("q"),[g,m]=(0,o.useState)(""),[y,k]=(0,o.useState)("all"),_=(0,o.useRef)(null),O=(0,o.useMemo)(()=>{let w=v.toLowerCase().trim(),Q=l.filter(U=>(F==="all"||U.hits>0)&&(F!=="sig"||U.q<=a.alpha)&&(y==="all"||U.direction===y)&&(!w||U.name.toLowerCase().includes(w)||U.id.toLowerCase().includes(w)||U.genes.some(nt=>nt.toLowerCase().includes(w))));return D==="effect"&&Q.sort((U,nt)=>r?Math.abs(nt.nes||0)-Math.abs(U.nes||0):nt.fold-U.fold),D==="hits"&&Q.sort((U,nt)=>nt.hits-U.hits),Q},[v,F,D,y,l]),[G,j]=(0,o.useState)(!1),{retained:V,skipped:wt}=(0,o.useMemo)(()=>We(O,b,G),[O,b,G]),q=O.find(w=>w.id===g)||V[0];function Ct(w){m(w.id),p==="table"&&f("overview")}let se=q&&q.hits&&!V.includes(q)?[...V.slice(0,b-1),q]:V,ts=t?"示例数据":"本次结果",_t=!!se.length,es="PathwayLens-"+a.mode+"-"+a.library.id,ss=[["条目",w=>o.default.createElement("button",{className:"pl-table-link",onClick:()=>Ct(w)},w.name,o.default.createElement("small",null,w.id))],["集合大小",w=>w.size],[r?"核心数":"命中数",w=>w.hits],...r?[["ES",w=>P(w.es)],["NES",w=>P(w.nes)]]:[["富集倍数",w=>P(w.fold)]],["P",w=>P(w.p)],["BH 校正 P",w=>o.default.createElement("b",{className:w.q<=a.alpha?"pl-good":""},P(w.q))]];return o.default.createElement(o.default.Fragment,null,o.default.createElement("div",{className:"pl-row pl-wrap pl-context"},o.default.createElement("div",{className:"pl-line pl-wrap"},o.default.createElement("span",{className:"pl-kind "+(t?"pl-demo":"")},ts),o.default.createElement("b",null,et[a.species]," · ",a.library.name),o.default.createElement("span",null,st[a.mode],"　/　",a.minSize,"–",a.maxSize," 个基因")),o.default.createElement("button",{className:"pl-xlsx",disabled:!!i,onClick:()=>s("xlsx")},o.default.createElement(M,{name:"save"}),"导出 Excel")),o.default.createElement(Ai,{m:a,onAudit:()=>f("audit")}),o.default.createElement("nav",{className:"pl-nav"},Object.entries({overview:"富集图",table:"结果表",audit:"输入核对",methods:"分析记录"}).map(([w,Q])=>o.default.createElement("button",{"aria-pressed":w===p,key:w,onClick:()=>f(w)},Q))),p==="audit"?o.default.createElement(Ni,{result:e}):p==="methods"?o.default.createElement(Si,{m:a}):o.default.createElement("section",{className:"pl-card pl-out"},o.default.createElement("div",{className:"pl-row pl-wrap pl-tools"},o.default.createElement("label",{className:"pl-search"},o.default.createElement(M,{name:"search"}),o.default.createElement("input",{value:v,onChange:w=>C(w.target.value),placeholder:"搜索条目、ID 或基因","aria-label":"搜索结果"})),o.default.createElement("div",{className:"pl-line pl-wrap"},r&&o.default.createElement("select",{value:y,onChange:w=>k(w.target.value),"aria-label":"富集方向"},o.default.createElement("option",{value:"all"},"双向"),o.default.createElement("option",{value:"positive"},"正向"),o.default.createElement("option",{value:"negative"},"负向")),o.default.createElement("select",{value:F,onChange:w=>S(w.target.value),"aria-label":"条目范围"},o.default.createElement("option",{value:"hits"},"有命中"),o.default.createElement("option",{value:"sig"},"仅显著"),o.default.createElement("option",{value:"all"},"全部检验")),o.default.createElement("select",{value:D,onChange:w=>W(w.target.value),"aria-label":"排序"},o.default.createElement("option",{value:"q"},"按 BH ↑"),o.default.createElement("option",{value:"effect"},r?"按 |NES| ↓":"按倍数 ↓"),o.default.createElement("option",{value:"hits"},"按数量 ↓")),p==="overview"?o.default.createElement("select",{"aria-label":"显示条数",onChange:w=>A(+w.target.value),value:b},[5,10,15,20,30].map(w=>o.default.createElement("option",{value:w,key:w},"Top ",w))):o.default.createElement("button",{className:"pl-btn",disabled:!!i||!O.length,onClick:()=>s("csv",O)},o.default.createElement(M,{name:"save"}),"筛选 CSV"))),p==="table"?o.default.createElement(Ke,{key:F+v+D+y,items:O,columns:ss,onPick:Ct,selected:q}):o.default.createElement(o.default.Fragment,null,o.default.createElement("div",{className:"pl-row pl-wrap pl-plotbar"},o.default.createElement(bt,{label:"图形",map:{bubble:"气泡图",bar:"条形图",matrix:"基因矩阵",...r?{trace:"富集曲线"}:{}},value:h,change:x}),o.default.createElement("div",{className:"pl-line"},["svg","png"].map(w=>o.default.createElement("button",{key:w,className:"pl-link",disabled:!_t,onClick:()=>yi(_.current?.querySelector("svg"),w,es+"-"+h).catch(Q=>n(Q.message))},o.default.createElement(M,{name:"save",size:13}),w.toUpperCase())))),_t?o.default.createElement("div",{className:"pl-plot",ref:_},o.default.createElement(Ue,{kind:h,rows:se,meta:a,ranked:r,selected:q,onPick:Ct})):o.default.createElement("div",{className:"pl-nothing"},a.tested?F==="sig"?"当前筛选下没有显著条目。":"没有符合筛选的命中项。":"没有集合通过大小筛选。请核对背景和集合范围。"),_t&&o.default.createElement("div",{className:"pl-hint"},o.default.createElement("div",{className:"pl-row pl-wrap"},o.default.createElement("span",null,h==="trace"?"曲线由完整排名计算。":"点击条目查看详情。图中不显示零命中项。",q&&!V.includes(q)&&q.hits>0?"已在图中保留所选条目。":""),h!=="trace"&&o.default.createElement("label",{className:"pl-line"},o.default.createElement("input",{type:"checkbox",checked:G,onChange:w=>{j(w.target.checked),m("")}}),"精简相似条目")),G&&h!=="trace"&&o.default.createElement("div",null,"按排序跳过与已选",r?"同向核心":"命中","基因 Jaccard 相似度 ≥ 70% 的条目。本图跳过"," ",wt," 项，检验和校正保持不变。")),q&&o.default.createElement(Ei,{key:q.id,row:q,m:a,rows:O,pick:Ct,onTrace:()=>x("trace")}))),a.warnings.length>0&&o.default.createElement("div",{className:"pl-notes"},o.default.createElement("b",null,"解读提示"),a.warnings.map((w,Q)=>o.default.createElement("p",{key:Q},w))))}var Ye=`.pl-app {
  --ink: #173449;
  --quiet: #5f7282;
  --green: #08796e;
  --border: #dae4e8;
  --light: #f3f7f8;
  position: relative;
  height: 100%;
  width: 100%;
  min-width: 0;
  overflow: auto;
  background: #f3f6f8;
  color: var(--ink);
  container: pl / inline-size;
  isolation: isolate;
  color-scheme: light;
  font:
    14px/1.52 'Segoe UI',
    'Microsoft YaHei UI',
    'PingFang SC',
    sans-serif;
  text-align: left;
  font-variant-numeric: tabular-nums;
}
.pl-app * {
  box-sizing: border-box;
}
.pl-app :where(h1, h2, h3, p, dl, dd) {
  margin: 0;
  padding: 0;
}
.pl-app button,
.pl-app input,
.pl-app select,
.pl-app textarea {
  color: inherit;
  font: inherit;
  letter-spacing: normal;
  border: 0;
  background: transparent;
  padding: 0;
  outline-offset: 2px;
  margin: 0;
  box-shadow: none;
  text-transform: none;
  line-height: 1.45;
  min-width: 0;
  border-radius: 0;
}
.pl-app :focus-visible {
  outline: 2px solid #199c95;
  outline-offset: 2px;
}
.pl-app svg {
  flex: none;
}
.pl-app button,
.pl-app a,
.pl-app summary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  cursor: pointer;
  text-decoration: none;
  font-weight: 500;
  white-space: nowrap;
}
.pl-app button:disabled {
  opacity: 0.45;
  cursor: default;
}
.pl-app h2 {
  font-size: 16px;
  font-weight: 650;
  line-height: 1.5;
}
.pl-app h3 {
  font-size: 15px;
  font-weight: 650;
  line-height: 1.4;
}
.pl-app b,
.pl-app strong {
  font-weight: 600;
}
.pl-app small,
.pl-muted,
.pl-app button.pl-muted {
  color: var(--quiet);
  font-size: 12px;
  line-height: 1.6;
}
.pl-app small {
  display: block;
}
.pl-app .pl-link,
.pl-app a {
  color: var(--green);
  font-size: 12.5px;
  font-weight: 600;
}
.pl-app button:is(.pl-link, .pl-muted):hover,
.pl-app a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.pl-line,
.pl-row,
.pl-stats,
.pl-nav {
  display: flex;
  align-items: center;
  gap: 9px;
}
.pl-row {
  justify-content: space-between;
}
.pl-line i {
  background: #d9e3e6;
  width: 1px;
  height: 13px;
  display: block;
}
.pl-wrap,
.pl-stats {
  flex-wrap: wrap;
}
.pl-shell {
  max-width: 1510px;
  margin: auto;
  padding: 0 clamp(14px, 2.1cqw, 34px) 32px;
}
.pl-header {
  height: 78px;
}
.pl-brand {
  gap: 11px;
}
.pl-brand h1 {
  font-family: 'Segoe UI', sans-serif;
  font-weight: 700;
  letter-spacing: -0.9px;
  line-height: 1;
  font-size: 25px;
}
.pl-brand h1 span {
  color: var(--green);
}
.pl-brand b {
  font-size: 16px;
}
.pl-brand i {
  height: 22px;
  margin: 0 4px;
  background: #ccd9dd;
}
.pl-local {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #446e6d;
  font-size: 12px;
  margin-right: 8px;
}
.pl-local em {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #20a47e;
  box-shadow: 0 0 0 3px #1c9c7814;
}
.pl-app :is(.pl-btn, .pl-primary, .pl-xlsx, .pl-icon) {
  height: 34px;
  padding: 0 12px;
  border-radius: 7px;
  border: 1px solid #d3dfe4;
  background: #fff;
  font-size: 13px;
  gap: 7px;
  font-weight: 550;
}
.pl-app .pl-icon {
  width: 30px;
  height: 30px;
  padding: 0;
}
.pl-app :is(.pl-btn, .pl-icon):hover {
  color: #076f65;
  border-color: #70afa9;
  background: #f3fcfa;
}
.pl-app .pl-primary,
.pl-app .pl-xlsx {
  color: white;
  background: var(--green);
  border-color: var(--green);
}
.pl-app .pl-primary:hover,
.pl-app .pl-xlsx:hover {
  background: #00675f;
}
.pl-main {
  display: grid;
  grid-template-columns: clamp(284px, 25cqw, 346px) minmax(0, 1fr);
  align-items: start;
  gap: clamp(14px, 1.5cqw, 25px);
}
.pl-card {
  border: 1px solid var(--border);
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 2px 4px #233a4704;
  min-width: 0;
}
.pl-controls {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 17px;
}
.pl-switch {
  display: flex;
  gap: 3px;
  background: #edf2f4;
  border-radius: 8px;
  padding: 3px;
  align-items: center;
  min-width: 0;
}
.pl-app .pl-switch button {
  flex: 1;
  padding: 6px 10px;
  border: 1px solid transparent;
  color: var(--quiet);
  font-size: 13px;
  border-radius: 6px;
  line-height: 1.35;
}
.pl-app .pl-switch button[aria-pressed='true'] {
  background: white;
  color: #076f65;
  font-weight: 650;
  box-shadow: 0 1px 3px #19486119;
  border-color: #dce6eb;
}
.pl-app .pl-switch button:hover {
  color: #01594d;
}
.pl-split {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 10px;
}
.pl-split.pl-species {
  grid-template-columns: minmax(0, 0.76fr) minmax(0, 1.3fr);
}
.pl-controls :is(label, .pl-input b) {
  min-width: 0;
  font-size: 13px;
  font-weight: 600;
}
.pl-controls label {
  display: flex;
  flex-direction: column;
  gap: 7px;
  align-items: stretch;
}
.pl-app :is(select, input, textarea) {
  border: 1px solid #cfdbdf;
  background: white;
  color: var(--ink);
  padding: 7px 9px;
  font-size: 13px;
  font-weight: 400;
  border-radius: 7px;
  max-width: 100%;
  height: 36px;
  outline-offset: 1px;
}
.pl-app select {
  cursor: pointer;
  padding-right: 4px;
  appearance: auto;
}
.pl-controls :is(select, input, textarea) {
  width: 100%;
}
.pl-app :is(select, input, textarea):focus {
  outline: 1px solid #149784;
  border-color: #149784;
}
.pl-app textarea {
  height: 144px;
  display: block;
  resize: vertical;
  min-height: 80px;
  white-space: pre-wrap;
  font-family: Consolas, 'SFMono-Regular', monospace;
  font-size: 13px;
  padding: 10px 11px;
  line-height: 1.72;
  background: #fbfcfd;
  overflow: auto;
}
.pl-app input::placeholder,
.pl-app textarea::placeholder {
  color: #748794;
}
.pl-controls small {
  margin-top: 6px;
}
.pl-controls .pl-lib {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: -10px;
}
.pl-input .pl-row {
  margin-bottom: 7px;
}
.pl-file {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px;
  background: #ecf7f4;
  color: #12645e;
  border-radius: 8px;
  font-size: 13px;
}
.pl-file span {
  flex: 1;
  overflow-wrap: anywhere;
}
.pl-app summary {
  font-size: 13px;
  width: 100%;
  justify-content: flex-start;
  gap: 7px;
}
.pl-app summary::marker,
.pl-app summary::-webkit-details-marker {
  display: none;
}
.pl-app summary svg:last-child {
  margin-left: auto;
}
.pl-app details {
  padding-top: 15px;
  border-top: 1px solid #e6ecef;
}
.pl-app details[open] summary svg:last-child {
  transform: rotate(180deg);
}
.pl-app details .pl-split,
.pl-app details .pl-link {
  margin-top: 11px;
}
.pl-app .pl-run {
  width: 100%;
  height: 42px;
  font-size: 14px;
}
.pl-results {
  min-width: 0;
  display: flex;
  flex-direction: column;
  scroll-margin-top: 10px;
}
.pl-context {
  min-height: 35px;
  font-size: 13px;
  color: var(--quiet);
  margin: 0 0 12px;
}
.pl-context b {
  font-size: 15px;
  color: var(--ink);
}
.pl-kind,
.pl-yes,
.pl-no {
  display: inline-flex;
  align-items: center;
  line-height: 1.5;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  padding: 3px 8px;
  color: #057163;
  background: #e0f3ed;
}
.pl-kind.pl-demo {
  background: #e0ebf8;
  color: #356280;
}
.pl-no {
  background: #edf2f5;
  color: #526374;
}
.pl-summary {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding: 15px 0;
}
.pl-summary > div {
  padding: 1px clamp(12px, 1.7cqw, 26px);
  border-left: 1px solid #e1e8eb;
}
.pl-summary > div:first-child {
  border-left: 0;
}
.pl-summary > div:last-child strong {
  color: var(--green);
}
.pl-summary .pl-line {
  font-size: 13px;
  color: var(--quiet);
  gap: 8px;
  line-height: 18px;
  align-items: center;
  margin-bottom: 4px;
}
.pl-summary .pl-line button {
  line-height: 16px;
  font-size: 12px;
  gap: 0;
}
.pl-summary strong {
  font-size: clamp(22px, 2.3cqw, 30px);
  font-weight: 650;
  letter-spacing: -0.8px;
  line-height: 1.23;
}
.pl-summary small {
  display: inline-block;
  margin-left: 7px;
}
.pl-nav {
  gap: 26px;
  margin: 6px 0 12px;
  border-bottom: 1px solid #d8e3e8;
}
.pl-app .pl-nav button {
  padding: 11px 2px 10px;
  border-bottom: 2px solid transparent;
  color: var(--quiet);
  font-size: 14px;
}
.pl-app .pl-nav button[aria-pressed='true'] {
  font-weight: 650;
  color: var(--green);
  border-bottom-color: var(--green);
}
.pl-app .pl-nav button:hover {
  color: var(--green);
}
.pl-out {
  overflow: hidden;
}
.pl-tools,
.pl-pad {
  padding: 16px 18px;
}
.pl-tools {
  border-bottom: 1px solid #e8eef0;
}
.pl-tools select,
.pl-tools .pl-btn {
  height: 33px;
  font-size: 12.5px;
}
.pl-tools .pl-line {
  gap: 6px;
}
.pl-tools .pl-search {
  min-width: 130px;
  flex: 1;
  max-width: 330px;
  position: relative;
  display: flex;
  align-items: center;
}
.pl-search svg {
  position: absolute;
  left: 9px;
  color: var(--quiet);
}
.pl-search input {
  width: 100%;
  padding-left: 31px;
  height: 33px;
  font-size: 13px;
}
.pl-plotbar {
  margin: 14px 18px 4px;
}
.pl-plotbar > .pl-line {
  gap: 14px;
}
.pl-plot {
  width: 100%;
  overflow-x: auto;
  padding: 0 10px;
}
.pl-plot .pl-figure {
  display: block;
  width: 100%;
  min-width: 630px;
  max-width: 990px;
  height: auto;
  margin: auto;
}
.pl-hit {
  cursor: pointer;
}
.pl-hit:hover .pl-band,
.pl-hit:focus-visible .pl-band {
  fill: #e3f2f1;
  fill-opacity: 0.85;
}
.pl-hint {
  font-size: 12px;
  color: var(--quiet);
  margin: 6px 20px 12px;
}
.pl-evidence {
  border-top: 1px solid var(--border);
  background: #f8fbfb;
  padding: 15px 20px 17px;
}
.pl-name {
  flex: 1;
  min-width: 180px;
  overflow-wrap: anywhere;
}
.pl-name h3 {
  display: inline;
  margin-right: 10px;
}
.pl-name a {
  display: inline-flex;
  overflow-wrap: anywhere;
}
.pl-stats {
  font-size: 13px;
  gap: 6px 18px;
  color: var(--quiet);
  margin: 10px 0;
}
.pl-stats b {
  color: var(--ink);
  margin-left: 3px;
}
.pl-genes {
  max-height: 180px;
  overflow: auto;
  font-size: 13px;
}
.pl-genes strong {
  margin-right: 7px;
}
.pl-chip {
  display: inline-block;
  overflow-wrap: anywhere;
  max-width: 100%;
  margin: 2px 5px 2px 0;
  border-radius: 4px;
  background: #e7eff2;
  font:
    12px/1.55 Consolas,
    'Microsoft YaHei',
    monospace;
  padding: 2px 6px;
  color: #29516a;
}
.pl-notes {
  font-size: 12.5px;
  color: var(--quiet);
  margin: 14px 3px 0;
}
.pl-notes b {
  color: #455f74;
}
.pl-notes p {
  margin: 4px 0;
}
.pl-app .pl-hint input[type='checkbox'] {
  width: 14px;
  height: 14px;
  appearance: auto;
  accent-color: var(--green);
  cursor: pointer;
}
.pl-app .pl-hint label {
  cursor: pointer;
  font-size: 12px;
}
.pl-app .pl-related {
  margin-top: 14px;
  padding-top: 10px;
}
.pl-related small {
  padding: 7px 0;
}
.pl-app .pl-related button {
  display: flex;
  justify-content: space-between;
  text-align: left;
  white-space: normal;
  overflow-wrap: anywhere;
  width: 100%;
  font-size: 13px;
  padding: 7px 4px;
  color: var(--green);
}
.pl-related button:hover {
  background: #ebf4f2;
}
.pl-app table {
  border-collapse: collapse;
  width: 100%;
  text-align: left;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}
.pl-app td,
.pl-app th {
  padding: 11px 13px;
  vertical-align: middle;
  border-bottom: 1px solid #e7edef;
  overflow-wrap: anywhere;
  line-height: 1.45;
}
.pl-app th {
  background: #f3f7f8;
  color: #4d6677;
  white-space: nowrap;
  font-weight: 600;
}
.pl-scroll {
  max-width: 100%;
  overflow-x: auto;
}
.pl-scroll table {
  min-width: 590px;
}
.pl-out td:not(:first-child) {
  white-space: nowrap;
}
.pl-click,
.pl-active {
  cursor: pointer;
}
.pl-scroll .pl-active,
.pl-scroll .pl-click:hover {
  background: #eff9f6;
}
.pl-app .pl-table-link {
  display: block;
  text-align: left;
  white-space: normal;
  min-width: 128px;
  overflow-wrap: anywhere;
}
.pl-table-link small {
  margin-top: 2px;
}
.pl-good {
  color: var(--green);
}
.pl-pager {
  padding: 10px 15px;
  font-size: 12px;
}
.pl-qa-info {
  margin: 16px 0;
}
.pl-methods p,
.pl-help p {
  font-size: 14px;
  margin: 12px 0;
  line-height: 1.8;
  color: #375366;
}
.pl-methods dl {
  display: grid;
  grid-template-columns: minmax(120px, 1fr) 3fr;
  font-size: 13px;
  align-items: stretch;
}
.pl-methods dt,
.pl-methods dd {
  border-top: 1px solid #e4ebee;
  padding: 9px 10px;
  overflow-wrap: anywhere;
}
.pl-methods dt {
  background: #f6f9fa;
  color: #526676;
}
.pl-error,
.pl-progress {
  border: 1px solid #f4d6bf;
  background: #fff4e9;
  color: #994616;
  border-radius: 10px;
  padding: 13px 16px;
  margin-bottom: 14px;
  overflow-wrap: anywhere;
}
.pl-progress {
  border-color: #cde5e1;
  background: #effaf8;
  color: var(--green);
  display: flex;
  align-items: center;
  gap: 10px;
}
.pl-progress span {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid #67bfb6;
  border-top-color: transparent;
  animation: pl-spin 0.8s linear infinite;
}
@keyframes pl-spin {
  to {
    transform: rotate(360deg);
  }
}
.pl-nothing,
.pl-empty {
  padding: 52px 18px;
  text-align: center;
  color: #4d6876;
}
.pl-empty {
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 15px;
  justify-content: center;
  min-height: 425px;
}
.pl-shade {
  position: fixed;
  inset: 0;
  background: #142d4266;
  display: grid;
  place-items: center;
  z-index: 999;
  padding: 14px;
}
.pl-help {
  border-radius: 14px;
  background: white;
  padding: 22px 25px;
  overflow: auto;
  max-height: 85vh;
  width: min(680px, 100%);
  min-width: 0;
  box-shadow: 0 12px 50px #142d4233;
}
.pl-help h3 {
  margin: 20px 0 12px;
}
@container pl (max-width:1080px) {
  .pl-summary small {
    display: block;
    margin: 1px 0 0;
  }
  .pl-controls {
    padding: 15px;
  }
  .pl-controls .pl-switch button {
    padding: 6px;
  }
  .pl-tools,
  .pl-pad {
    padding: 13px;
  }
  .pl-plotbar {
    margin: 12px 13px 5px;
  }
  .pl-tools .pl-line {
    flex-wrap: wrap;
  }
  .pl-app .pl-switch button {
    padding: 6px 7px;
  }
  .pl-summary > div {
    padding: 0 12px;
  }
  .pl-plot .pl-figure {
    min-width: 570px;
  }
  .pl-brand h1 {
    font-size: 23px;
  }
}
@container pl (max-width:830px) {
  .pl-main {
    display: flex;
    flex-direction: column;
    align-items: stretch;
  }
  .pl-controls {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: start;
    gap: 13px;
  }
  .pl-controls > :is(.pl-row, .pl-switch, .pl-species, .pl-lib, details, .pl-run) {
    grid-column: 1/-1;
  }
  .pl-controls textarea {
    height: 110px;
  }
  .pl-controls > div:has(.pl-input) {
    grid-column: 1/-1;
  }
  .pl-summary small {
    display: inline;
    margin-left: 6px;
  }
  .pl-header {
    height: 66px;
  }
  .pl-local {
    display: none;
  }
  .pl-brand b {
    font-size: 14px;
  }
}
@container pl (max-width:600px) {
  .pl-shell {
    padding: 0 10px 24px;
  }
  .pl-header .pl-brand b,
  .pl-header .pl-brand i {
    display: none;
  }
  .pl-header .pl-brand {
    gap: 6px;
  }
  .pl-header img {
    width: 30px;
    height: 30px;
  }
  .pl-brand h1 {
    font-size: 20px;
  }
  .pl-controls {
    display: flex;
    align-items: stretch;
  }
  .pl-header .pl-btn {
    font-size: 12px;
    padding: 0 8px;
  }
  .pl-summary {
    grid-template-columns: 1fr 1fr;
    row-gap: 14px;
    padding: 13px 0;
  }
  .pl-summary > div:nth-child(3) {
    border: 0;
  }
  .pl-summary small {
    display: block;
    margin: 0;
  }
  .pl-nav {
    justify-content: space-between;
    gap: 3px;
  }
  .pl-app .pl-nav button {
    font-size: 13px;
  }
  .pl-app .pl-switch button {
    font-size: 12px;
    padding: 6px 7px;
  }
  .pl-main .pl-search {
    flex: 1 0 100%;
    max-width: none;
  }
  .pl-help {
    padding: 16px;
  }
  .pl-help td,
  .pl-help th {
    font-size: 11px;
    padding: 7px 3px;
  }
  .pl-context > div {
    gap: 5px;
  }
  .pl-plot {
    padding: 0 4px;
  }
  .pl-plotbar > .pl-line {
    margin-left: auto;
  }
}
`;var Ze='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" fill="none">%0A  <defs><linearGradient id="o" x1="15" y1="0" x2="89" y2="93" gradientUnits="userSpaceOnUse"><stop stop-color="%23165575"/><stop offset="1" stop-color="%23063341"/></linearGradient></defs>%0A  <rect x="1" y="1" width="94" height="94" rx="25" fill="url(%23o)"/>%0A  <path d="M20 60 37 37 60 45 73 22M37 37 27 19M60 45 48 68" stroke="%2362DCBF" stroke-width="4.5" stroke-linejoin="round"/>%0A  <path d="M60 63 77 80" stroke="%23F1F8FF" stroke-width="9" stroke-linecap="round"/>%0A  <circle cx="44" cy="45" r="26" stroke="white" stroke-width="5"/>%0A  <g fill="%2364E6C2"><circle cx="20" cy="60" r="5"/><circle cx="37" cy="37" r="6.5"/><circle cx="27" cy="19" r="5"/><circle cx="48" cy="68" r="5"/><circle cx="73" cy="22" r="5.5"/></g><circle cx="60" cy="45" r="7" fill="%23FFC27A"/>%0A</svg>%0A';function Fi({close:e}){return d.default.createElement("div",{className:"pl-shade",onClick:e},d.default.createElement("section",{className:"pl-help",role:"dialog","aria-label":"操作与方法",onClick:t=>t.stopPropagation()},d.default.createElement("div",{className:"pl-line pl-row"},d.default.createElement("h2",null,"PathwayLens · 0.1.0"),d.default.createElement("button",{className:"pl-icon","aria-label":"关闭",autoFocus:!0,onClick:e},d.default.createElement(M,{name:"cross"}))),d.default.createElement("p",null,"示例是人为构造的基因列表和分数，仅用于演示。点「清空」后粘贴自己的基因，或导入本机表格。多列表格请保留表头。输入和计算结果在当前面板的内存中，关闭 DSH 前请导出。"),d.default.createElement("h3",null,"如何选方法"),d.default.createElement("p",null,d.default.createElement("b",null,"基因列表"),"　单侧超几何 ORA。已筛选的候选基因放在输入框，全部可测基因另放在背景中。默认使用该库所有成员的并集。列表重复项按标准符号去重。"),d.default.createElement("p",null,d.default.createElement("b",null,"差异表"),"　导入含 gene、log2FoldChange、padj 的完整差异表。缺失 padj 的行排除。上调和下调可分别分析，每次独立校正。若表格经过显著性筛选，请改用基因列表并另附背景。"),d.default.createElement("p",null,d.default.createElement("b",null,"预排序"),"　输入 gene 和 score 两列。使用全部通过质控的基因，按分数降序。NES 的符号表示靠近排名的哪一端。置换同大小基因集，同号经验 P 值经加一修正后进行 BH 校正。权重 0 为等权，1 为按绝对分数加权。与经典 GSEA 汇总 FDR 定义不同。"),d.default.createElement("p",null,d.default.createElement("b",null,"结果"),"　BH 校正包含全部达到大小条件的集合。Top、搜索和图形切换只影响展示。点击条目查看成员。气泡大小代表命中或核心基因数，颜色代表校正后显著性。矩阵是成员关系，不表示表达水平。"),d.default.createElement("h3",null,"10 个离线库 · 2 个物种"),d.default.createElement("table",null,d.default.createElement("thead",null,d.default.createElement("tr",null,d.default.createElement("th",null,"来源"),d.default.createElement("th",null,"版本"),d.default.createElement("th",null,"人"),d.default.createElement("th",null,"小鼠"))),d.default.createElement("tbody",null,J.filter(t=>t.species==="human").map(t=>d.default.createElement("tr",{key:t.id},d.default.createElement("td",null,t.name),d.default.createElement("td",null,t.version),d.default.createElement("td",null,t.terms),d.default.createElement("td",null,J.find(s=>s.species==="mouse"&&t.name===s.name).terms))))),d.default.createElement("p",null,"单次选择一个库。自定义物种需导入 GMT，每行依次是集合 ID、说明和基因标识符，使用制表符分隔。编号精确匹配，区分大小写。内置库使用 HGNC / MGI，优先现行符号，再匹配稳定编号与唯一别名。歧义项排除，不跨物种推断。"),d.default.createElement("p",null,"基因表 ≤12 MiB，GMT ≤24 MiB。输入上限 10 万行。CSV、TSV 和文本请用 UTF-8。XLSX 默认首表，公式和日期单元格需先核对。表格导出包含完整记录，PNG 和 SVG 保存当前视图。"),d.default.createElement("small",null,"GO © Gene Ontology Consortium 2026-08-05 · DOI 10.5281/zenodo.21844811。小鼠标识来自 Mouse Genome Informatics, The Jackson Laboratory。GO、MGI 数据按 CC BY 4.0 使用，经筛选和合并。Reactome、WikiPathways 与 HGNC 按 CC0 使用。详见 DATA.md。仅用于科研。")))}function Je({store:e,load:t}){let[s,i]=(0,d.useState)(()=>e.job||ct()),[n,a]=(0,d.useState)(e.completed),[l,r]=(0,d.useState)(""),[p,f]=(0,d.useState)(""),[h,x]=(0,d.useState)(!1),b=(0,d.useRef)(null),A=(0,d.useRef)(null),v=s===n?.job?n.result:null;function C(){let g=b.current;b.current=null,g?.worker?.terminate(),r("")}function F(g,m=!1){C(),f("");let y={...g,demo:m};e.job=y,i(y),m&&D(y)}async function S(g,m,y){C();let k={};b.current=k,r(g),f("");try{let G=function(j){if(b.current===k){if(C(),j.error)return f(j.error);try{y(j)}catch(V){f(V.message)}}};if(g==="run"){let j=m.job.opts.library,V={};j!=="custom"&&await Promise.all(["identities",j].map(async wt=>{V[wt]=await t(wt)})),m.packed=V}if(b.current!==k)return;let _=URL.createObjectURL(new Blob([`(()=>{var xi=Object.create;var ts=Object.defineProperty;var wi=Object.getOwnPropertyDescriptor;var bi=Object.getOwnPropertyNames;var yi=Object.getPrototypeOf,Ci=Object.prototype.hasOwnProperty;var Vt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(s){throw t=0,s}};var Fi=(e,t,s,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of bi(t))!Ci.call(e,n)&&n!==s&&ts(e,n,{get:()=>t[n],enumerable:!(i=wi(t,n))||i.enumerable});return e};var Ai=(e,t,s)=>(s=e!=null?xi(yi(e)):{},Fi(t||!e||!e.__esModule?ts(s,"default",{value:e,enumerable:!0}):s,e));var bs=Vt(L=>{"use strict";/**
 * Character classes and associated utilities for the 5th edition of XML 1.0.
 *
 * @author Louis-Dominique Dubeau
 * @license MIT
 * @copyright Louis-Dominique Dubeau
 */Object.defineProperty(L,"__esModule",{value:!0});L.CHAR=\`	
\\r -퟿-�𐀀-􏿿\`;L.S=\` 	\\r
\`;L.NAME_START_CHAR=":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";L.NAME_CHAR="-"+L.NAME_START_CHAR+".0-9·̀-ͯ‿-⁀";L.CHAR_RE=new RegExp("^["+L.CHAR+"]$","u");L.S_RE=new RegExp("^["+L.S+"]+$","u");L.NAME_START_CHAR_RE=new RegExp("^["+L.NAME_START_CHAR+"]$","u");L.NAME_CHAR_RE=new RegExp("^["+L.NAME_CHAR+"]$","u");L.NAME_RE=new RegExp("^["+L.NAME_START_CHAR+"]["+L.NAME_CHAR+"]*$","u");L.NMTOKEN_RE=new RegExp("^["+L.NAME_CHAR+"]+$","u");var Fe=9,Ae=10,Se=13,Ee=32;L.S_LIST=[Ee,Ae,Se,Fe];function Ji(e){return e>=Ee&&e<=55295||e===Ae||e===Se||e===Fe||e>=57344&&e<=65533||e>=65536&&e<=1114111}L.isChar=Ji;function tn(e){return e===Ee||e===Ae||e===Se||e===Fe}L.isS=tn;function ws(e){return e>=65&&e<=90||e>=97&&e<=122||e===58||e===95||e===8204||e===8205||e>=192&&e<=214||e>=216&&e<=246||e>=248&&e<=767||e>=880&&e<=893||e>=895&&e<=8191||e>=8304&&e<=8591||e>=11264&&e<=12271||e>=12289&&e<=55295||e>=63744&&e<=64975||e>=65008&&e<=65533||e>=65536&&e<=983039}L.isNameStartChar=ws;function en(e){return ws(e)||e>=48&&e<=57||e===45||e===46||e===183||e>=768&&e<=879||e>=8255&&e<=8256}L.isNameChar=en});var Es=Vt(M=>{"use strict";/**
 * Character classes and associated utilities for the 2nd edition of XML 1.1.
 *
 * @author Louis-Dominique Dubeau
 * @license MIT
 * @copyright Louis-Dominique Dubeau
 */Object.defineProperty(M,"__esModule",{value:!0});M.CHAR="-퟿-�𐀀-􏿿";M.RESTRICTED_CHAR="-\\b\\v\\f---";M.S=\` 	\\r
\`;M.NAME_START_CHAR=":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";M.NAME_CHAR="-"+M.NAME_START_CHAR+".0-9·̀-ͯ‿-⁀";M.CHAR_RE=new RegExp("^["+M.CHAR+"]$","u");M.RESTRICTED_CHAR_RE=new RegExp("^["+M.RESTRICTED_CHAR+"]$","u");M.S_RE=new RegExp("^["+M.S+"]+$","u");M.NAME_START_CHAR_RE=new RegExp("^["+M.NAME_START_CHAR+"]$","u");M.NAME_CHAR_RE=new RegExp("^["+M.NAME_CHAR+"]$","u");M.NAME_RE=new RegExp("^["+M.NAME_START_CHAR+"]["+M.NAME_CHAR+"]*$","u");M.NMTOKEN_RE=new RegExp("^["+M.NAME_CHAR+"]+$","u");var ys=9,Cs=10,Fs=13,As=32;M.S_LIST=[As,Cs,Fs,ys];function sn(e){return e>=1&&e<=55295||e>=57344&&e<=65533||e>=65536&&e<=1114111}M.isChar=sn;function nn(e){return e>=1&&e<=8||e===11||e===12||e>=14&&e<=31||e>=127&&e<=132||e>=134&&e<=159}M.isRestrictedChar=nn;function rn(e){return e===9||e===10||e===13||e>31&&e<127||e===133||e>159&&e<=55295||e>=57344&&e<=65533||e>=65536&&e<=1114111}M.isCharAndNotRestricted=rn;function on(e){return e===As||e===Cs||e===Fs||e===ys}M.isS=on;function Ss(e){return e>=65&&e<=90||e>=97&&e<=122||e===58||e===95||e===8204||e===8205||e>=192&&e<=214||e>=216&&e<=246||e>=248&&e<=767||e>=880&&e<=893||e>=895&&e<=8191||e>=8304&&e<=8591||e>=11264&&e<=12271||e>=12289&&e<=55295||e>=63744&&e<=64975||e>=65008&&e<=65533||e>=65536&&e<=983039}M.isNameStartChar=Ss;function an(e){return Ss(e)||e>=48&&e<=57||e===45||e===46||e===183||e>=768&&e<=879||e>=8255&&e<=8256}M.isNameChar=an});var Ds=Vt(Y=>{"use strict";/**
 * Character class utilities for XML NS 1.0 edition 3.
 *
 * @author Louis-Dominique Dubeau
 * @license MIT
 * @copyright Louis-Dominique Dubeau
 */Object.defineProperty(Y,"__esModule",{value:!0});Y.NC_NAME_START_CHAR="A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";Y.NC_NAME_CHAR="-"+Y.NC_NAME_START_CHAR+".0-9·̀-ͯ‿-⁀";Y.NC_NAME_START_CHAR_RE=new RegExp("^["+Y.NC_NAME_START_CHAR+"]$","u");Y.NC_NAME_CHAR_RE=new RegExp("^["+Y.NC_NAME_CHAR+"]$","u");Y.NC_NAME_RE=new RegExp("^["+Y.NC_NAME_START_CHAR+"]["+Y.NC_NAME_CHAR+"]*$","u");function Ts(e){return e>=65&&e<=90||e===95||e>=97&&e<=122||e>=192&&e<=214||e>=216&&e<=246||e>=248&&e<=767||e>=880&&e<=893||e>=895&&e<=8191||e>=8204&&e<=8205||e>=8304&&e<=8591||e>=11264&&e<=12271||e>=12289&&e<=55295||e>=63744&&e<=64975||e>=65008&&e<=65533||e>=65536&&e<=983039}Y.isNCNameStartChar=Ts;function ln(e){return Ts(e)||e===45||e===46||e>=48&&e<=57||e===183||e>=768&&e<=879||e>=8255&&e<=8256}Y.isNCNameChar=ln});var Vs=Vt(Et=>{"use strict";Object.defineProperty(Et,"__esModule",{value:!0});Et.SaxesParser=Et.EVENTS=void 0;var Tt=bs(),hn=Es(),He=Ds(),K=Tt.isS,fn=Tt.isChar,Bt=Tt.isNameStartChar,Ns=Tt.isNameChar,Gs=Tt.S_LIST,cn=Tt.NAME_RE,un=hn.isChar,dn=He.isNCNameStartChar,pn=He.isNCNameChar,gn=He.NC_NAME_RE,ie="http://www.w3.org/XML/1998/namespace",St="http://www.w3.org/2000/xmlns/",mn={__proto__:null,xml:ie,xmlns:St},vn={__proto__:null,amp:"&",gt:">",lt:"<",quot:'"',apos:"'"},B=-1,lt=-2,Ms=0,xn=1,Te=2,wn=3,Ct=4,bn=5,yn=6,Cn=7,De=8,Fn=9,An=10,Sn=11,En=12,Q=13,Kt=14,Ne=15,Tn=16,Me=17,Dn=18,Nn=19,Re=20,Mn=21,Rn=22,_n=23,Rs=24,_e=25,Jt=26,_s=27,kn=28,In=29,ks=30,Pn=31,Ln=32,vt=33,zn=34,ke=35,Ot=36,Ie=37,Bn=38,Is=39,Ps=40,On=41,Ls=42,Hn=43,jn=44,Pe=9,nt=10,Le=13,zs=32,Bs=33,Us=34,Ht=38,qs=39,te=45,ee=47,$n=59,gt=60,Ft=61,q=62,V=63,Xs=91,At=93,Os=133,Hs=8232,se=e=>e===Us||e===qs,Ws=[Us,qs],Gn=[...Ws,Xs,q],Un=[...Ws,gt,At],qn=[Ft,V,...Gs],Xn=[...Gs,q,Ht,gt];function Be(e,t,s){switch(t){case"xml":s!==ie&&e.fail(\`xml prefix must be bound to \${ie}.\`);break;case"xmlns":s!==St&&e.fail(\`xmlns prefix must be bound to \${St}.\`);break;default:}switch(s){case St:e.fail(t===""?\`the default namespace may not be set to \${s}.\`:\`may not assign a prefix (even "xmlns") to the URI \${St}.\`);break;case ie:switch(t){case"xml":break;case"":e.fail(\`the default namespace may not be set to \${s}.\`);break;default:e.fail("may not assign the xml namespace to another prefix.")}break;default:}}function Wn(e,t){for(let s of Object.keys(t))Be(e,s,t[s])}var Vn=e=>gn.test(e),Zn=e=>cn.test(e),xt=0,js=1,ze=2;Et.EVENTS=["xmldecl","text","processinginstruction","doctype","comment","opentagstart","attribute","opentag","closetag","cdata","error","end","ready"];var $s={xmldecl:"xmldeclHandler",text:"textHandler",processinginstruction:"piHandler",doctype:"doctypeHandler",comment:"commentHandler",opentagstart:"openTagStartHandler",attribute:"attributeHandler",opentag:"openTagHandler",closetag:"closeTagHandler",cdata:"cdataHandler",error:"errorHandler",end:"endHandler",ready:"readyHandler"},Oe=class{constructor(t){this.opt=t??{},this.fragmentOpt=!!this.opt.fragment;let s=this.xmlnsOpt=!!this.opt.xmlns;if(this.trackPosition=this.opt.position!==!1,this.fileName=this.opt.fileName,s){this.nameStartCheck=dn,this.nameCheck=pn,this.isName=Vn,this.processAttribs=this.processAttribsNS,this.pushAttrib=this.pushAttribNS,this.ns=Object.assign({__proto__:null},mn);let i=this.opt.additionalNamespaces;i!=null&&(Wn(this,i),Object.assign(this.ns,i))}else this.nameStartCheck=Bt,this.nameCheck=Ns,this.isName=Zn,this.processAttribs=this.processAttribsPlain,this.pushAttrib=this.pushAttribPlain;this.stateTable=[this.sBegin,this.sBeginWhitespace,this.sDoctype,this.sDoctypeQuote,this.sDTD,this.sDTDQuoted,this.sDTDOpenWaka,this.sDTDOpenWakaBang,this.sDTDComment,this.sDTDCommentEnding,this.sDTDCommentEnded,this.sDTDPI,this.sDTDPIEnding,this.sText,this.sEntity,this.sOpenWaka,this.sOpenWakaBang,this.sComment,this.sCommentEnding,this.sCommentEnded,this.sCData,this.sCDataEnding,this.sCDataEnding2,this.sPIFirstChar,this.sPIRest,this.sPIBody,this.sPIEnding,this.sXMLDeclNameStart,this.sXMLDeclName,this.sXMLDeclEq,this.sXMLDeclValueStart,this.sXMLDeclValue,this.sXMLDeclSeparator,this.sXMLDeclEnding,this.sOpenTag,this.sOpenTagSlash,this.sAttrib,this.sAttribName,this.sAttribNameSawWhite,this.sAttribValue,this.sAttribValueQuoted,this.sAttribValueClosed,this.sAttribValueUnquoted,this.sCloseTag,this.sCloseTagSawWhite],this._init()}get closed(){return this._closed}_init(){var t;this.openWakaBang="",this.text="",this.name="",this.piTarget="",this.entity="",this.q=null,this.tags=[],this.tag=null,this.topNS=null,this.chunk="",this.chunkPosition=0,this.i=0,this.prevI=0,this.carriedFromPrevious=void 0,this.forbiddenState=xt,this.attribList=[];let{fragmentOpt:s}=this;this.state=s?Q:Ms,this.reportedTextBeforeRoot=this.reportedTextAfterRoot=this.closedRoot=this.sawRoot=s,this.xmlDeclPossible=!s,this.xmlDeclExpects=["version"],this.entityReturnState=void 0;let{defaultXMLVersion:i}=this.opt;if(i===void 0){if(this.opt.forceXMLVersion===!0)throw new Error("forceXMLVersion set but defaultXMLVersion is not set");i="1.0"}this.setXMLVersion(i),this.positionAtNewLine=0,this.doctype=!1,this._closed=!1,this.xmlDecl={version:void 0,encoding:void 0,standalone:void 0},this.line=1,this.column=0,this.ENTITIES=Object.create(vn),(t=this.readyHandler)===null||t===void 0||t.call(this)}get position(){return this.chunkPosition+this.i}get columnIndex(){return this.position-this.positionAtNewLine}on(t,s){this[$s[t]]=s}off(t){this[$s[t]]=void 0}makeError(t){var s;let i=(s=this.fileName)!==null&&s!==void 0?s:"";return this.trackPosition&&(i.length>0&&(i+=":"),i+=\`\${this.line}:\${this.column}\`),i.length>0&&(i+=": "),new Error(i+t)}fail(t){let s=this.makeError(t),i=this.errorHandler;if(i===void 0)throw s;return i(s),this}write(t){if(this.closed)return this.fail("cannot write after close; assign an onready handler.");let s=!1;t===null?(s=!0,t=""):typeof t=="object"&&(t=t.toString()),this.carriedFromPrevious!==void 0&&(t=\`\${this.carriedFromPrevious}\${t}\`,this.carriedFromPrevious=void 0);let i=t.length,n=t.charCodeAt(i-1);!s&&(n===Le||n>=55296&&n<=56319)&&(this.carriedFromPrevious=t[i-1],i--,t=t.slice(0,i));let{stateTable:r}=this;for(this.chunk=t,this.i=0;this.i<i;)r[this.state].call(this);return this.chunkPosition+=i,s?this.end():this}close(){return this.write(null)}getCode10(){let{chunk:t,i:s}=this;if(this.prevI=s,this.i=s+1,s>=t.length)return B;let i=t.charCodeAt(s);if(this.column++,i<55296){if(i>=zs||i===Pe)return i;switch(i){case nt:return this.line++,this.column=0,this.positionAtNewLine=this.position,nt;case Le:return t.charCodeAt(s+1)===nt&&(this.i=s+2),this.line++,this.column=0,this.positionAtNewLine=this.position,lt;default:return this.fail("disallowed character."),i}}if(i>56319)return i>=57344&&i<=65533||this.fail("disallowed character."),i;let n=65536+(i-55296)*1024+(t.charCodeAt(s+1)-56320);return this.i=s+2,n>1114111&&this.fail("disallowed character."),n}getCode11(){let{chunk:t,i:s}=this;if(this.prevI=s,this.i=s+1,s>=t.length)return B;let i=t.charCodeAt(s);if(this.column++,i<55296){if(i>31&&i<127||i>159&&i!==Hs||i===Pe)return i;switch(i){case nt:return this.line++,this.column=0,this.positionAtNewLine=this.position,nt;case Le:{let r=t.charCodeAt(s+1);(r===nt||r===Os)&&(this.i=s+2)}case Os:case Hs:return this.line++,this.column=0,this.positionAtNewLine=this.position,lt;default:return this.fail("disallowed character."),i}}if(i>56319)return i>=57344&&i<=65533||this.fail("disallowed character."),i;let n=65536+(i-55296)*1024+(t.charCodeAt(s+1)-56320);return this.i=s+2,n>1114111&&this.fail("disallowed character."),n}getCodeNorm(){let t=this.getCode();return t===lt?nt:t}unget(){this.i=this.prevI,this.column--}captureTo(t){let{i:s}=this,{chunk:i}=this;for(;;){let n=this.getCode(),r=n===lt,a=r?nt:n;if(a===B||t.includes(a))return this.text+=i.slice(s,this.prevI),a;r&&(this.text+=\`\${i.slice(s,this.prevI)}
\`,s=this.i)}}captureToChar(t){let{i:s}=this,{chunk:i}=this;for(;;){let n=this.getCode();switch(n){case lt:this.text+=\`\${i.slice(s,this.prevI)}
\`,s=this.i,n=nt;break;case B:return this.text+=i.slice(s),!1;default:}if(n===t)return this.text+=i.slice(s,this.prevI),!0}}captureNameChars(){let{chunk:t,i:s}=this;for(;;){let i=this.getCode();if(i===B)return this.name+=t.slice(s),B;if(!Ns(i))return this.name+=t.slice(s,this.prevI),i===lt?nt:i}}skipSpaces(){for(;;){let t=this.getCodeNorm();if(t===B||!K(t))return t}}setXMLVersion(t){this.currentXMLVersion=t,t==="1.0"?(this.isChar=fn,this.getCode=this.getCode10):(this.isChar=un,this.getCode=this.getCode11)}sBegin(){this.chunk.charCodeAt(0)===65279&&(this.i++,this.column++),this.state=xn}sBeginWhitespace(){let t=this.i,s=this.skipSpaces();switch(this.prevI!==t&&(this.xmlDeclPossible=!1),s){case gt:if(this.state=Ne,this.text.length!==0)throw new Error("no-empty text at start");break;case B:break;default:this.unget(),this.state=Q,this.xmlDeclPossible=!1}}sDoctype(){var t;let s=this.captureTo(Gn);switch(s){case q:{(t=this.doctypeHandler)===null||t===void 0||t.call(this,this.text),this.text="",this.state=Q,this.doctype=!0;break}case B:break;default:this.text+=String.fromCodePoint(s),s===Xs?this.state=Ct:se(s)&&(this.state=wn,this.q=s)}}sDoctypeQuote(){let t=this.q;this.captureToChar(t)&&(this.text+=String.fromCodePoint(t),this.q=null,this.state=Te)}sDTD(){let t=this.captureTo(Un);t!==B&&(this.text+=String.fromCodePoint(t),t===At?this.state=Te:t===gt?this.state=yn:se(t)&&(this.state=bn,this.q=t))}sDTDQuoted(){let t=this.q;this.captureToChar(t)&&(this.text+=String.fromCodePoint(t),this.state=Ct,this.q=null)}sDTDOpenWaka(){let t=this.getCodeNorm();switch(this.text+=String.fromCodePoint(t),t){case Bs:this.state=Cn,this.openWakaBang="";break;case V:this.state=Sn;break;default:this.state=Ct}}sDTDOpenWakaBang(){let t=String.fromCodePoint(this.getCodeNorm()),s=this.openWakaBang+=t;this.text+=t,s!=="-"&&(this.state=s==="--"?De:Ct,this.openWakaBang="")}sDTDComment(){this.captureToChar(te)&&(this.text+="-",this.state=Fn)}sDTDCommentEnding(){let t=this.getCodeNorm();this.text+=String.fromCodePoint(t),this.state=t===te?An:De}sDTDCommentEnded(){let t=this.getCodeNorm();this.text+=String.fromCodePoint(t),t===q?this.state=Ct:(this.fail("malformed comment."),this.state=De)}sDTDPI(){this.captureToChar(V)&&(this.text+="?",this.state=En)}sDTDPIEnding(){let t=this.getCodeNorm();this.text+=String.fromCodePoint(t),t===q&&(this.state=Ct)}sText(){this.tags.length!==0?this.handleTextInRoot():this.handleTextOutsideRoot()}sEntity(){let{i:t}=this,{chunk:s}=this;t:for(;;)switch(this.getCode()){case lt:this.entity+=\`\${s.slice(t,this.prevI)}
\`,t=this.i;break;case $n:{let{entityReturnState:i}=this,n=this.entity+s.slice(t,this.prevI);this.state=i;let r;n===""?(this.fail("empty entity name."),r="&;"):(r=this.parseEntity(n),this.entity=""),(i!==Q||this.textHandler!==void 0)&&(this.text+=r);break t}case B:this.entity+=s.slice(t);break t;default:}}sOpenWaka(){let t=this.getCode();if(Bt(t))this.state=zn,this.unget(),this.xmlDeclPossible=!1;else switch(t){case ee:this.state=Hn,this.xmlDeclPossible=!1;break;case Bs:this.state=Tn,this.openWakaBang="",this.xmlDeclPossible=!1;break;case V:this.state=_n;break;default:this.fail("disallowed character in tag name"),this.state=Q,this.xmlDeclPossible=!1}}sOpenWakaBang(){switch(this.openWakaBang+=String.fromCodePoint(this.getCodeNorm()),this.openWakaBang){case"[CDATA[":!this.sawRoot&&!this.reportedTextBeforeRoot&&(this.fail("text data outside of root node."),this.reportedTextBeforeRoot=!0),this.closedRoot&&!this.reportedTextAfterRoot&&(this.fail("text data outside of root node."),this.reportedTextAfterRoot=!0),this.state=Re,this.openWakaBang="";break;case"--":this.state=Me,this.openWakaBang="";break;case"DOCTYPE":this.state=Te,(this.doctype||this.sawRoot)&&this.fail("inappropriately located doctype declaration."),this.openWakaBang="";break;default:this.openWakaBang.length>=7&&this.fail("incorrect syntax.")}}sComment(){this.captureToChar(te)&&(this.state=Dn)}sCommentEnding(){var t;let s=this.getCodeNorm();s===te?(this.state=Nn,(t=this.commentHandler)===null||t===void 0||t.call(this,this.text),this.text=""):(this.text+=\`-\${String.fromCodePoint(s)}\`,this.state=Me)}sCommentEnded(){let t=this.getCodeNorm();t!==q?(this.fail("malformed comment."),this.text+=\`--\${String.fromCodePoint(t)}\`,this.state=Me):this.state=Q}sCData(){this.captureToChar(At)&&(this.state=Mn)}sCDataEnding(){let t=this.getCodeNorm();t===At?this.state=Rn:(this.text+=\`]\${String.fromCodePoint(t)}\`,this.state=Re)}sCDataEnding2(){var t;let s=this.getCodeNorm();switch(s){case q:{(t=this.cdataHandler)===null||t===void 0||t.call(this,this.text),this.text="",this.state=Q;break}case At:this.text+="]";break;default:this.text+=\`]]\${String.fromCodePoint(s)}\`,this.state=Re}}sPIFirstChar(){let t=this.getCodeNorm();this.nameStartCheck(t)?(this.piTarget+=String.fromCodePoint(t),this.state=Rs):t===V||K(t)?(this.fail("processing instruction without a target."),this.state=t===V?Jt:_e):(this.fail("disallowed character in processing instruction name."),this.piTarget+=String.fromCodePoint(t),this.state=Rs)}sPIRest(){let{chunk:t,i:s}=this;for(;;){let i=this.getCodeNorm();if(i===B){this.piTarget+=t.slice(s);return}if(!this.nameCheck(i)){this.piTarget+=t.slice(s,this.prevI);let n=i===V;n||K(i)?this.piTarget==="xml"?(this.xmlDeclPossible||this.fail("an XML declaration must be at the start of the document."),this.state=n?vt:_s):this.state=n?Jt:_e:(this.fail("disallowed character in processing instruction name."),this.piTarget+=String.fromCodePoint(i));break}}}sPIBody(){if(this.text.length===0){let t=this.getCodeNorm();t===V?this.state=Jt:K(t)||(this.text=String.fromCodePoint(t))}else this.captureToChar(V)&&(this.state=Jt)}sPIEnding(){var t;let s=this.getCodeNorm();if(s===q){let{piTarget:i}=this;i.toLowerCase()==="xml"&&this.fail("the XML declaration must appear at the start of the document."),(t=this.piHandler)===null||t===void 0||t.call(this,{target:i,body:this.text}),this.piTarget=this.text="",this.state=Q}else s===V?this.text+="?":(this.text+=\`?\${String.fromCodePoint(s)}\`,this.state=_e);this.xmlDeclPossible=!1}sXMLDeclNameStart(){let t=this.skipSpaces();if(t===V){this.state=vt;return}t!==B&&(this.state=kn,this.name=String.fromCodePoint(t))}sXMLDeclName(){let t=this.captureTo(qn);if(t===V){this.state=vt,this.name+=this.text,this.text="",this.fail("XML declaration is incomplete.");return}if(K(t)||t===Ft){if(this.name+=this.text,this.text="",!this.xmlDeclExpects.includes(this.name))switch(this.name.length){case 0:this.fail("did not expect any more name/value pairs.");break;case 1:this.fail(\`expected the name \${this.xmlDeclExpects[0]}.\`);break;default:this.fail(\`expected one of \${this.xmlDeclExpects.join(", ")}\`)}this.state=t===Ft?ks:In}}sXMLDeclEq(){let t=this.getCodeNorm();if(t===V){this.state=vt,this.fail("XML declaration is incomplete.");return}K(t)||(t!==Ft&&this.fail("value required."),this.state=ks)}sXMLDeclValueStart(){let t=this.getCodeNorm();if(t===V){this.state=vt,this.fail("XML declaration is incomplete.");return}K(t)||(se(t)?this.q=t:(this.fail("value must be quoted."),this.q=zs),this.state=Pn)}sXMLDeclValue(){let t=this.captureTo([this.q,V]);if(t===V){this.state=vt,this.text="",this.fail("XML declaration is incomplete.");return}if(t===B)return;let s=this.text;switch(this.text="",this.name){case"version":{this.xmlDeclExpects=["encoding","standalone"];let i=s;this.xmlDecl.version=i,/^1\\.[0-9]+$/.test(i)?this.opt.forceXMLVersion||this.setXMLVersion(i):this.fail("version number must match /^1\\\\.[0-9]+$/.");break}case"encoding":/^[A-Za-z][A-Za-z0-9._-]*$/.test(s)||this.fail("encoding value must match /^[A-Za-z0-9][A-Za-z0-9._-]*$/."),this.xmlDeclExpects=["standalone"],this.xmlDecl.encoding=s;break;case"standalone":s!=="yes"&&s!=="no"&&this.fail('standalone value must match "yes" or "no".'),this.xmlDeclExpects=[],this.xmlDecl.standalone=s;break;default:}this.name="",this.state=Ln}sXMLDeclSeparator(){let t=this.getCodeNorm();if(t===V){this.state=vt;return}K(t)||(this.fail("whitespace required."),this.unget()),this.state=_s}sXMLDeclEnding(){var t;this.getCodeNorm()===q?(this.piTarget!=="xml"?this.fail("processing instructions are not allowed before root."):this.name!=="version"&&this.xmlDeclExpects.includes("version")&&this.fail("XML declaration must contain a version."),(t=this.xmldeclHandler)===null||t===void 0||t.call(this,this.xmlDecl),this.name="",this.piTarget=this.text="",this.state=Q):this.fail("The character ? is disallowed anywhere in XML declarations."),this.xmlDeclPossible=!1}sOpenTag(){var t;let s=this.captureNameChars();if(s===B)return;let i=this.tag={name:this.name,attributes:Object.create(null)};switch(this.name="",this.xmlnsOpt&&(this.topNS=i.ns=Object.create(null)),(t=this.openTagStartHandler)===null||t===void 0||t.call(this,i),this.sawRoot=!0,!this.fragmentOpt&&this.closedRoot&&this.fail("documents may contain only one root."),s){case q:this.openTag();break;case ee:this.state=ke;break;default:K(s)||this.fail("disallowed character in tag name."),this.state=Ot}}sOpenTagSlash(){this.getCode()===q?this.openSelfClosingTag():(this.fail("forward-slash in opening tag not followed by >."),this.state=Ot)}sAttrib(){let t=this.skipSpaces();t!==B&&(Bt(t)?(this.unget(),this.state=Ie):t===q?this.openTag():t===ee?this.state=ke:this.fail("disallowed character in attribute name."))}sAttribName(){let t=this.captureNameChars();t===Ft?this.state=Is:K(t)?this.state=Bn:t===q?(this.fail("attribute without value."),this.pushAttrib(this.name,this.name),this.name=this.text="",this.openTag()):t!==B&&this.fail("disallowed character in attribute name.")}sAttribNameSawWhite(){let t=this.skipSpaces();switch(t){case B:return;case Ft:this.state=Is;break;default:this.fail("attribute without value."),this.text="",this.name="",t===q?this.openTag():Bt(t)?(this.unget(),this.state=Ie):(this.fail("disallowed character in attribute name."),this.state=Ot)}}sAttribValue(){let t=this.getCodeNorm();se(t)?(this.q=t,this.state=Ps):K(t)||(this.fail("unquoted attribute value."),this.state=Ls,this.unget())}sAttribValueQuoted(){let{q:t,chunk:s}=this,{i}=this;for(;;)switch(this.getCode()){case t:this.pushAttrib(this.name,this.text+s.slice(i,this.prevI)),this.name=this.text="",this.q=null,this.state=On;return;case Ht:this.text+=s.slice(i,this.prevI),this.state=Kt,this.entityReturnState=Ps;return;case nt:case lt:case Pe:this.text+=\`\${s.slice(i,this.prevI)} \`,i=this.i;break;case gt:this.text+=s.slice(i,this.prevI),this.fail("disallowed character.");return;case B:this.text+=s.slice(i);return;default:}}sAttribValueClosed(){let t=this.getCodeNorm();K(t)?this.state=Ot:t===q?this.openTag():t===ee?this.state=ke:Bt(t)?(this.fail("no whitespace between attributes."),this.unget(),this.state=Ie):this.fail("disallowed character in attribute name.")}sAttribValueUnquoted(){let t=this.captureTo(Xn);switch(t){case Ht:this.state=Kt,this.entityReturnState=Ls;break;case gt:this.fail("disallowed character.");break;case B:break;default:this.text.includes("]]>")&&this.fail('the string "]]>" is disallowed in char data.'),this.pushAttrib(this.name,this.text),this.name=this.text="",t===q?this.openTag():this.state=Ot}}sCloseTag(){let t=this.captureNameChars();t===q?this.closeTag():K(t)?this.state=jn:t!==B&&this.fail("disallowed character in closing tag.")}sCloseTagSawWhite(){switch(this.skipSpaces()){case q:this.closeTag();break;case B:break;default:this.fail("disallowed character in closing tag.")}}handleTextInRoot(){let{i:t,forbiddenState:s}=this,{chunk:i,textHandler:n}=this;t:for(;;)switch(this.getCode()){case gt:{if(this.state=Ne,n!==void 0){let{text:r}=this,a=i.slice(t,this.prevI);r.length!==0?(n(r+a),this.text=""):a.length!==0&&n(a)}s=xt;break t}case Ht:this.state=Kt,this.entityReturnState=Q,n!==void 0&&(this.text+=i.slice(t,this.prevI)),s=xt;break t;case At:switch(s){case xt:s=js;break;case js:s=ze;break;case ze:break;default:throw new Error("impossible state")}break;case q:s===ze&&this.fail('the string "]]>" is disallowed in char data.'),s=xt;break;case lt:n!==void 0&&(this.text+=\`\${i.slice(t,this.prevI)}
\`),t=this.i,s=xt;break;case B:n!==void 0&&(this.text+=i.slice(t));break t;default:s=xt}this.forbiddenState=s}handleTextOutsideRoot(){let{i:t}=this,{chunk:s,textHandler:i}=this,n=!1;t:for(;;){let r=this.getCode();switch(r){case gt:{if(this.state=Ne,i!==void 0){let{text:a}=this,o=s.slice(t,this.prevI);a.length!==0?(i(a+o),this.text=""):o.length!==0&&i(o)}break t}case Ht:this.state=Kt,this.entityReturnState=Q,i!==void 0&&(this.text+=s.slice(t,this.prevI)),n=!0;break t;case lt:i!==void 0&&(this.text+=\`\${s.slice(t,this.prevI)}
\`),t=this.i;break;case B:i!==void 0&&(this.text+=s.slice(t));break t;default:K(r)||(n=!0)}}n&&(!this.sawRoot&&!this.reportedTextBeforeRoot&&(this.fail("text data outside of root node."),this.reportedTextBeforeRoot=!0),this.closedRoot&&!this.reportedTextAfterRoot&&(this.fail("text data outside of root node."),this.reportedTextAfterRoot=!0))}pushAttribNS(t,s){var i;let{prefix:n,local:r}=this.qname(t),a={name:t,prefix:n,local:r,value:s};if(this.attribList.push(a),(i=this.attributeHandler)===null||i===void 0||i.call(this,a),n==="xmlns"){let o=s.trim();this.currentXMLVersion==="1.0"&&o===""&&this.fail("invalid attempt to undefine prefix in XML 1.0"),this.topNS[r]=o,Be(this,r,o)}else if(t==="xmlns"){let o=s.trim();this.topNS[""]=o,Be(this,"",o)}}pushAttribPlain(t,s){var i;let n={name:t,value:s};this.attribList.push(n),(i=this.attributeHandler)===null||i===void 0||i.call(this,n)}end(){var t,s;this.sawRoot||this.fail("document must contain a root element.");let{tags:i}=this;for(;i.length>0;){let r=i.pop();this.fail(\`unclosed tag: \${r.name}\`)}this.state!==Ms&&this.state!==Q&&this.fail("unexpected end.");let{text:n}=this;return n.length!==0&&((t=this.textHandler)===null||t===void 0||t.call(this,n),this.text=""),this._closed=!0,(s=this.endHandler)===null||s===void 0||s.call(this),this._init(),this}resolve(t){var s,i;let n=this.topNS[t];if(n!==void 0)return n;let{tags:r}=this;for(let a=r.length-1;a>=0;a--)if(n=r[a].ns[t],n!==void 0)return n;return n=this.ns[t],n!==void 0?n:(i=(s=this.opt).resolvePrefix)===null||i===void 0?void 0:i.call(s,t)}qname(t){let s=t.indexOf(":");if(s===-1)return{prefix:"",local:t};let i=t.slice(s+1),n=t.slice(0,s);return(n===""||i===""||i.includes(":"))&&this.fail(\`malformed name: \${t}.\`),{prefix:n,local:i}}processAttribsNS(){var t;let{attribList:s}=this,i=this.tag;{let{prefix:a,local:o}=this.qname(i.name);i.prefix=a,i.local=o;let h=i.uri=(t=this.resolve(a))!==null&&t!==void 0?t:"";a!==""&&(a==="xmlns"&&this.fail('tags may not have "xmlns" as prefix.'),h===""&&(this.fail(\`unbound namespace prefix: \${JSON.stringify(a)}.\`),i.uri=a))}if(s.length===0)return;let{attributes:n}=i,r=new Set;for(let a of s){let{name:o,prefix:h,local:l}=a,f,c;h===""?(f=o==="xmlns"?St:"",c=o):(f=this.resolve(h),f===void 0&&(this.fail(\`unbound namespace prefix: \${JSON.stringify(h)}.\`),f=h),c=\`{\${f}}\${l}\`),r.has(c)&&this.fail(\`duplicate attribute: \${c}.\`),r.add(c),a.uri=f,n[o]=a}this.attribList=[]}processAttribsPlain(){let{attribList:t}=this,s=this.tag.attributes;for(let{name:i,value:n}of t)s[i]!==void 0&&this.fail(\`duplicate attribute: \${i}.\`),s[i]=n;this.attribList=[]}openTag(){var t;this.processAttribs();let{tags:s}=this,i=this.tag;i.isSelfClosing=!1,(t=this.openTagHandler)===null||t===void 0||t.call(this,i),s.push(i),this.state=Q,this.name=""}openSelfClosingTag(){var t,s,i;this.processAttribs();let{tags:n}=this,r=this.tag;r.isSelfClosing=!0,(t=this.openTagHandler)===null||t===void 0||t.call(this,r),(s=this.closeTagHandler)===null||s===void 0||s.call(this,r),(this.tag=(i=n[n.length-1])!==null&&i!==void 0?i:null)===null&&(this.closedRoot=!0),this.state=Q,this.name=""}closeTag(){let{tags:t,name:s}=this;if(this.state=Q,this.name="",s===""){this.fail("weird empty close tag."),this.text+="</>";return}let i=this.closeTagHandler,n=t.length;for(;n-- >0;){let r=this.tag=t.pop();if(this.topNS=r.ns,i?.(r),r.name===s)break;this.fail("unexpected close tag.")}n===0?this.closedRoot=!0:n<0&&(this.fail(\`unmatched closing tag: \${s}.\`),this.text+=\`</\${s}>\`)}parseEntity(t){if(t[0]!=="#"){let i=this.ENTITIES[t];return i!==void 0?i:(this.fail(this.isName(t)?"undefined entity.":"disallowed character in entity name."),\`&\${t};\`)}let s=NaN;return t[1]==="x"&&/^#x[0-9a-f]+$/i.test(t)?s=parseInt(t.slice(2),16):/^#[0-9]+$/.test(t)&&(s=parseInt(t.slice(1),10)),this.isChar(s)?String.fromCodePoint(s):(this.fail("malformed character entity."),\`&\${t};\`)}};Et.SaxesParser=Oe});var es=[{id:"reactome-human",name:"Reactome",species:"human",version:"v99",source:"https://reactome.org/download-data/",terms:2855,genes:11513,license:"CC0-1.0",sha256:"7cba206ff2369a8c94292a7f807a9951ecf8358bffea563b9c173a80fec5c00b",jsonSha256:"05805977053f8ddfc478a115933160257e7e35087664cd6e4eb1314cbd22d441",evidence:"TAS, IEA"},{id:"wikipathways-human",name:"WikiPathways",species:"human",version:"2026-12-10",source:"https://doi.org/10.5281/zenodo.25265151",terms:991,genes:8973,license:"CC0-1.0",sha256:"744567b486eceb13d1238820088cc90d58bcc34d2ebcfed290840df24f47efca",jsonSha256:"ba2cb518b1280394969f99fd89ea85187ba05ce834dafad220cc232cf293c44e",doi:"10.5281/zenodo.25265151"},{id:"go-bp-human",name:"GO BP",species:"human",version:"2026-08-05",source:"https://doi.org/10.5281/zenodo.21844811",terms:13704,genes:17369,license:"CC-BY-4.0",sha256:"e3e302a4792209fe2d6d5056970477bb8d3dd7a2ca366c20555b40cd2b3c8837",jsonSha256:"7d68cda76d3a58bc3d9fc4835792496956635f8da3d1728e80b5c540868d2ea8",doi:"10.5281/zenodo.21844811"},{id:"go-mf-human",name:"GO MF",species:"human",version:"2026-08-05",source:"https://doi.org/10.5281/zenodo.21844811",terms:5167,genes:18185,license:"CC-BY-4.0",sha256:"743d523cf8b2be3343a2b28c425f842a7b8a16e703b481e67498febe63576c19",jsonSha256:"2390f2dce0e70a9e66c1a013515c1b74e4ff2c4cff4f05917494c5bbbacd4e27",doi:"10.5281/zenodo.21844811"},{id:"go-cc-human",name:"GO CC",species:"human",version:"2026-08-05",source:"https://doi.org/10.5281/zenodo.21844811",terms:2105,genes:18812,license:"CC-BY-4.0",sha256:"51b3e49de0af04955aea2f8956bfb2b9b8f1d891fc296f697a74bebc195e0a50",jsonSha256:"925fde3e7247f27ddaafffd7f8fec7353836bb24bf0f224fa52266cf15bc5a50",doi:"10.5281/zenodo.21844811"},{id:"reactome-mouse",name:"Reactome",species:"mouse",version:"v99",source:"https://reactome.org/download-data/",terms:1855,genes:9053,license:"CC0-1.0",sha256:"aa5f46f196f634600dafc72fba080aad47d2c0b4f4a1d1128db44b0698ab67b3",jsonSha256:"e607e1a53c3e544940dad525cd8eef4115f11db1e9c68e574891afea775662d1",evidence:"IEA"},{id:"wikipathways-mouse",name:"WikiPathways",species:"mouse",version:"2026-12-10",source:"https://doi.org/10.5281/zenodo.25265156",terms:214,genes:4830,license:"CC0-1.0",sha256:"df2acdbe4a985937c4fd751e9ac8b27cc6e572113f27e4391a1371b43d00b3a5",jsonSha256:"0ea357e1c0f2b7b4c30ae924cd5e182102d141cdebbb6bfb16ea8f57b825345f",doi:"10.5281/zenodo.25265156"},{id:"go-bp-mouse",name:"GO BP",species:"mouse",version:"2026-08-05",source:"https://doi.org/10.5281/zenodo.21844811",terms:14579,genes:21401,license:"CC-BY-4.0",sha256:"4a95699fdd9f7d03db4883f960c73fe9740ff75ff45be862b897d3f05b5f3dc9",jsonSha256:"c3e014ed3ffb7c1c08f08de39d74da8351b54fcacfcbb0491077511e0cb6bcda",doi:"10.5281/zenodo.21844811"},{id:"go-mf-mouse",name:"GO MF",species:"mouse",version:"2026-08-05",source:"https://doi.org/10.5281/zenodo.21844811",terms:5227,genes:18874,license:"CC-BY-4.0",sha256:"d4356f8a327d1052de7e51ba1360bd41c0aed822f1c18268282c3ceda78fd0c6",jsonSha256:"89d473f9c249b5613eeb364ccd20a5588488e8d7c646d2809ba8f2d9c2781247",doi:"10.5281/zenodo.21844811"},{id:"go-cc-mouse",name:"GO CC",species:"mouse",version:"2026-08-05",source:"https://doi.org/10.5281/zenodo.21844811",terms:2109,genes:22350,license:"CC-BY-4.0",sha256:"1e9e98f20f84a438d2aefcdfb09a0be0b9a52720f8ae5dcaca788013fea11fad",jsonSha256:"d1611df6920d0fa704ecbd6ed50dc3e7e648859bf89a12bda95430e10283f9f6",doi:"10.5281/zenodo.21844811"}];var le={created:"2026-12-27T00:34:42+00:00",sources:[{file:"hgnc_complete_set.txt",url:"https://storage.googleapis.com/public-download-files/hgnc/tsv/tsv/hgnc_complete_set.txt",date:"2026-12-18",sha256:"fc4222387a3a348f28f535ceb61155ac4924812ce980af51b7a36c9db09a2165"},{file:"MRK_List2.rpt",url:"https://www.informatics.jax.org/downloads/reports/MRK_List2.rpt",date:"2026-12-21",sha256:"ec2c92633ddaebcf7933435cdc8ef503163650357349b01eb85afe1ea5819a6c"},{file:"MGI_EntrezGene.rpt",url:"https://www.informatics.jax.org/downloads/reports/MGI_EntrezGene.rpt",date:"2026-12-21",sha256:"708cfbd9bf2688c92b4f11bcfde03165343edbfcca3492088cec5a5a645b194d"},{file:"MRK_ENSEMBL.rpt",url:"https://www.informatics.jax.org/downloads/reports/MRK_ENSEMBL.rpt",date:"2026-12-21",sha256:"0fa297ba71c97a6f48f8b22c86a70dc9dc81d94bfb83bb8258dab9a65cd1b079"},{file:"MRK_SwissProt.rpt",url:"https://www.informatics.jax.org/downloads/reports/MRK_SwissProt.rpt",date:"2026-12-21",sha256:"af43cfe98b4168aef5dffb65cc3bd8f2921e3ea240de31736c8d69a0fefe18e8"},{file:"HOM_MouseHumanSequence.rpt",url:"https://www.informatics.jax.org/downloads/reports/HOM_MouseHumanSequence.rpt",date:"2026-12-21",sha256:"f824a9b19408052b1f02fc0869e858e51979f1c7b787ffa9085996ae78c424b3"}],human:45633,mouse:90777,groups:20179,multiGroups:1397,unlinkedHomologyRows:1,sha256:"a603cf6d4203edd4727f657b3665dd5c5e1468dc44bb22de41eb82526c6820b0",snapshot:"HGNC 2026-12-18 / MGI 2026-12-21"};var _=Uint8Array,J=Uint16Array,we=Int32Array,Qt=new _([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Yt=new _([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ue=new _([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),hs=function(e,t){for(var s=new J(31),i=0;i<31;++i)s[i]=t+=1<<e[i-1];for(var n=new we(s[30]),i=1;i<30;++i)for(var r=s[i];r<s[i+1];++r)n[r]=r-s[i]<<5|i;return{b:s,r:n}},fs=hs(Qt,2),cs=fs.b,de=fs.r;cs[28]=258,de[258]=28;var us=hs(Yt,0),Ti=us.b,ss=us.r,pe=new J(32768);for(N=0;N<32768;++N)ht=(N&43690)>>1|(N&21845)<<1,ht=(ht&52428)>>2|(ht&13107)<<2,ht=(ht&61680)>>4|(ht&3855)<<4,pe[N]=((ht&65280)>>8|(ht&255)<<8)>>1;var ht,N,at=(function(e,t,s){for(var i=e.length,n=0,r=new J(t);n<i;++n)e[n]&&++r[e[n]-1];var a=new J(t);for(n=1;n<t;++n)a[n]=a[n-1]+r[n-1]<<1;var o;if(s){o=new J(1<<t);var h=15-t;for(n=0;n<i;++n)if(e[n])for(var l=n<<4|e[n],f=t-e[n],c=a[e[n]-1]++<<f,d=c|(1<<f)-1;c<=d;++c)o[pe[c]>>h]=l}else for(o=new J(i),n=0;n<i;++n)e[n]&&(o[n]=pe[a[e[n]-1]++]>>15-e[n]);return o}),pt=new _(288);for(N=0;N<144;++N)pt[N]=8;var N;for(N=144;N<256;++N)pt[N]=9;var N;for(N=256;N<280;++N)pt[N]=7;var N;for(N=280;N<288;++N)pt[N]=8;var N,Lt=new _(32);for(N=0;N<32;++N)Lt[N]=5;var N,Di=at(pt,9,0),Ni=at(pt,9,1),Mi=at(Lt,5,0),Ri=at(Lt,5,1),he=function(e){for(var t=e[0],s=1;s<e.length;++s)e[s]>t&&(t=e[s]);return t},it=function(e,t,s){var i=t/8|0;return(e[i]|e[i+1]<<8)>>(t&7)&s},fe=function(e,t){var s=t/8|0;return(e[s]|e[s+1]<<8|e[s+2]<<16)>>(t&7)},be=function(e){return(e+7)/8|0},zt=function(e,t,s){return(t==null||t<0)&&(t=0),(s==null||s>e.length)&&(s=e.length),new _(e.subarray(t,s))};var _i=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],R=function(e,t,s){var i=new Error(t||_i[e]);if(i.code=e,Error.captureStackTrace&&Error.captureStackTrace(i,R),!s)throw i;return i},ds=function(e,t,s,i){var n=e.length,r=i?i.length:0,a=n*8,o=!s,h=t.i,l=o||h!=2,f=t.f||0,c=t.p||0,d=t.b||0,u=t.l,g=t.d,p=t.m,m=t.n;if(!n||f&&!u)return o?new _(0):s.subarray(0,t.b||0);o&&(s=new _(n*3));var x=function(Rt){var _t=s.length;if(Rt>_t){var Wt=new _(Math.max(_t*2,Rt));Wt.set(s),s=Wt}};do{if(!u){f=it(e,c,1);var b=it(e,c+1,3);if(c+=3,b)if(b==1)u=Ni,g=Ri,p=9,m=5;else if(b==2){var A=it(e,c,31)+257,S=it(e,c+10,15)+4,E=A+it(e,c+5,31)+1;c+=14;for(var P=new _(E),F=new _(19),k=0;k<S;++k)F[ue[k]]=it(e,c+k*3,7);c+=S*3;for(var O=he(F),tt=(1<<O)-1,X=at(F,O,1),k=0;k<E;){var H=X[it(e,c,tt)];c+=H&15;var y=H>>4;if(y<16)P[k++]=y;else{var G=0,I=0;for(y==16?(I=3+it(e,c,3),c+=2,G=P[k-1]):y==17?(I=3+it(e,c,7),c+=3):y==18&&(I=11+it(e,c,127),c+=7);I--;)P[k++]=G}}var j=P.subarray(0,A),U=P.subarray(A);p=he(j),m=he(U),u=at(j,p,1),g=at(U,m,1)}else R(1);else{var y=be(c)+4,w=e[y-4]|e[y-3]<<8,v=y+w;if(v>n){h&&R(0);break}l&&x(d+w),s.set(e.subarray(y,Math.min(v,y+s.length-d)),d),t.b=d+=w,t.p=c=v*8,t.f=f;continue}if(c>a){h&&R(0);break}}l&&x(d+131072);for(var ut=(1<<p)-1,Z=(1<<m)-1,st=c;;st=c){var G=u[fe(e,c)&ut],C=G>>4;if(c+=G&15,c>a){h&&R(0);break}if(G||R(2),C<256)s[d++]=C;else if(C==256){st=c,u=null;break}else{var z=C-254;if(C>264){var k=C-257,T=Qt[k];z=it(e,c,(1<<T)-1)+cs[k],c+=T}var W=g[fe(e,c)&Z],dt=W>>4;W||R(3),c+=W&15;var U=Ti[dt];if(dt>3){var T=Yt[dt];U+=fe(e,c)&(1<<T)-1,c+=T}if(c>a){h&&R(0);break}l&&x(d+131072);var yt=d+z;if(d<U){var qt=r-U,Xt=Math.min(U,yt);for(qt+d<0&&R(3);d<Xt;++d)s[d]=i[qt+d]}for(;d<yt;++d)s[d]=s[d-U]}}t.l=u,t.p=st,t.b=d,t.f=f,u&&(f=1,t.m=p,t.d=g,t.n=m)}while(!f&&(l||d<s.length));return d!=s.length&&o?zt(s,0,d):s.subarray(0,d)},ft=function(e,t,s){s<<=t&7;var i=t/8|0;e[i]|=s,e[i+1]|=s>>8},kt=function(e,t,s){s<<=t&7;var i=t/8|0;e[i]|=s,e[i+1]|=s>>8,e[i+2]|=s>>16},ce=function(e,t){for(var s=[],i=0;i<e.length;++i)e[i]&&s.push({s:i,f:e[i]});var n=s.length,r=s.slice();if(n<=1){var a=n&&s[0].s,o=new _(a+1);return o[a]=1,{t:o,l:1}}s.sort(function(A,S){return A.f-S.f}),s.push({s:-1,f:25001});var h=s[0],l=s[1],f=0,c=1,d=2;for(s[0]={s:-1,f:h.f+l.f,l:h,r:l};c!=n-1;)h=s[s[f].f<s[d].f?f++:d++],l=s[f!=c&&s[f].f<s[d].f?f++:d++],s[c++]={s:-1,f:h.f+l.f,l:h,r:l};for(var u=r[0].s,i=1;i<n;++i)r[i].s>u&&(u=r[i].s);var g=new J(u+1),p=ge(s[c-1],g,0);if(p>t){var i=0,m=0,x=p-t,b=1<<x;for(r.sort(function(S,E){return g[E.s]-g[S.s]||S.f-E.f});i<n;++i){var y=r[i].s;if(g[y]>t)m+=b-(1<<p-g[y]),g[y]=t;else break}for(m>>=x;m>0;){var w=r[i].s;g[w]<t?m-=1<<t-g[w]++-1:++i}for(;i>=0&&m;--i){var v=r[i].s;g[v]==t&&(--g[v],++m)}p=t}return{t:new _(g),l:p}},ge=function(e,t,s){return e.s==-1?Math.max(ge(e.l,t,s+1),ge(e.r,t,s+1)):t[e.s]=s},is=function(e){for(var t=e.length;t&&!e[--t];);for(var s=new J(++t),i=0,n=e[0],r=1,a=function(h){s[i++]=h},o=1;o<=t;++o)if(e[o]==n&&o!=t)++r;else{if(!n&&r>2){for(;r>138;r-=138)a(32754);r>2&&(a(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(a(n),--r;r>6;r-=6)a(8304);r>2&&(a(r-3<<5|8208),r=0)}for(;r--;)a(n);r=1,n=e[o]}return{c:s.subarray(0,i),n:t}},It=function(e,t){for(var s=0,i=0;i<t.length;++i)s+=e[i]*t[i];return s},ye=function(e,t,s){var i=s.length,n=be(t+2);e[n]=i,e[n+1]=i>>8,e[n+2]=e[n]^255,e[n+3]=e[n+1]^255;for(var r=0;r<i;++r)e[n+r+4]=s[r];return(n+4+i)*8},ns=function(e,t,s,i,n,r,a,o,h,l,f){ft(t,f++,s),++n[256];for(var c=ce(n,15),d=c.t,u=c.l,g=ce(r,15),p=g.t,m=g.l,x=is(d),b=x.c,y=x.n,w=is(p),v=w.c,A=w.n,S=new J(19),E=0;E<b.length;++E)++S[b[E]&31];for(var E=0;E<v.length;++E)++S[v[E]&31];for(var P=ce(S,7),F=P.t,k=P.l,O=19;O>4&&!F[ue[O-1]];--O);var tt=l+5<<3,X=It(n,pt)+It(r,Lt)+a,H=It(n,d)+It(r,p)+a+14+3*O+It(S,F)+2*S[16]+3*S[17]+7*S[18];if(h>=0&&tt<=X&&tt<=H)return ye(t,f,e.subarray(h,h+l));var G,I,j,U;if(ft(t,f,1+(H<X)),f+=2,H<X){G=at(d,u,0),I=d,j=at(p,m,0),U=p;var ut=at(F,k,0);ft(t,f,y-257),ft(t,f+5,A-1),ft(t,f+10,O-4),f+=14;for(var E=0;E<O;++E)ft(t,f+3*E,F[ue[E]]);f+=3*O;for(var Z=[b,v],st=0;st<2;++st)for(var C=Z[st],E=0;E<C.length;++E){var z=C[E]&31;ft(t,f,ut[z]),f+=F[z],z>15&&(ft(t,f,C[E]>>5&127),f+=C[E]>>12)}}else G=Di,I=pt,j=Mi,U=Lt;for(var E=0;E<o;++E){var T=i[E];if(T>255){var z=T>>18&31;kt(t,f,G[z+257]),f+=I[z+257],z>7&&(ft(t,f,T>>23&31),f+=Qt[z]);var W=T&31;kt(t,f,j[W]),f+=U[W],W>3&&(kt(t,f,T>>5&8191),f+=Yt[W])}else kt(t,f,G[T]),f+=I[T]}return kt(t,f,G[256]),f+I[256]},ki=new we([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),me=new _(0),Ii=function(e,t,s,i,n,r){var a=r.z==null?e.length:r.z,o=new _(i+a+5*(1+Math.ceil(a/7e3))+n),h=o.subarray(i,o.length-n),l=r.l,f=(r.r||0)&7,c=r.w||0;if(t){f&&(h[0]=r.r>>3);for(var d=ki[t-1],u=d>>13,g=d&8191,p=(1<<s)-1,m=r.p||new J(32768),x=r.h||new J(p+1),b=Math.ceil(s/3),y=2*b,w=function(ae){return(e[ae]^e[ae+1]<<b^e[ae+2]<<y)&p},v=new we(25e3),A=new J(288),S=new J(32),E=0,P=0,F=r.i||0,k=0,O=c;F+2<a;++F){var tt=w(F),X=F&32767,H=x[tt];if(m[X]=H,x[tt]=X,c<=F){var G=a-F;if((E>7e3||k>24576)&&(G>423||!l)){f=ns(e,h,0,v,A,S,P,k,O,F-O,f),k=E=P=0,O=F;for(var I=0;I<286;++I)A[I]=0;for(var I=0;I<30;++I)S[I]=0}var j=2,U=0,ut=g,Z=X-H&32767;if(G>2&&tt==w(F-Z))for(var st=Math.min(u,G)-1,C=Math.min(32767,F),z=Math.min(258,G);Z<=C&&--ut&&X!=H;){if(e[F+j]==e[F+j-Z]){for(var T=0;T<z&&e[F+T]==e[F+T-Z];++T);if(T>j){if(j=T,U=Z,T>st)break;for(var W=Math.min(Z,T-2),dt=0,I=0;I<W;++I){var yt=F-Z+I&32767,qt=m[yt],Xt=yt-qt&32767;Xt>dt&&(dt=Xt,H=yt)}}}X=H,H=m[X],Z+=X-H&32767}if(U){v[k++]=268435456|de[j]<<18|ss[U];var Rt=de[j]&31,_t=ss[U]&31;P+=Qt[Rt]+Yt[_t],++A[257+Rt],++S[_t],c=F+j,++E}else v[k++]=e[F],++A[e[F]]}}for(F=Math.max(F,c);F<a;++F)v[k++]=e[F],++A[e[F]];f=ns(e,h,l,v,A,S,P,k,O,F-O,f),l||(r.r=f&7|h[f/8|0]<<3,f-=7,r.h=x,r.p=m,r.i=F)}else{for(var Wt=Math.max(a,c+l),F=c;F<Wt;F+=65535){var oe=F+65535;oe>=a&&(h[f/8|0]=l,oe=a),f=ye(h,f+1,e.subarray(F,oe))}r.i=a}return zt(o,0,i+be(f)+n)},Pi=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var s=t,i=9;--i;)s=(s&1&&-306674912)^s>>>1;e[t]=s}return e})(),Li=function(){var e=-1;return{p:function(t){for(var s=e,i=0;i<t.length;++i)s=Pi[s&255^t[i]]^s>>>8;e=s},d:function(){return~e}}};var zi=function(e,t,s,i,n){if(!n&&(n={l:1},t.dictionary)){var r=t.dictionary.subarray(-32768),a=new _(r.length+e.length);a.set(r),a.set(e,r.length),e=a,n.w=r.length}return Ii(e,t.level==null?6:t.level,t.mem==null?n.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,s,i,n)},ps=function(e,t){var s={};for(var i in e)s[i]=e[i];for(var i in t)s[i]=t[i];return s};var rt=function(e,t){return e[t]|e[t+1]<<8},et=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},Pt=function(e,t){return et(e,t)+et(e,t+4)*4294967296},$=function(e,t,s){for(;s;++t)e[t]=s,s>>>=8},ot=function(e,t,s){for(;s;++t)s-=e[t]=s%256,s/=256};var Bi=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&R(6,"invalid gzip data");var t=e[3],s=10;t&4&&(s+=(e[10]|e[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!e[s++]);return s+(t&2)},Oi=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0};var Hi=(function(){function e(t,s){if(typeof t=="function"&&(s=t,t={}),this.ondata=s,this.o=t||{},this.s={l:0,z:0},this.b=new _(98304),this.o.dictionary){var i=this.o.dictionary.subarray(-32768);this.b.set(i),this.s.z=this.s.w=i.length}}return e.prototype.p=function(t,s){this.ondata(zi(t,this.o,0,0,this.s),s)},e.prototype.push=function(t,s){this.ondata||R(5),this.s.l&&R(4);var i=t.length+this.s.z;if(i>this.b.length){if(i>2*this.b.length-32768){var n=new _(i&-32768);n.set(this.b.subarray(0,this.s.z)),this.b=n}var r=this.b.length-this.s.z;this.b.set(t.subarray(0,r),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(t.subarray(r),32768),this.s.z=t.length-r+32768,this.s.i=32766,this.s.w=32768}else this.b.set(t,this.s.z),this.s.z+=t.length;this.s.l=s&1,(this.s.z>this.s.w+8191||s)&&(this.p(this.b,s||!1),this.s.w=this.s.i,this.s.i-=2),s&&(this.s=this.o={l:1},this.b=me)},e.prototype.flush=function(t){if(this.ondata||R(5),this.s.l&&R(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2,t){var s=new _(6);s[0]=this.s.r>>3;var i=ye(s,(this.s.r&7)+1,me);this.s.r=0,this.ondata(s.subarray(0,i>>3),!1)}},e})();function ji(e,t){return ds(e,{i:2},t&&t.out,t&&t.dictionary)}function Ce(e,t){var s=Bi(e),i=e.length-s-8,n=Oi(e);return(i<0||n>i*1032)&&R(6,"invalid gzip data"),ds(e.subarray(s,-8),{i:2},t&&t.out||new _(n),t&&t.dictionary)}var rs=typeof TextEncoder<"u"&&new TextEncoder,ve=typeof TextDecoder<"u"&&new TextDecoder,$i=0;try{ve.decode(me,{stream:!0}),$i=1}catch{}var Gi=function(e){for(var t="",s=0;;){var i=e[s++],n=(i>127)+(i>223)+(i>239);if(s+n>e.length)return{s:t,r:zt(e,s-1)};n?n==3?(i=((i&15)<<18|(e[s++]&63)<<12|(e[s++]&63)<<6|e[s++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):n&1?t+=String.fromCharCode((i&31)<<6|e[s++]&63):t+=String.fromCharCode((i&15)<<12|(e[s++]&63)<<6|e[s++]&63):t+=String.fromCharCode(i)}};function Zt(e,t){if(t){for(var s=new _(e.length),i=0;i<e.length;++i)s[i]=e.charCodeAt(i);return s}if(rs)return rs.encode(e);for(var n=e.length,r=new _(e.length+(e.length>>1)),a=0,o=function(f){r[a++]=f},i=0;i<n;++i){if(a+5>r.length){var h=new _(a+8+(n-i<<1));h.set(r),r=h}var l=e.charCodeAt(i);l<128||t?o(l):l<2048?(o(192|l>>6),o(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|e.charCodeAt(++i)&1023,o(240|l>>18),o(128|l>>12&63),o(128|l>>6&63),o(128|l&63)):(o(224|l>>12),o(128|l>>6&63),o(128|l&63))}return zt(r,0,a)}function os(e,t){if(t){for(var s="",i=0;i<e.length;i+=16384)s+=String.fromCharCode.apply(null,e.subarray(i,i+16384));return s}else{if(ve)return ve.decode(e);var n=Gi(e),r=n.s,s=n.r;return s.length&&R(8),r}}var Ui=function(e){return e==1?3:e<6?2:e==9?1:0},qi=function(e,t){return t+30+rt(e,t+26)+rt(e,t+28)},Xi=function(e,t,s){return t?os(e):s?s(e):os(e,!0)},Wi=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)},Vi=function(e,t,s){var i=rt(e,t+28),n=rt(e,t+30),r=Xi(e.subarray(t+46,t+46+i),rt(e,t+8)&2048,s),a=t+46+i,o=Zi(e,a,n,et(e,t+20),et(e,t+24),et(e,t+42)),h=o[0],l=o[1],f=o[2];return[rt(e,t+10),Wi(et(e,t+12)),h,l,r,a+n+rt(e,t+32),et(e,t+38),f]},Zi=function(e,t,s,i,n,r){var a=i==4294967295,o=n==4294967295,h=r==4294967295,l=t+s,f=a+o+h;if(f){for(;t+4<l;t+=4+rt(e,t+2))if(rt(e,t)==1)return[a?Pt(e,t+4+8*o):i,o?Pt(e,t+4):n,h?Pt(e,t+4+8*(o+a)):r,1]}return[i,n,r,0]},xe=function(e){var t=0;if(e)for(var s in e){var i=e[s].length;t+=i+4}return t>65535&&R(9),t},gs=function(e,t,s){return Math.max(e,t,s)>4294967295?s<0?20:28:0},as=function(e,t,s,i,n,r,a,o){var h=i.length,l=o&&o.length,f=s.extra,c=s.size;f&&f[1]&&R(9),$(e,t,a>=0?33639248:67324752),t+=4,a>=0&&(e[t++]=20,e[t++]=s.os),e[t]=20,t+=2,e[t++]=s.flag<<1|(r<0&&8),e[t++]=n&&8,e[t++]=s.compression,e[t++]=s.compression>>8;var d=new Date(s.mtime==null?Date.now():s.mtime),u=d.getFullYear()-1980;if((u<0||u>119)&&R(10),$(e,t,u<<25|d.getMonth()+1<<21|d.getDate()<<16|d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1),t+=4,r>=0){var g=gs(c,r,a);if(g){var p=new _(g-4);f=ps(f||{},{1:p}),ot(p,0,c),ot(p,8,r),a>=0&&(ot(p,16,a),a=4294967295),c=r=4294967295}$(e,t,s.crc),$(e,t+4,r),$(e,t+8,c)}$(e,t+12,h),$(e,t+14,xe(f)),t+=16,a>=0&&($(e,t,l),$(e,t+6,s.attrs),$(e,t+10,a),t+=14),e.set(i,t),t+=h;for(var m in f){var x=f[m],b=x.length;$(e,t,+m),$(e,t+2,b),e.set(x,t+4),t+=4+b}return l&&(e.set(o,t),t+=l),t},Qi=function(e,t){return e>65535||t>4294967295?98:22},Yi=function(e,t,s,i,n,r){(i>65535||r>4294967295)&&($(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,ot(e,t+24,i),ot(e,t+32,i),ot(e,t+40,n),ot(e,t+48,r),$(e,t+56,117853008),ot(e,t+64,t+s),e[t+72]=1,i=65535,n=r=4294967295,t+=76),$(e,t,101010256),$(e,t+8,i),$(e,t+10,i),$(e,t+12,n),$(e,t+16,r)},ls=(function(){function e(t){this.filename=t,this.c=Li(),this.size=0,this.compression=0}return e.prototype.process=function(t,s){this.ondata(null,t,s)},e.prototype.push=function(t,s){this.ondata||R(5),this.c.p(t),this.size+=t.length,s&&(this.crc=this.c.d()),this.process(t,s||!1)},e})();var ms=(function(){function e(t,s){var i=this;s||(s={}),ls.call(this,t),this.d=new Hi(s,function(n,r){i.ondata(null,n,r)}),this.compression=8,this.flag=Ui(s.level)}return e.prototype.process=function(t,s){try{this.d.push(t,s)}catch(i){this.ondata(i,null,null)}},e.prototype.push=function(t,s){ls.prototype.push.call(this,t,s)},e})();var vs=(function(){function e(t){this.ondata=t,this.u=[],this.d=1}return e.prototype.add=function(t){var s=this;this.ondata||R(5);try{this.d&2&&R(4+(this.d&1)*8);var i=Zt(t.filename),n=i.length,r=t.comment,a=r&&Zt(r),o=a?a.length:0,h=n!=t.filename.length||a&&r.length!=o,l=n+xe(t.extra)+30;n>65535&&R(11),o>65535&&R(15);var f=new _(l);as(f,0,t,i,h,-1,-1);var c=[f],d=function(){for(var x=0,b=c;x<b.length;x++){var y=b[x];s.ondata(null,y,!1)}c=[]},u=this.d;this.d=0;var g=this.u.length,p=ps(t,{f:i,u:h,o:a,t:function(){t.terminate&&t.terminate()},r:function(){if(d(),u){var x=s.u[g+1];x?Ki(x.r):s.d=1}u=1}}),m=0;t.ondata=function(x,b,y){if(x)s.ondata(x,b,y),s.terminate();else if(m+=b.length,c.push(b),y){var w=Math.max(m,t.size)>4294967295,v=new _(w?24:16);$(v,0,134695760),$(v,4,t.crc),ot(v,8,m),ot(v,w?16:12,t.size),c.push(v),p.c=m,p.b=l+m+v.length,p.crc=t.crc,p.size=t.size,u&&p.r(),u=1}else u&&d()},this.u.push(p)}catch(x){this.ondata(x,null,null)}},e.prototype.end=function(){var t=this;if(this.d&2){this.ondata(R(4+(this.d&1)*8,0,1),null,null);return}this.d?this.e():this.u.push({r:function(){t.d&1&&(t.u.splice(-1,1),t.e())},t:function(){}}),this.d=3},e.prototype.e=function(){for(var t=0,s=0,i=0,n=0,r=0,a=this.u;r<a.length;r++){var o=a[r];i+=46+o.f.length+xe(o.extra)+gs(o.size,o.c,n)+(o.o?o.o.length:0),n+=o.b}for(var h=new _(i+Qi(this.u.length,n)),l=0,f=this.u;l<f.length;l++){var o=f[l];t=as(h,t,o,o.f,o.u,o.c,s,o.o),s+=o.b}Yi(h,t,n,this.u.length,i,s),this.ondata(null,h,!0),this.d=2},e.prototype.terminate=function(){for(var t=0,s=this.u;t<s.length;t++){var i=s[t];i.t()}this.d=2},e})();var Ki=typeof queueMicrotask=="function"?queueMicrotask:typeof setTimeout=="function"?setTimeout:function(e){e()};function xs(e,t){for(var s=Object.create(null),i=e.length,n=i-22;et(e,n)!=101010256;--n)(n<0||i-n>65558)&&R(13);var r=rt(e,n+8),a=et(e,n+16);if(et(e,n-20)==117853008){var o=Pt(e,n-12);et(e,o)==101075792&&(r=et(e,o+32),a=Pt(e,o+48))}if(!r)return s;for(var h=t&&t.filter,l=t&&t.filenameDecoder,f=0;f<r;++f){var c=Vi(e,a,l),d=c[0],u=c[1],g=c[2],p=c[3],m=c[4],x=c[5],b=c[6],y=c[7],w=qi(e,y);a=x,(a>i||w+g>i||d==8&&p>g*1032)&&R(13),(!h||h({name:m,compression:d,mtime:u,attrs:b,size:g,originalSize:p}))&&(d?d==8?s[m]=ji(e.subarray(w,w+g),{out:new _(p)}):R(14,"unknown compression type "+d):s[m]=zt(e,w,w+g))}return s}var Qs=Ai(Vs(),1),Dt=1048576;function D(e,t){if(!e)throw Error(t)}var Nt=e=>{try{return new TextDecoder("utf-8",{fatal:!0}).decode(e)}catch{throw Error("请将表格另存为 UTF-8 或使用 XLSX。")}};function jt(e,t,s,i){D(e,"工作簿不完整，未找到对应的工作表。");let n=new Qs.SaxesParser({xmlns:!1});n.on("error",()=>{throw Error("工作簿 XML 格式异常，请重新导出。")});let r=0,a=o=>o.split(":").pop();n.on("doctype",()=>{throw Error("不支持含 DTD 的工作簿。")}),n.on("opentag",o=>{D(++r<=64,"工作簿 XML 层次过深。"),t(a(o.name),o.attributes)}),n.on("closetag",o=>{r--,s?.(a(o.name))}),i&&(n.on("text",i),n.on("cdata",i)),n.write(Nt(e)).close()}function Qn(e,t,s){let i=0,n=0,r=new Set,a=xs(e,{filter:v=>(D(++n<=2e3,"工作簿包含过多文件。"),/^xl\\/(workbook\\.xml|_rels\\/workbook\\.xml\\.rels|styles\\.xml|sharedStrings\\.xml|worksheets\\/[\\w.-]+\\.xml)$/.test(v.name)?(i+=v.originalSize,D(!r.has(v.name)&&v.size<=e.length&&i<=48*Dt&&(v.compression===8||v.compression===0&&v.originalSize===v.size),"工作簿过大或结构异常，请改用 TSV。"),r.add(v.name),!0):!1)}),o=[],h=new Map,l=[],f=[],c=new Map;jt(a["xl/workbook.xml"],(v,A)=>{v==="sheet"&&o.push({name:A.name,id:A["r:id"]??A[Object.keys(A).find(S=>S.endsWith(":id"))]})});let d=t?o.find(v=>v.name===t):o[0];D(d,"未找到该工作表。"),jt(a["xl/_rels/workbook.xml.rels"],(v,A)=>{v==="Relationship"&&A.Type?.endsWith("/worksheet")&&A.TargetMode!=="External"&&h.set(A.Id,A.Target.startsWith("/")?A.Target.slice(1):"xl/"+A.Target.replace(/^\\.\\//,""))});let u="",g=!1,p=!1,m=!1;a["xl/sharedStrings.xml"]&&jt(a["xl/sharedStrings.xml"],v=>{v==="si"&&(u=""),v==="rPh"&&(p=!0),v==="t"&&!p&&(g=!0)},v=>{v==="rPh"&&(p=!1),v==="t"&&(g=!1),v==="si"&&(D(u.length<=32767&&l.length<5e5,"共享字符串超出限制。"),l.push(u))},v=>{g&&(u+=v)}),a["xl/styles.xml"]&&jt(a["xl/styles.xml"],(v,A)=>{if(v==="numFmt"&&c.set(+A.numFmtId,/[ydhms]/i.test((A.formatCode||"").replace(/"[^"]*"|\\\\.|\\[[^\\]]*\\]/g,""))),v==="cellXfs"&&(m=!0),v==="xf"&&m){let S=+A.numFmtId;f.push(c.get(S)??(S>=14&&S<=22||S>=27&&S<=36||S>=45&&S<=47||S>=50&&S<=58))}},v=>{v==="cellXfs"&&(m=!1)});let x,b=0,y,w;return jt(a[h.get(d.id)],(v,A)=>{if(v==="row"){let S=Number(A.r??b+1);D(!x&&Number.isInteger(S)&&S>b&&S<=1048576,"工作表行号无效。"),x=[],b=S}else if(v==="c"&&x){if(y=x.length,A.r){let S=/^([A-Z]{1,3})(\\d+)$/.exec(A.r);D(S&&Number(S[2])===b,"工作表单元格地址无效。"),y=[...S[1]].reduce((E,P)=>E*26+P.charCodeAt(0)-64,0)-1}D(!w&&y<256&&x[y]==null,"存在重复列或列数超过 256。"),w={type:A.t,style:+A.s,formula:!1},u=""}else w&&(v==="f"&&(w.formula=!0),v==="rPh"&&(p=!0),(v==="v"||v==="t")&&!p&&(g=!0))},v=>{v==="rPh"&&(p=!1),(v==="t"||v==="v")&&(g=!1),v==="c"&&w&&(w.type==="s"&&!w.formula&&(D(/^\\d+$/.test(u)&&l[+u]!=null,"工作簿字符串索引无效。"),u=l[+u]),w.formula?u="=公式":w.type==="e"||w.type==="b"?u="#异常":u&&(w.type==="d"||(!w.type||w.type==="n")&&f[w.style])?u="#日期":u=u.replace(/_x([0-9a-f]{4})_/gi,(A,S)=>String.fromCharCode(parseInt(S,16))),x[y]=u,w=null),v==="row"&&x&&(s(x,b),x=null)},v=>{g&&(u+=v)}),d.name}function Zs(e,t,s){let i=[],n="",r=!1,a=!1,o=1;function h(){i.push(n),n="",a=!1,D(i.length<=256,"表格超过 256 列。")}function l(){h(),s(i,o++),i=[]}for(let f=0;f<e.length;f++){let c=e[f];if(r)c!=='"'?n+=c:e[f+1]==='"'?(n+='"',f++):(r=!1,a=!0);else if(c===t)h();else if(c===\`
\`||c==="\\r")l(),c==="\\r"&&e[f+1]===\`
\`&&f++;else{if(a||c==='"'&&n.length)throw Error("请检查第 "+o+" 行的引号。");c==='"'?r=!0:n+=c}}D(!r,"表格存在未闭合的引号。"),(i.length||n||a)&&l()}var $e=e=>String(e??"").trim().toLowerCase().replace(/[\\s_.-]/g,""),Ge={gene:["gene","id","symbol","genes","geneid","genesymbol","genename","ensembl","ensemblgeneid","entrezid","entrezgene","uniprot","基因","基因名","基因符号","基因编号","基因id","基因名称","标准符号"],score:["score","stat","statistic","metric","t","tstat","wald","排名分数","排序分数","分数","统计量"],fc:["log2foldchange","logfc","log2fc","lfc","avglog2fc","avglogfc","倍数变化"],adj:["adjpval","padj","adjp","padjust","fdr","qvalue","q","校正p值","输入校正p","调整p值"]};function $t(e,t,s,i=!0){let n=e.flatMap((r,a)=>s?r===s?[a]:[]:Ge[t].includes($e(r))?[a]:[]);return D(n.length<2,"发现多个 "+t+" 候选列，请在列名设置中明确指定。"),(i||s)&&D(n.length,"找不到 "+(s||t)+" 列，请检查表头或指定列名。"),n[0]}var je=e=>/^[+-]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?$/i.test(e)&&Number.isFinite(+e);function Ue(e,t="ora",s={}){let i=[],n=0,r="",a=(p,m)=>{let x=Array.from(p,b=>String(b??"").trim());x.some(Boolean)&&(n+=x.reduce((b,y)=>b+y.length,0),D(i.length<=1e5&&n<=16*Dt&&x.every(b=>b.length<=32767),"每次最多 10 万行、256 列、1600 万字符，请精简表格。"),i.push({cells:x,n:m}))},o=e.bytes,h=(e.name||"").split(".").pop().toLowerCase();if(o&&D(o instanceof Uint8Array&&o.length<=12*Dt,"文件需在 12 MiB 以内。"),o&&h==="xlsx")r=Qn(o,s.sheet,a);else{let p=(o?Nt(o):e.text||"").replace(/^\\uFEFF/,"");D(p.trim()&&p.length<=12*Dt,"请提供非空的基因列表或表格。");let m=p.match(/^.*\\S.*$/m)[0],x=m.includes("	")?"	":m.includes(",")?",":null,b=m.split(/[\\s,\\t]/).some(w=>Ge.gene.includes($e(w.replaceAll('"',"")))),y=x&&p.trim().split(/\\r\\n|\\r|\\n/).length>1&&/[a-z]/i.test(m)&&p.split(/\\r\\n|\\r|\\n/).some(w=>w.split(x).slice(1).some(v=>je(v.trim())));if(t==="ora"&&!s.geneColumn&&!b&&!y&&(!o||!["csv","tsv"].includes(h))){let w=0;for(let v of p.split(/\\r\\n|\\r|\\n/)){w++;for(let A of v.split(/[\\s,，;；、]+/))A&&a([A],w)}}else x?Zs(p,x,a):t==="ora"?Zs(p,h==="csv"?",":"	",a):p.split(/\\r\\n|\\r|\\n/).forEach((w,v)=>a(w.trim().split(/\\s+/),v+1))}D(i.length,"找不到有效数据行。");let l=i[0].cells,f=!!s.geneColumn||l.some(p=>Ge.gene.includes($e(p)))||t==="de"||!!s.scoreColumn;f&&i.shift();let c=f?$t(l,"gene",s.geneColumn):0,d,u;return t==="gsea"&&(d=f?$t(l,"score",s.scoreColumn,!1)??$t(l,"fc",void 0,!1):1,D(d!=null,"请提供有方向的 score 分数列或手动指定分数列。名次（如 rank=1）与分数含义不同。")),t==="de"&&(d=$t(l,"fc",s.fcColumn),u=$t(l,"adj",s.adjColumn)),D(new Set([c,d,u].filter(p=>p!=null)).size===[c,d,u].filter(p=>p!=null).length,"请选择不同的基因、分数和校正 P 值列。"),D(i.length&&i.length<=1e5,"请提供 1 至 100000 行数据。"),{data:i.map(({cells:p,n:m})=>{D(!f||p.length<=l.length||!p.slice(l.length).some(Boolean),"第 "+m+" 行列数多于表头，请检查分隔符。"),D(f||p.length<=(t==="gsea"?2:1),"多列表格需要 gene 表头，排名还需 score 列。");let x=p[c]||"";D(x.length<=160,"第 "+m+" 行基因编号过长。");let b={id:x,row:m};if(d!=null){let y=p[d]||"",w=p[u]||"";if(t==="de"&&(!w||/^(na|n\\/a|nan)$/i.test(w)))return b.missing=!0,b;D(je(y),"第 "+m+" 行分数不是有限数值，请核对缺失值、公式或日期。"),b.score=+y,u!=null&&(D(je(w)&&+w>=0&&+w<=1,"第 "+m+" 行校正 P 值无效。"),b.adj=+w)}return b}),sheetName:r,columns:f?[l[c],l[d],l[u]].filter(Boolean):[]}}function mt(e,t,s,i){if(!Number.isInteger(e)||e<t||e>s)throw new RangeError(i+"须为 "+t+" 至 "+s+" 的整数。")}function Xe(e){if(!Array.isArray(e)||e.length>5e5||e.some(t=>typeof t!="string"||!t.trim()))throw new TypeError("请输入有效的基因标识符列表，单个列表最多 50 万项。")}function Ks(e,t,s){if(mt(t,1,5e5,"最小集合大小"),mt(s,t,5e5,"最大集合大小"),!Array.isArray(e)||!e.length||e.length>1e5)throw new RangeError("请选择有效基因集，单次最多 10 万个条目。");let i=0,n=new Set;for(let r of e){if(!r||typeof r.id!="string"||!r.id.trim()||n.has(r.id))throw new TypeError("基因集 ID 不能为空或重复。");if(n.add(r.id),Xe(r.genes),i+=r.genes.length,i>12e6)throw new RangeError("基因集成员总数超过 1200 万，请分库运行。")}}function Js(e,t){return e<t?-1:e>t?1:0}function Yn(e,t,s,i){mt(e,1,5e5,"背景大小"),mt(t,0,e,"集合大小"),mt(s,0,e,"查询大小"),mt(i,0,e,"命中数");let n=Math.max(0,s+t-e),r=Math.min(s,t);if(i<=n)return{p:1,logP:0};if(i>r)return{p:0,logP:-1/0};let a=Math.floor((t+1)*(s+1)/(e+2)),o=1,h=i<=a?1:0,l=1;for(let u=a;u>n;u--)l*=u*(e-t-s+u)/((t-u+1)*(s-u+1)),o+=l,u-1>=i&&(h+=l);l=1;for(let u=a;u<r;u++)l*=(t-u)*(s-u)/((u+1)*(e-t-s+u+1)),o+=l,u+1>=i&&(h+=l);if(h>1e-280){let u=Math.min(1,h/o);return{p:u,logP:Math.log(u)}}let f=0,c=0;for(let u=a;u<i;u++){let g=Math.log((t-u)*(s-u)/((u+1)*(e-t-s+u+1)))-c,p=f+g;c=p-f-g,f=p}l=h=1;for(let u=i;u<r;u++)l*=(t-u)*(s-u)/((u+1)*(e-t-s+u+1)),h+=l;let d=f+Math.log(h/o);return{p:Math.exp(d)||Number.MIN_VALUE,logP:d}}function ti(e,t,s){e.sort((r,a)=>r.p-a.p||a.negLog10P-r.negLog10P||Js(r.id,a.id));let i=1,n=0;for(let r=e.length-1;r>=0;--r){let a=e[r],o=e.length/(r+1);a.p>=1e-280?(i=Math.min(i,a.p*o),n=-Math.log10(i)||0):(n=Math.max(n,a.negLog10P-Math.log10(o)),i=Math.min(i,Math.max(a.p,10**-n))),a.negLog10Q=n,a.q=i}return t.tested=e.length,t.filtered=s-e.length,e.length||t.warnings.push("没有集合满足检验条件，请检查基因标识符、背景和集合大小。"),e.some(r=>r.p===Number.MIN_VALUE)&&t.warnings.push("极小概率按浮点下限显示，精确数量级请查看 negLog10P 和 negLog10Q。"),{rows:e,meta:t}}function ei({genes:e,background:t,terms:s,minSize:i=5,maxSize:n=500}){Ks(s,i,n),Xe(e);let r=t!=null;r&&Xe(t);let a=new Set(r?t:[]);if(!r)for(let u of s){for(let g of u.genes)a.add(g);if(a.size>5e5)throw new RangeError("背景超过 50 万个基因，请缩小范围。")}let o=a.size;if(!o)throw new RangeError("背景为空，请提供全部可测基因，或改用基因库并集。");let h=new Set(e),l=[];for(let u of h)a.has(u)||(l.push(u),h.delete(u));let f=h.size;if(!f)throw new RangeError("查询与背景没有交集，请核实物种、标识符和背景。");let c=[];l.length&&c.push(l.length+" 个查询基因不在背景内，未纳入检验。"),f===o&&c.push("查询覆盖整个背景，无法区分富集。请核对背景是否为全部可测基因。");let d=[];for(let u of s){let g=new Set;for(let w of u.genes)a.has(w)&&g.add(w);let p=g.size;if(p<i||p>n)continue;let m=[];for(let w of g)h.has(w)&&m.push(w);let x=m.length,{p:b,logP:y}=Yn(o,p,f,x);d.push({id:u.id,name:u.name,size:p,hits:x,genes:m,expected:f*p/o,fold:x*o/(f*p),geneRatio:x/f,bgRatio:p/o,p:b,negLog10P:-y/Math.LN10||0})}return d.length&&d.every(u=>!u.hits)&&c.push("符合大小条件的集合均无命中。"),ti(d,{N:o,n:f,customBackground:r,excluded:l,warnings:c,minSize:i,maxSize:n},s.length)}function Kn(e,t){if(!Number.isFinite(t)||t<0||t>2)throw new RangeError("GSEA 权重指数须在 0 至 2 之间。");if(!Array.isArray(e)||e.length<2||e.length>5e5)throw new RangeError("请提供 2 至 50 万个基因的完整排序分数。");for(let h of e)if(!Array.isArray(h)||typeof h[0]!="string"||!h[0].trim()||!Number.isFinite(h[1]))throw new TypeError("排序表的每一行都需要基因名和有限数值。");let s=e.slice().sort((h,l)=>l[1]-h[1]||Js(h[0],l[0])),i=s.length;if(s[0][1]===s[i-1][1])throw new RangeError("全部分数相同，无法排序。");let n=new Map,r=new Float64Array(i),a=Math.max(Math.abs(s[0][1]),Math.abs(s[i-1][1])),o=0;for(let h=0;h<i;h++){let[l,f]=s[h];if(n.has(l))throw new TypeError("排序表中存在重复基因，请先合并重复项。");if(n.set(l,h),h&&s[h-1][1]===f&&o++,r[h]=t===0?1:(Math.abs(f)/a)**t,f&&r[h]<1e-300)throw new RangeError("分数幅度跨度过大，请转换分数或减小权重指数。")}return{order:s,index:n,weights:r,N:i,tied:o}}function Jn(e,t){let s=new Set;for(let i of e){let n=t.get(i);n!==void 0&&s.add(n)}return[...s].sort((i,n)=>i-n)}function si(e,t,s,i,n){let r=s.length-t,a=0,o=0,h=0,l=0,f=0,c=i===0;c&&(i=t);for(let u=0;u<t;u++){let g=e[u],p=(g-u)/r,m=a/i-p;a+=c?1:s[g];let x=a/i-p;if(m<o-1e-12&&(o=m,l=g),x>h+1e-12&&(h=x,f=g+1),n?.points){let b=n.points;b[b.length-1][0]<g&&b.push([g,m]),b.push([g+1,x])}}let d=h+o>=-1e-12;return n&&(n.peak=d?f:l),d?h:o}function tr(e,t,s){let{order:i,weights:n,N:r}=e,a=0;for(let l of t)a+=n[l];let o={uniformFallback:a===0};s&&(o.positions=t.map(l=>l+1),o.points=[[0,0]]);let h=si(t,t.length,n,a,o);return s&&t[t.length-1]<r-1&&o.points.push([r,0]),o.es=h,o.genes=t.filter(l=>h>0?l<o.peak:l>=o.peak).map(l=>i[l][0]),o}function Ys(e,t=0,s=2654435769,i=2246822507){function n(){let r=Math.imul(t,5),a=Math.imul(r<<7|r>>>25,9)>>>0,o=t<<9;return s^=e,i^=t,t^=s,e^=i,s^=o,i=i<<11|i>>>21,a}for(let r=0;r<32;r++)n();return n}function er(e,t,s,i){let{N:n,weights:r}=t,a=[...e.keys()].sort((p,m)=>p-m);if(!a.length)return;let o=a[a.length-1];if(a.reduce((p,m)=>p+m+Math.ceil(n/1024),0)*s>35e7||a.length*s>45e5)throw new RangeError("置换工作量过大，请降低最大集合大小或置换次数，或选择较小的基因库。");for(let p of e.values())p.nullES=new Float64Array(s);let l=Uint32Array.from({length:n},(p,m)=>m),f=new Uint32Array(o),c=new Uint32Array(o),d=new Uint32Array(Math.ceil(n/32)),u=new Uint32Array(Math.ceil(d.length/32)),g=Ys(i);for(let p=0;p<s;p++){let m=Ys(g(),g(),g(),g()),x=0;for(let b of a){for(;x<b;x++){let v=n-x,A=4294967296-4294967296%v,S=m();for(;S>=A;)S=m();let E=x+S%v,P=l[E];f[x]=E,l[E]=l[x],l[x]=P;let F=P>>>5;d[F]|=1<<(P&31),u[F>>>5]|=1<<(F&31)}let y=0,w=0;for(let v=0;v<u.length;v++)for(let A=u[v];A;A&=A-1){let S=(v<<5)+31-Math.clz32(A&-A);for(let E=d[S];E;E&=E-1){let P=(S<<5)+31-Math.clz32(E&-E);c[y++]=P,w+=r[P]}}e.get(b).nullES[p]=si(c,b,r,w)}for(let b=o-1;b>=0;b--){let y=f[b],w=l[b];l[b]=l[y],l[y]=w,d[w>>>5]=0}u.fill(0)}}function qe(e,t){let s=0,i=e.length;for(;s<i;){let n=s+i>>>1;e[n]<t?s=n+1:i=n}return s}function sr({rows:e,nullES:t}){t.sort();let s=qe(t,0),i=0,n=0;for(let r of t)r>0?i+=r:n-=r;for(let r of e){let a=r.es>0;r.direction=a?"positive":"negative",r.sameSign=a?t.length-s:s,r.extreme=a?t.length-qe(t,r.es-1e-12):qe(t,r.es+1e-12),r.nes=r.sameSign?r.es*r.sameSign/(a?i:n):null,r.p=(r.extreme+1)/(r.sameSign+1),r.negLog10P=-Math.log10(r.p)||0}}function ii({ranked:e,terms:t,minSize:s=5,maxSize:i=500,permutations:n=1e3,seed:r=42,weight:a=1}){Ks(t,s,i),mt(n,100,1e4,"置换次数"),mt(r,0,4294967295,"随机种子");let o=Kn(e,a),{N:h,tied:l}=o,f=[];l&&f.push(l+" 行与其他行同分，已按基因标识符升序打破并列，名次可能影响结果。");let c=new Map,d=[];for(let u of t){let g=Jn(u.genes,o.index),p=g.length;if(p<s||p>i||p===h)continue;let m=tr(o,g,!1),x={id:u.id,name:u.name,size:p,hits:m.genes.length,...m};d.push(x),c.has(p)||c.set(p,{rows:[]}),c.get(p).rows.push(x)}er(c,o,n,r);for(let u of c.values())sr(u);return d.some(u=>u.uniformFallback)&&f.push("部分集合的命中权重全为零，已按等权计算，并标记 uniformFallback。"),d.some(u=>!u.sameSign)&&f.push("部分集合没有同号置换分数，无法估计 NES，已留空并将 P 值设为 1。"),d.some(u=>u.sameSign>0&&u.sameSign<20)&&f.push("部分集合的同号置换少于 20 次，NES 和 P 值不稳定。"),d.some(u=>u.sameSign>0&&!u.extreme)&&f.push("部分 P 值达到当前置换分辨率下限，增加置换次数有助于区分极小概率。"),ti(d,{N:h,n:h,tied:l,warnings:f,minSize:s,maxSize:i,permutations:n,seed:r,weight:a},t.length)}var ir={species:"human",library:"reactome-human",mode:"ora",minSize:5,maxSize:500,alpha:.05,weight:1,permutations:1e3,seed:42,direction:"up",absFC:1,adjP:.05};var Gt=async e=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",e)),t=>t.toString(16).padStart(2,"0")).join("");function nr(e,t,s){let i=new Map,n=new Map,r=new Map;function a(o,h,l){if(!h)return;let f=h.toUpperCase(),c=o.get(f);if(!c)o.set(f,l);else if(c!==l){let d=Array.isArray(c)?c:[c];d.includes(l)||d.push(l),o.set(f,d)}}for(let o of e.split(\`
\`)){if(!o.startsWith(t==="human"?"HGNC:":"MGI:"))continue;let[h,l,,,f,c,d,u,g]=o.split("	");a(i,l,l);for(let p of[h,d,u,g])for(let m of p.split("|"))a(n,m,l);for(let p of[f,c])for(let m of p.split("|"))a(r,m,l)}for(let o of s)a(i,o,o);return o=>{let h=o.toUpperCase().replace(/^(?:ENTREZ|GENEID|NCBI GENE|ENSEMBL|UNIPROT):\\s*/,"").replace(/^(ENS(?:MUS)?G[0-9]+)\\.\\d+$/,"$1"),l=i.get(h),f=n.get(h),c=r.get(h),d=Array.isArray(l)&&l.includes(o)?o:l??f??c;return d?Array.isArray(d)?{status:"多个候选",note:d.join(" / ").slice(0,1e3)}:{symbol:d,status:"已映射",note:l?o===d?"现行符号":"按符号忽略大小写":f?"数据库编号":"别名或曾用名，请复核"}:{status:"未匹配",note:"请检查物种、拼写和编号版本"}}}function rr(e){D(e?.length&&e.length<=24*Dt,"请选择 24 MiB 以内的 GMT 文件。");let t=[],s=0;for(let i of Nt(e).split(/\\r?\\n/)){if(!i.trim()||i.startsWith("#"))continue;let[n,r,...a]=i.split("	").map(h=>h.trim());D(n&&n.length<=240&&r?.length<=1e3&&a.length&&a.every(h=>h.length<=160),"GMT 每行需用制表符分隔集合名、说明和基因编号。");let o=[...new Set(a.filter(Boolean))];s+=o.length,D(o.length&&s<=25e5&&t.length<25e3,"GMT 需含非空集合，最多 25000 项、250 万条成员关系。"),t.push({id:n,name:!r||/^(?:na$|https?:\\/\\/)/i.test(r)?n:r,genes:o})}return D(t.length,"GMT 为空。"),t}var We=e=>e.bytes||new TextEncoder().encode(e.text);function ni(e,t,s,i,n){let r=new Map,a=[];for(let o of e){let l=!o.id||/^[=#]|^\\d{1,4}[-/]\\d{1,2}[-/]\\d{1,4}$|^\\d{1,2}[-/](jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)$/i.test(o.id)?{status:"空值或格式异常",note:"请核对原始单元格"}:t(o.id),f={...o,symbol:"",included:!1,...l};if(a.push(f),!!f.symbol){if(r.has(f.symbol)){D(s==="ora",n+"的第 "+o.row+" 行与第 "+r.get(f.symbol)+" 行映射到同一基因 "+f.symbol+"，请合并后再计算。"),f.status="重复",f.note="与第 "+r.get(f.symbol)+" 行相同";continue}if(r.set(f.symbol,o.row),s==="de"){if(o.missing){f.status="缺校正 P 值",f.note="未计入已检验背景";continue}if(o.adj>i.adjP||o.score===0||Math.abs(o.score)<i.absFC||i.direction==="up"&&o.score<=0||i.direction==="down"&&o.score>=0){f.status="仅背景";continue}}f.included=!0,f.status="纳入"}}return a}var ri=e=>e.filter(t=>t.included).map(t=>t.symbol),oi=e=>{let t={};for(let s of e)t[s.status]=(t[s.status]||0)+1;return t};async function ai(e,t){let{input:s,background:i,gmt:n}=e,r={...ir,...e.opts},{mode:a,species:o,library:h,alpha:l,minSize:f,maxSize:c,direction:d,adjP:u,absFC:g,permutations:p,weight:m,seed:x}=r;D(["ora","gsea","de"].includes(a)&&["human","mouse","custom"].includes(o),"不支持的方法或物种。"),D(Number.isFinite(l)&&l>0&&l<=1,"BH 阈值需大于 0 且不超过 1。"),D(!i||a==="ora","排名或差异表模式已定义自己的背景。"),a==="de"&&D(Number.isFinite(u)&&u>=0&&u<=1&&Number.isFinite(g)&&g>=0&&["up","down","both"].includes(d),"请核对差异筛选方向、效应阈值和校正 P 阈值。");let b=Ue(s,a,r),y=o==="custom";D(y===(h==="custom"),"自定义 GMT 请使用自定义物种。");let w=[],v,A,S;if(y){D(n,"自定义分析需要 GMT。");let C=We(n);v=rr(C),A={name:"自定义 GMT",species:o,id:"custom",version:"用户提供",source:n.name||"GMT",sha256:await Gt(C),terms:v.length},w.push("自定义 GMT 按原始编号精确匹配，区分大小写，未转换物种或别名。")}else{A=es.find(T=>T.id===h&&T.species===o),D(A,"请为所选物种指定匹配的数据库，可先查询 pathwaylens_catalog。");let[C,z]=await Promise.all([t(h),t("identities")]);D(await Gt(C)===A.sha256&&await Gt(z)===le.sha256,"数据库校验失败，请重新安装完整插件。"),v=JSON.parse(Nt(Ce(C))).map(([T,W,dt])=>({id:T,name:W,genes:dt})),S=Nt(Ce(z)),h==="reactome-mouse"&&w.push("小鼠 Reactome 本版为 IEA 计算推断注释。")}let E=new Set;for(let C of v)for(let z of C.genes)E.add(z);y&&(A.genes=E.size);let P=y?C=>({symbol:C,note:"原始编号"}):nr(S,o,E),F=ni(b.data,P,a,r,"输入表"),k=i?Ue(i,"ora",{geneColumn:r.backgroundColumn,sheet:r.backgroundSheet}):null,O=k?ni(k.data,P,"ora",r,"背景"):[],tt=a==="de"?F.filter(C=>C.included||C.status==="仅背景").map(C=>C.symbol):i?ri(O):void 0,X=ri(F);D(X.length,a==="de"?"筛选后没有可用基因，请核对物种、列名和阈值。":"没有可用基因，请核对物种及编号。");let H=a==="gsea"?F.filter(C=>C.included).map(C=>[C.symbol,C.score]):void 0,G=H?ii({terms:v,ranked:H,minSize:f,maxSize:c,permutations:p,seed:x,weight:m}):ei({terms:v,genes:X,background:tt,minSize:f,maxSize:c}),{rows:I,meta:j}=G;if(H){j.byDirection={};for(let C of["positive","negative"]){let z=I.filter(W=>W.direction===C),T=z[0];j.byDirection[C]={tested:z.length,significant:z.filter(W=>W.q<=l).length,first:T?{id:T.id,name:T.name,es:T.es,nes:T.nes,p:T.p,q:T.q,genes:T.genes.slice(0,40),hits:T.hits}:null}}}let U=new Set(j.excluded||[]);for(let C of F)C.included&&U.has(C.symbol)&&(C.included=!1,C.status="背景外");for(let C of[...F,...O])C.symbol&&!E.has(C.symbol)&&(C.note+=" · 库中无注释");if(H){let C=new Set(X),z=new Map(v.map(T=>[T.id,T.genes]));for(let T of I)T.members=z.get(T.id).filter(W=>C.has(W));X.length<100&&w.push("排序表少于 100 个基因。正式分析请使用全部通过质控的可排序基因。")}else tt||w.push("背景为所选库的全部已注释基因。正式分析优先使用本实验全部可测基因。");let ut=F.filter(C=>!C.symbol).length,Z=F.filter(C=>C.note.startsWith("别名")).length;Z&&w.push(Z+" 行按唯一别名或曾用名转换，请在输入核对中复核。"),ut&&w.push(ut+" 行因未匹配、歧义或格式异常而排除。"),O.some(C=>!C.symbol)&&w.push("自定义背景存在未能映射的编号，请检查背景核对表。");let st={minSize:f,maxSize:c,alpha:l,columns:b.columns.join(" / "),sheet:b.sheetName,...a==="de"?{direction:d,absFC:g,adjP:u}:a==="gsea"?{permutations:p,weight:m,seed:x}:{},inputSha256:await Gt(We(s)),...i?{backgroundSha256:await Gt(We(i)),backgroundName:i.name||"粘贴输入",backgroundColumn:k.columns[0],backgroundSheet:k.sheetName}:{}};return Object.assign(j,{mode:a,species:o,library:A,alpha:l,significant:I.filter(C=>C.q<=l).length,inputCount:F.length,backgroundType:H?"完整排名":a==="de"?"差异表中有校正 P 值且映射成功的基因":i?"自定义背景":"库内并集",idSnapshot:y?"原始编号":le.snapshot,parameters:st,inputName:s.example?"合成示例数据":s.name||"粘贴输入",example:!!s.example,warnings:[...w,...j.warnings],counts:oi(F),backgroundCounts:oi(O),annotated:F.filter(C=>C.included&&E.has(C.symbol)).length,version:"0.1.0"}),{rows:I,meta:j,audit:F,backgroundAudit:O,ranked:H,background:H?void 0:tt??[...E].sort()}}var ne=1048576,or='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',Ze="http://schemas.openxmlformats.org/spreadsheetml/2006/main",li="http://schemas.openxmlformats.org/officeDocument/2006/relationships",hi="http://schemas.openxmlformats.org/package/2006",ar="application/vnd.openxmlformats-officedocument.spreadsheetml.",Ut="14344E",bt="097968",Ye={ora:"ORA",de:"差异表 ORA",gsea:"预排序 GSEA"},Ke={human:"人",mouse:"小鼠",custom:"自定义"},ct=()=>{throw new RangeError("报告过大，请缩小集合范围或按库分别导出。")},Mt=e=>e?"是":"否",Qe=e=>e>45e4,wt="ABCDEFGHIJKLMNOPQRSTUVWXYZ",ci=e=>String(e??"").replace(/[\\u0000-\\u001f\\ufffe\\uffff\\ud800-\\udfff]/gu," "),Je=(e,t)=>e.length<=t?e:e.slice(0,t-10).replace(/[\\ud800-\\udbff]$/,"")+"…（已截短）",ui=e=>ci(Je(String(e??""),32767)),lr=e=>ui(e).replace(/_(?=x[0-9a-f]{4}_)/gi,"_x005F_").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function Ve(e){if(typeof e=="number")return Number.isFinite(e)?String(e):"";let t=ui(e);return/^[\\s\\p{Cf}]*[=+\\-@＝＋－＠]/u.test(t)&&(t="'"+Je(t,32766)),'"'+t.replaceAll('"','""')+'"'}function di(e,t){(!Array.isArray(e)||e.length>1e5)&&ct();let s=0,i=0;for(let n of e){let r=t&&n.members?n.members:n.genes;(!Array.isArray(r)||(s+=r.length)>12e6)&&ct();for(let a of r)(typeof a!="string"||a.length>4096||(i+=a.length+2)>96*ne)&&ct()}return s}function*re(e,t=!1){let s=[],i=2;for(let n of e){let r=t?JSON.stringify(n):n;s.length&&i+r.length+2>24e3&&(yield t?"["+s.join(",")+"]":s.join("; "),s=[],i=2),s.push(r),i+=r.length+2}s.length&&(yield t?"["+s.join(",")+"]":s.join("; "))}function pi(e){let t=e.mode==="gsea";return[["条目 ID",24,"id",s=>s.id],["条目名称",58,"text",s=>s.name],["显著",11,"badge",s=>Mt(s.q<=e.alpha)],["P 值",17,"sci",s=>s.p],["BH q 值",17,"sci",s=>s.q],["集合大小 K",16,"int",s=>s.size],[t?"核心成员数":"命中数 k",16,"int",s=>s.hits],...t?[["方向",13,"text",s=>s.es>0?"高分端":"低分端"],["ES",14,"dec",s=>s.es],["NES",14,"dec",s=>s.nes],["峰位",12,"int",s=>s.peak],["同号次数",15,"int",s=>s.sameSign],["极端次数",15,"int",s=>s.extreme],["等权回退",14,"text",s=>Mt(s.uniformFallback)]]:[["富集倍数 Fold",19,"dec",s=>s.fold],["期望命中数",17,"dec",s=>s.expected],["命中比例 k/n",18,"pct",s=>s.geneRatio],["背景比例 K/N",18,"pct",s=>s.bgRatio]],["−log10 P",16,"dec",s=>s.negLog10P],["−log10 BH q",18,"dec",s=>s.negLog10Q]]}function gi(e){let t=e.library.id??"";if(t==="custom")return"用户提供的基因集";let s=t.startsWith("go-"),i=[s?"© Gene Ontology Consortium，已筛选并合并祖先注释":e.library.name+" · CC0 1.0，已筛选并映射"];return e.species==="mouse"&&i.push("Mouse Genome Informatics, The Jackson Laboratory, Bar Harbor, Maine, USA"),e.species==="human"&&i.push("HGNC · CC0"),(s||e.species==="mouse")&&i.push("GO / MGI 数据适用 CC BY 4.0 https://creativecommons.org/licenses/by/4.0/"),i.join(" | ")}function mi(e,t=e.rows){di(t,!1);let s=e.meta,i=pi(s),n=i.map(u=>u[0]),r=s.library,a=[(s.example?"合成示例 · ":"")+Ye[s.mode],Ke[s.species],r.name,r.version,r.id==="custom"?r.sha256:r.source,gi(s),s.N,s.n,s.alpha],o=1;for(let u of t){let g=0;for(let p of re(u.genes))g++;o=Math.max(o,g)}((o+i.length+a.length)*t.length>5e6||o>16e3)&&ct();let h=s.mode==="gsea"?"核心成员":"命中基因";for(let u=1;u<=o;u++)n.push(h+(o===1?"":" "+u));let l=[...n,"分析模式","物种","基因库","版本","来源或 GMT SHA-256","署名与许可","背景 N","有效查询或排名 n","BH 阈值"],f=","+a.map(Ve).join(",")+\`\\r
\`,c=["\\uFEFF"+l.map(Ve).join(",")+\`\\r
\`],d=c[0].length;for(let u of t){let g=i.map(m=>m[3](u));for(let m of re(u.genes))g.push(m);for(;g.length<n.length;)g.push("");let p=g.map(Ve).join(",")+f;(d+=p.length)>48*ne&&ct(),c.push(p)}return c.join("")}function hr(){let e=[],t=0,s=0,i,n="",r=new vs((o,h)=>{if(o)throw o;(t+=h.length)>64*ne&&ct(),e.push(h)});function a(o,h=!1){if(n+=o,!h&&n.length<65536)return;let l=Zt(n);(s+=l.length)>384*ne&&ct(),i.push(l,h),n=""}return{open(o,h){i=new ms(o,{level:3}),i.mtime=new Date(2020,0,1),r.add(i),a(or+(h??""),h!==void 0)},write:a,finish(){r.end();let o=new Uint8Array(t),h=0;for(let l of e)o.set(l,h),h+=l.length;return o}}}function fr(){let e=[[10,"213D50"],[10,"FFFFFF",!0],[17,"FFFFFF",!0],[11,"FFFFFF"],[10,bt,!0],[18,Ut,!0],[10,Ut,!0]].map(([o,h,l])=>"<font>"+(l?"<b/>":"")+'<sz val="'+o+'"/><color rgb="FF'+h+'"/><name val="Microsoft YaHei"/></font>').join(""),t=["none","gray125",Ut,bt,"F0F6FA","DFF3EE","F5F8FC"].map((o,h)=>h<2?'<fill><patternFill patternType="'+o+'"/></fill>':'<fill><patternFill patternType="solid"><fgColor rgb="FF'+o+'"/><bgColor indexed="64"/></patternFill></fill>').join(""),s=[];function i(o,h,l,f=0,c=!1){s.push('<xf numFmtId="'+f+'" fontId="'+o+'" fillId="'+h+'" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1" applyNumberFormat="1"><alignment horizontal="'+l+'" vertical="center" '+(l==="center"?"":'indent="1" ')+(c?'wrapText="1" ':"")+"/></xf>")}i(0,0,"left"),i(1,2,"left"),i(2,2,"left"),i(3,3,"left"),i(4,5,"center"),i(5,4,"center",3),i(1,3,"left"),i(0,4,"left",0,!0),i(4,5,"center");let n=[["text",0,"left"],["id",49,"left",6],["int",3,"right"],["dec",164,"right"],["sci",165,"right"],["pct",166,"right"],["wrap",0,"left"],["badge",0,"center"]],r={};for(let[o,h,l,f=0]of n){r[o]=s.length;for(let c of[0,6])i(f,c,l,h,o==="wrap")}return{xml:'<styleSheet xmlns="'+Ze+'"><numFmts count="3"><numFmt numFmtId="164" formatCode="0.0000"/><numFmt numFmtId="165" formatCode="0.0000E+00"/><numFmt numFmtId="166" formatCode="0.0000%"/></numFmts><fonts count="7">'+e+'</fonts><fills count="7">'+t+'</fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="'+s.length+'">'+s.join("")+'</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>',indices:r}}var fi=fr();function cr(e,t,s){let i='<c r="'+e+'" s="'+s+'"';if(t==null||t==="")return i+"/>";if(typeof t=="number"){if(!Number.isFinite(t))return i+"/>";if(t===0||Math.abs(t)>=22250738585072014e-324&&Math.abs(t)<=999999999999999e293)return i+"><v>"+t+"</v></c>";t=t===Number.MIN_VALUE?"<1E-323":String(t)}return i+' t="inlineStr"><is><t xml:space="preserve">'+lr(t)+"</t></is></c>"}function ur(){let e=hr(),t=[];function s(r,a,o,h,l){(!Number.isSafeInteger(a)||a>1048576||a<1||o.length>26)&&ct(),t.push(r),e.open("xl/worksheets/sheet"+t.length+".xml");let f="A1:"+wt[o.length-1]+a,c=h==null?"":"<pane "+(h?'xSplit="'+h+'" ':"")+'ySplit="1" topLeftCell="'+wt[h]+'2" activePane="bottom'+(h?"Right":"Left")+'" state="frozen"/>',d=o.map(([,g],p)=>'<col min="'+(p+1)+'" max="'+(p+1)+'" width="'+g+'" customWidth="1"/>').join("");e.write('<worksheet xmlns="'+Ze+'"><sheetPr><tabColor rgb="FF'+l+'"/><pageSetUpPr fitToPage="1"/></sheetPr><dimension ref="'+f+'"/><sheetViews><sheetView workbookViewId="0" showGridLines="0" zoomScale="90">'+c+'</sheetView></sheetViews><sheetFormatPr defaultRowHeight="20"/><cols>'+d+"</cols><sheetData>");let u=0;return{row(g,p,m){let x=++u,b='<row r="'+x+'"'+(p?' ht="'+p+'" customHeight="1"':"")+">";for(let y=0;y<g.length;y++){if(m&&!(y in g))continue;let w=o[y][2]??"text";w==="dec"&&g[y]&&Math.abs(g[y])<1e-4&&(w="sci");let v=m??(w==="badge"&&g[y]==="是"?8:fi.indices[w]+x%2);b+=cr(wt[y]+x,g[y],v)}e.write(b+"</row>")},close(g=""){if(u!==a)throw new Error("工作表行数校验失败。");e.write("</sheetData>"+(h==null?"":'<autoFilter ref="'+f+'"/>')+g+'<pageMargins left="0.3" right="0.3" top="0.5" bottom="0.5" header="0.2" footer="0.2"/><pageSetup orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>',!0)}}}function i(r,a,o,h,l=1,f=Ut,c=-1){let d=s(r,o+1,a,l,f);d.row(a.map(g=>g[0]),30,1);for(let g of h){let p=a[0][3]?a.map(m=>m[3](g)):g;d.row(p,r==="参数与来源"?38:0)}let u=wt[c]+"2:"+wt[c]+(o+1);d.close(c<0||!o?"":'<conditionalFormatting sqref="'+u+'"><cfRule type="dataBar" priority="1"><dataBar><cfvo type="num" val="0"/><cfvo type="max"/><color rgb="FF70C9B2"/></dataBar></cfRule></conditionalFormatting>')}function n(){let r=h=>'<Relationships xmlns="'+hi+'/relationships">'+h.map(([l,f],c)=>'<Relationship Id="rId'+(c+1)+'" Type="'+li+"/"+l+'" Target="'+f+'"/>').join("")+"</Relationships>";e.open("_rels/.rels",r([["officeDocument","xl/workbook.xml"]]));let a=t.map((h,l)=>"worksheets/sheet"+(l+1)+".xml");e.open("xl/_rels/workbook.xml.rels",r([...a.map(h=>["worksheet",h]),["styles","styles.xml"]])),e.open("xl/workbook.xml",'<workbook xmlns="'+Ze+'" xmlns:r="'+li+'"><bookViews><workbookView activeTab="0"/></bookViews><sheets>'+t.map((h,l)=>'<sheet name="'+h+'" sheetId="'+(l+1)+'" r:id="rId'+(l+1)+'"/>').join("")+"</sheets></workbook>"),e.open("xl/styles.xml",fi.xml);let o=(h,l)=>'<Override PartName="/xl/'+h+'" ContentType="'+ar+l+'+xml"/>';return e.open("[Content_Types].xml",'<Types xmlns="'+hi+'/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+o("workbook.xml","sheet.main")+o("styles.xml","styles")+a.map(h=>o(h,"worksheet")).join("")+"</Types>"),e.finish()}return{sheet:s,table:i,finish:n}}function dr(e,{meta:t,rows:s},i,n){let r=t.mode==="gsea",a=[["序号",10,"int"],["条目 ID",23,"id"],["条目名称",49,"wrap"],[r?"核心数":"命中数",13,"int"],[r?"ES":"期望数",14,"dec"],[r?"NES":"富集倍数",15,"dec"],["P 值",17,"sci"],["BH q 值",17,"sci"]],o=[],h=[];function l(d,u,g){let p=o.push([[d],u,g]);h.push("A"+p+":H"+p)}l("PathwayLens    /    基因富集分析",42,2),l([Ye[t.mode],Ke[t.species],t.library.name,t.library.version,Je(ci(t.inputName),38)].filter(Boolean).join("     ·     "),29,3);for(let[d,u]of[[["输入行数",r?"有效排名基因":"有效查询基因","检验集合数","显著集合数"],4],[[t.inputCount,t.n,s.length,i],5]]){let g=[];for(let m=0;m<4;m++)g[2*m]=d[m];let p=o.push([g,u===5?36:25,u]);for(let m=0;m<8;m+=2)h.push(wt[m]+p+":"+wt[m+1]+p)}l("背景 N = "+t.N+"    ·    "+t.backgroundType+"    ·    集合大小 "+t.minSize+"–"+t.maxSize+"    ·    显著阈值 BH q ≤ "+t.alpha,31,7);let f=s.filter(d=>d.hits>0).slice(0,10);if(l(f.length?"命中条目速览    /    按 P 值升序列出前 "+f.length+" 项，显著性以 BH q 为准":"本次没有符合条件的命中条目",26,6),f.length&&(o.push([a.map(d=>d[0]),27,1]),f.forEach((d,u)=>o.push([[u+1,d.id,d.name,d.hits,r?d.es:d.expected,r?d.nes:d.fold,d.p,d.q],36]))),l("如何核对结果",26,6),l(r?"正 ES 表示集合偏向高分端，负 ES 表示偏向低分端。NES 由同号随机集合分数归一化。BH q 为名义 P 的多重校正值。":"富集倍数等于实际命中数除以期望命中数。单侧超几何检验纳入所有合格集合，零命中集合也参与 BH 校正。",34,7),l("在“全部结果”中按条目 ID 查找统计量。“显著结果”仅包含达到当前阈值的条目。请在“映射审计”中核对输入。",34,7),n&&l("成员关系超过 45 万条。“成员分段”按条目保存完整 JSON 列表，按分段序号合并可还原原始成员。",33,7),l("研究用途。富集提示统计关联，解读时须结合实验设计、背景覆盖和基因集之间的重叠。",28,7),t.warnings?.length){l("本次分析提示",26,6);for(let d of t.warnings)l(d,33,7)}let c=e.sheet("分析概览",o.length,a,null,bt);for(let d of o)c.row(...d);c.close('<mergeCells count="'+h.length+'">'+h.map(d=>'<mergeCell ref="'+d+'"/>').join("")+"</mergeCells>")}function pr(e,t,s,i,n){let r=pi(t),a=[...r,[t.mode==="gsea"?"核心成员":"命中基因",75,"text",o=>{let h=re(o.genes),l=h.next().value;return h.next().done?l:l+" … （完整列表见“"+n+"”）"}]];e.table("全部结果",a,s.length,s,1,Ut,r.length-1),e.table("显著结果",a,i.length,i,1,bt,r.length-1)}function gr(e,t,s,i,n){let r=s!=null;if(Qe(i)){function*l(){for(let c of t){let d=r?c.members?[["核心",c.genes],["全部匹配",c.members]]:[["核心",c.genes]]:[["命中",c.genes]];for(let[u,g]of d){let p=0;for(let m of re(g,!0))yield[c.id,u,++p,m]}}}let f=0;for(let c of l())f++;e.table(n,[["条目 ID",27,"id"],["成员类型",17],["分段序号",16,"int"],["成员列表（JSON 数组）",95]],f,l(),1,bt);return}let a=[["条目 ID",28,"id"],[r?"集合成员":"命中基因",27,"id"]];r&&a.push(["核心成员",15,"badge"],["排名",15,"int"],["排序分数",20,"sci"]),a.push(["BH q 值",18,"sci"]);let o=r?new Map(s.map(([l],f)=>[l,f])):null;function*h(){for(let l of t)if(r){let f=new Set(l.genes);for(let c of l.members??l.genes){let d=o.get(c);yield[l.id,c,Mt(f.has(c)),d==null?null:d+1,s[d]?.[1],l.q]}}else for(let f of l.genes)yield[l.id,f,l.q]}e.table(n,a,i,h(),1,bt)}function mr(e,t,s){let{audit:i=[],backgroundAudit:n=[],meta:r}=t,a=[["原表行号",16,"int",h=>h.row],["原始编号",28,"id",h=>h.id],["标准符号",22,"id",h=>h.symbol],["处理状态",19,"text",h=>h.status],["纳入",12,"badge",h=>Mt(h.included)],["核对说明",55,"text",h=>h.note]],o=[];if(r.mode==="de"&&o.push(["log2FC",18,"sci",h=>h.score],["输入校正 P",18,"sci",h=>h.adj]),s&&o.push(["排序分数",19,"sci",h=>h.score]),e.table("映射审计",[...a,...o],i.length,i),s)e.table("完整排名",[["排名",16,"int",h=>h[0]],["标准符号",30,"id",h=>h[1]],["排序分数",24,"sci",h=>h[2]]],s.length,s.map(([h,l],f)=>[f+1,h,l]));else if(n.length)e.table("背景审计",a,n.length,n);else if(r.mode==="de"){let h=i.filter(l=>l.included||l.status==="仅背景");e.table("背景审计",[...a.slice(0,4),["入选查询",16,"badge",l=>Mt(l.included)],...o],h.length,h)}else if(t.background?.length){let h=new Set(i.filter(l=>l.included).map(l=>l.symbol));e.table("背景审计",[["背景成员",32,"id",l=>l],["入选查询",20,"badge",l=>Mt(h.has(l))]],t.background.length,t.background)}else{let h=[["背景定义",r.backgroundType],["背景基因数 N",r.N],["基因库",r.library.name],["库版本",r.library.version],["背景外查询数",r.excluded?.length||0],...(r.excluded??[]).map(l=>["背景外查询",l])];e.table("背景审计",[["项目",27,"id"],["值",70]],h.length,h)}}function vr(e,t){let s=t.library,i=[["分析","PathwayLens 版本",t.version],["分析","分析模式",Ye[t.mode]],["分析","物种",Ke[t.species]],["分析","输入",t.inputName],["分析","有效查询或排名基因 n",t.n],["分析","其中有注释的基因",t.annotated],["分析","背景",t.backgroundType],["分析","背景大小 N",t.N],["分析","已检验集合",t.tested],["分析","未通过检验条件",t.filtered],["分析","校正范围","全部合格集合，采用 Benjamini–Hochberg 法校正。"],["分析","计算方法",t.mode==="gsea"?"预排序加权 ES，同号置换尾概率使用加一修正。":"单侧超几何检验，使用包含实际命中数的上尾概率。"],["分析","精度","极小概率可查 −log10 列。Excel 无法表示的超小数值以文本保存。"],["基因库","库 ID",s.id],["基因库","名称",s.name],["基因库","版本",s.version],["基因库","来源",s.source],["基因库","DOI",s.doi],["基因库","SHA-256",s.sha256],["基因库","上游许可",s.license],["基因库","证据代码",s.evidence],["基因库","署名与改动说明",gi(t)],["基因库","原始集合数",s.terms],["基因库","原始基因数",s.genes],["标识符","映射快照",t.idSnapshot]],n={minSize:"最小集合大小",maxSize:"最大集合大小",alpha:"显著阈值 BH q",columns:"选用列",sheet:"工作表",direction:"差异方向",absFC:"最小 |log2FC|",adjP:"输入校正 P 上限",permutations:"置换次数",weight:"权重指数",seed:"随机种子",inputSha256:"输入 SHA-256",backgroundSha256:"背景 SHA-256"},r={minSize:t.minSize,maxSize:t.maxSize,alpha:t.alpha,permutations:t.permutations,weight:t.weight,seed:t.seed,...t.parameters};for(let[o,h]of Object.entries(r)){let l=o==="direction"?{up:"上调",down:"下调",both:"双向"}[h]??h:h;i.push(["参数",n[o]??o,l])}t.tied!=null&&i.push(["排名","同分额外行数",t.tied]);for(let[o,h]of Object.entries(t.counts??{}))i.push(["输入行统计",o,h]);for(let[o,h]of Object.entries(t.backgroundCounts??{}))i.push(["背景行统计",o,h]);for(let[o,h]of(t.warnings??[]).entries())i.push(["提示",o+1,h]);let a=i.filter(([,,o])=>o!=null&&o!=="").map(([o,h,l])=>[o,h,typeof l=="object"?JSON.stringify(l):l]);e.table("参数与来源",[["类别",18,"id"],["项目",31],["记录值",86,"wrap"]],a.length,a,1,bt)}function vi(e){let{meta:t,rows:s}=e,i=t.mode==="gsea";for(let l of[e.audit,e.backgroundAudit,e.ranked,e.background])l&&(!Array.isArray(l)||l.length>5e5)&&ct();let n=di(s,i),r=s.filter(l=>l.q<=t.alpha),a=i?(e.ranked??[]).slice().sort((l,f)=>f[1]-l[1]||(l[0]<f[0]?-1:l[0]>f[0]?1:0)):null,o=Qe(n)?"成员分段":i?"集合与核心成员":"命中成员",h=ur();return dr(h,e,r.length,Qe(n)),pr(h,t,s,r,o),gr(h,s,a,n,o),mr(h,e,a),vr(h,t),h.finish()}self.onmessage=async({data:e})=>{try{if(e.export){let t=e.export==="xlsx"?vi(e.result):mi(e.result,e.rows);self.postMessage({out:t})}else{let t=await ai(e.job,s=>{let i=atob(e.packed[s]),n=new Uint8Array(i.length);for(let r=0;r<i.length;r++)n[r]=i.charCodeAt(r);return n});self.postMessage({result:t})}}catch(t){self.postMessage({error:t.message||String(t)})}};})();
`],{type:"text/javascript"})),O;try{O=new Worker(_)}finally{URL.revokeObjectURL(_)}k.worker=O,O.onerror=j=>G({error:j.message||"本机工作线程未启动，请检查 DSH 版本。"}),O.onmessage=j=>G(j.data),O.postMessage(m)}catch(_){b.current===k&&(C(),f(_.message))}}function D(g){S("run",{job:g},({result:m})=>{let y={result:m,job:g};e.job=g,e.completed=y,a(y),A.current?.clientWidth<830&&A.current.querySelector(".pl-results")?.scrollIntoView({block:"start"})})}function W(g,m){let y="PathwayLens-"+v.meta.mode+"-"+v.meta.library.id+"."+g;S("export",{export:g,result:v,rows:m},({out:k})=>Dt(k,y,g==="csv"?"text/csv;charset=utf-8":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"))}return(0,d.useEffect)(()=>(e.job||D(s),()=>{b.current?.worker?.terminate(),b.current=null}),[]),d.default.createElement("div",{ref:A,className:"pl-app",onKeyDown:g=>{g.key==="Escape"&&x(!1)}},d.default.createElement("style",null,Ye),d.default.createElement("div",{className:"pl-shell"},d.default.createElement("header",{className:"pl-header pl-row"},d.default.createElement("div",{className:"pl-line pl-brand"},d.default.createElement("img",{src:Ze,width:"38",height:"38",alt:""}),d.default.createElement("h1",null,"Pathway",d.default.createElement("span",null,"Lens")),d.default.createElement("i",null),d.default.createElement("b",null,"基因富集分析")),d.default.createElement("div",{className:"pl-line"},d.default.createElement("span",{className:"pl-local"},d.default.createElement("em",null),"离线计算"),d.default.createElement("button",{className:"pl-btn",onClick:()=>x(!0)},d.default.createElement(M,{name:"info"}),"方法与版本"))),d.default.createElement("div",{className:"pl-main"},d.default.createElement(ze,{job:s,edit:F,run:D,cancel:C,busy:l,error:f}),d.default.createElement("main",{className:"pl-results"},p&&d.default.createElement("div",{className:"pl-error",role:"alert"},p),l&&d.default.createElement("div",{className:"pl-progress",role:"status"},d.default.createElement("span",null),l==="run"?"正在核对输入并计算富集结果…":"正在整理报告…"),v?d.default.createElement(Qe,{key:v.meta.parameters.inputSha256+v.meta.library.id+v.meta.mode,result:v,demo:v.meta.example,report:W,busy:l,error:f}):!l&&d.default.createElement("section",{className:"pl-card pl-empty"},d.default.createElement(M,{name:"plot",size:42}),d.default.createElement("h2",null,n?"输入或参数已改变":"开始分析"),d.default.createElement("p",null,s.opts.mode==="gsea"?"请使用包含基因和有符号分数的完整排名。":s.opts.mode==="de"?"请使用完整差异表达表，检查列名和方向。":"粘贴基因列表，选择合适的物种、基因集库和背景。"),d.default.createElement("button",{className:"pl-primary",onClick:()=>D(s)},"运行 ",st[s.opts.mode]),n&&d.default.createElement("button",{className:"pl-btn",onClick:()=>{e.job=n.job,i(n.job),f("")}},d.default.createElement(M,{name:"undo"}),"恢复上次输入与结果"))))),h&&d.default.createElement(Fi,{close:()=>x(!1)}))}var Re={meta:{title:"基因富集分析",description:"PathwayLens · 通过人、小鼠和自定义基因集，离线做 ORA 和预排序 GSEA，导出图表与分析记录。"}};var ft="pathwaylens",Di=["slots","locale","layout"];function _i(){return it.default.createElement("svg",{width:"19",height:"19",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round"},it.default.createElement("circle",{cx:"10.5",cy:"10.5",r:"7.7"}),it.default.createElement("path",{d:"m16.3 16.3 5 5M4 12l5-5 5 4 6-7"}),it.default.createElement("circle",{cx:"9",cy:"7",r:"1.2",fill:"currentColor"}),it.default.createElement("circle",{cx:"14",cy:"11",r:"1.2",fill:"currentColor"}))}function Pi(e){let t={};e.effect(()=>e.locale.register(ft,{zh:{panel:Re.meta.title},en:{panel:"PathwayLens"}}),"pathwaylens locale");let s=e.locale.bind(ft);e.slots.inject("main",()=>e.slots.register({name:"main",key:ft,locale:ft},()=>it.default.createElement(Je,{store:t,load:__PL_LOAD__}))),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:ft,locale:ft,order:18,label:()=>s("panel")},_i))}
;return module.exports},meta:()=>({})});
