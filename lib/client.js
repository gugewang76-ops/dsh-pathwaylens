window.__ModuleLoader__.load({id:"dsh-pathwaylens",factory:require=>{var module={exports:{}};var exports=module.exports;const __PL_LOAD__=key=>({"reactome-human":()=>require.async("./client.reactome-human.js").then(mod=>mod.data),"wikipathways-human":()=>require.async("./client.wikipathways-human.js").then(mod=>mod.data),"go-bp-human":()=>require.async("./client.go-bp-human.js").then(mod=>mod.data),"go-mf-human":()=>require.async("./client.go-mf-human.js").then(mod=>mod.data),"go-cc-human":()=>require.async("./client.go-cc-human.js").then(mod=>mod.data),"reactome-mouse":()=>require.async("./client.reactome-mouse.js").then(mod=>mod.data),"wikipathways-mouse":()=>require.async("./client.wikipathways-mouse.js").then(mod=>mod.data),"go-bp-mouse":()=>require.async("./client.go-bp-mouse.js").then(mod=>mod.data),"go-mf-mouse":()=>require.async("./client.go-mf-mouse.js").then(mod=>mod.data),"go-cc-mouse":()=>require.async("./client.go-cc-mouse.js").then(mod=>mod.data),"identities":()=>require.async("./client.identities.js").then(mod=>mod.data)})[key]();var An=Object.create;var de=Object.defineProperty;var Sn=Object.getOwnPropertyDescriptor;var Nn=Object.getOwnPropertyNames;var En=Object.getPrototypeOf,Tn=Object.prototype.hasOwnProperty;var he=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(i){throw e=0,i}},Fn=(t,e)=>{for(var i in e)de(t,i,{get:e[i],enumerable:!0})},hi=(t,e,i,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Nn(e))!Tn.call(t,s)&&s!==i&&de(t,s,{get:()=>e[s],enumerable:!(n=Sn(e,s))||n.enumerable});return t};var Nt=(t,e,i)=>(i=t!=null?An(En(t)):{},hi(e||!t||!t.__esModule?de(i,"default",{value:t,enumerable:!0}):i,t)),Dn=t=>hi(de({},"__esModule",{value:!0}),t);var ui=he(Y=>{"use strict";/**
 * Character classes and associated utilities for the 5th edition of XML 1.0.
 *
 * @author Louis-Dominique Dubeau
 * @license MIT
 * @copyright Louis-Dominique Dubeau
 */Object.defineProperty(Y,"__esModule",{value:!0});Y.CHAR=`	
\r -퟿-�𐀀-􏿿`;Y.S=` 	\r
`;Y.NAME_START_CHAR=":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";Y.NAME_CHAR="-"+Y.NAME_START_CHAR+".0-9·̀-ͯ‿-⁀";Y.CHAR_RE=new RegExp("^["+Y.CHAR+"]$","u");Y.S_RE=new RegExp("^["+Y.S+"]+$","u");Y.NAME_START_CHAR_RE=new RegExp("^["+Y.NAME_START_CHAR+"]$","u");Y.NAME_CHAR_RE=new RegExp("^["+Y.NAME_CHAR+"]$","u");Y.NAME_RE=new RegExp("^["+Y.NAME_START_CHAR+"]["+Y.NAME_CHAR+"]*$","u");Y.NMTOKEN_RE=new RegExp("^["+Y.NAME_CHAR+"]+$","u");var Fe=9,De=10,_e=13,ze=32;Y.S_LIST=[ze,De,_e,Fe];function zn(t){return t>=ze&&t<=55295||t===De||t===_e||t===Fe||t>=57344&&t<=65533||t>=65536&&t<=1114111}Y.isChar=zn;function Pn(t){return t===ze||t===De||t===_e||t===Fe}Y.isS=Pn;function fi(t){return t>=65&&t<=90||t>=97&&t<=122||t===58||t===95||t===8204||t===8205||t>=192&&t<=214||t>=216&&t<=246||t>=248&&t<=767||t>=880&&t<=893||t>=895&&t<=8191||t>=8304&&t<=8591||t>=11264&&t<=12271||t>=12289&&t<=55295||t>=63744&&t<=64975||t>=65008&&t<=65533||t>=65536&&t<=983039}Y.isNameStartChar=fi;function Ln(t){return fi(t)||t>=48&&t<=57||t===45||t===46||t===183||t>=768&&t<=879||t>=8255&&t<=8256}Y.isNameChar=Ln});var wi=he(V=>{"use strict";/**
 * Character classes and associated utilities for the 2nd edition of XML 1.1.
 *
 * @author Louis-Dominique Dubeau
 * @license MIT
 * @copyright Louis-Dominique Dubeau
 */Object.defineProperty(V,"__esModule",{value:!0});V.CHAR="-퟿-�𐀀-􏿿";V.RESTRICTED_CHAR="-\b\v\f---";V.S=` 	\r
`;V.NAME_START_CHAR=":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";V.NAME_CHAR="-"+V.NAME_START_CHAR+".0-9·̀-ͯ‿-⁀";V.CHAR_RE=new RegExp("^["+V.CHAR+"]$","u");V.RESTRICTED_CHAR_RE=new RegExp("^["+V.RESTRICTED_CHAR+"]$","u");V.S_RE=new RegExp("^["+V.S+"]+$","u");V.NAME_START_CHAR_RE=new RegExp("^["+V.NAME_START_CHAR+"]$","u");V.NAME_CHAR_RE=new RegExp("^["+V.NAME_CHAR+"]$","u");V.NAME_RE=new RegExp("^["+V.NAME_START_CHAR+"]["+V.NAME_CHAR+"]*$","u");V.NMTOKEN_RE=new RegExp("^["+V.NAME_CHAR+"]+$","u");var mi=9,xi=10,gi=13,bi=32;V.S_LIST=[bi,xi,gi,mi];function Bn(t){return t>=1&&t<=55295||t>=57344&&t<=65533||t>=65536&&t<=1114111}V.isChar=Bn;function Hn(t){return t>=1&&t<=8||t===11||t===12||t>=14&&t<=31||t>=127&&t<=132||t>=134&&t<=159}V.isRestrictedChar=Hn;function On(t){return t===9||t===10||t===13||t>31&&t<127||t===133||t>159&&t<=55295||t>=57344&&t<=65533||t>=65536&&t<=1114111}V.isCharAndNotRestricted=On;function In(t){return t===bi||t===xi||t===gi||t===mi}V.isS=In;function yi(t){return t>=65&&t<=90||t>=97&&t<=122||t===58||t===95||t===8204||t===8205||t>=192&&t<=214||t>=216&&t<=246||t>=248&&t<=767||t>=880&&t<=893||t>=895&&t<=8191||t>=8304&&t<=8591||t>=11264&&t<=12271||t>=12289&&t<=55295||t>=63744&&t<=64975||t>=65008&&t<=65533||t>=65536&&t<=983039}V.isNameStartChar=yi;function Wn(t){return yi(t)||t>=48&&t<=57||t===45||t===46||t===183||t>=768&&t<=879||t>=8255&&t<=8256}V.isNameChar=Wn});var ki=he(pt=>{"use strict";/**
 * Character class utilities for XML NS 1.0 edition 3.
 *
 * @author Louis-Dominique Dubeau
 * @license MIT
 * @copyright Louis-Dominique Dubeau
 */Object.defineProperty(pt,"__esModule",{value:!0});pt.NC_NAME_START_CHAR="A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";pt.NC_NAME_CHAR="-"+pt.NC_NAME_START_CHAR+".0-9·̀-ͯ‿-⁀";pt.NC_NAME_START_CHAR_RE=new RegExp("^["+pt.NC_NAME_START_CHAR+"]$","u");pt.NC_NAME_CHAR_RE=new RegExp("^["+pt.NC_NAME_CHAR+"]$","u");pt.NC_NAME_RE=new RegExp("^["+pt.NC_NAME_START_CHAR+"]["+pt.NC_NAME_CHAR+"]*$","u");function vi(t){return t>=65&&t<=90||t===95||t>=97&&t<=122||t>=192&&t<=214||t>=216&&t<=246||t>=248&&t<=767||t>=880&&t<=893||t>=895&&t<=8191||t>=8204&&t<=8205||t>=8304&&t<=8591||t>=11264&&t<=12271||t>=12289&&t<=55295||t>=63744&&t<=64975||t>=65008&&t<=65533||t>=65536&&t<=983039}pt.isNCNameStartChar=vi;function qn(t){return vi(t)||t===45||t===46||t>=48&&t<=57||t===183||t>=768&&t<=879||t>=8255&&t<=8256}pt.isNCNameChar=qn});var Gi=he($t=>{"use strict";Object.defineProperty($t,"__esModule",{value:!0});$t.SaxesParser=$t.EVENTS=void 0;var Vt=ui(),Gn=wi(),Ve=ki(),ct=Vt.isS,jn=Vt.isChar,ee=Vt.isNameStartChar,Ci=Vt.isNameChar,Hi=Vt.S_LIST,Xn=Vt.NAME_RE,Un=Gn.isChar,$n=Ve.isNCNameStartChar,Vn=Ve.isNCNameChar,Kn=Ve.NC_NAME_RE,be="http://www.w3.org/XML/1998/namespace",Ut="http://www.w3.org/2000/xmlns/",Yn={__proto__:null,xml:be,xmlns:Ut},Qn={__proto__:null,amp:"&",gt:">",lt:"<",quot:'"',apos:"'"},Q=-1,ut=-2,Mi=0,Zn=1,Pe=2,Jn=3,Gt=4,Rn=5,ts=6,es=7,Le=8,is=9,ns=10,ss=11,os=12,ot=13,fe=14,Be=15,ls=16,He=17,rs=18,as=19,Oe=20,ps=21,cs=22,ds=23,Ai=24,Ie=25,ue=26,Si=27,hs=28,fs=29,Ni=30,us=31,ms=32,Tt=33,xs=34,We=35,ie=36,qe=37,gs=38,Ei=39,Ti=40,bs=41,Fi=42,ys=43,ws=44,Ge=9,ft=10,je=13,Di=32,_i=33,Oi=34,ne=38,Ii=39,me=45,xe=47,vs=59,wt=60,jt=61,tt=62,nt=63,Wi=91,Xt=93,zi=133,Pi=8232,ge=t=>t===Oi||t===Ii,qi=[Oi,Ii],ks=[...qi,Wi,tt],Cs=[...qi,wt,Xt],Ms=[jt,nt,...Hi],As=[...Hi,tt,ne,wt];function Ue(t,e,i){switch(e){case"xml":i!==be&&t.fail(`xml prefix must be bound to ${be}.`);break;case"xmlns":i!==Ut&&t.fail(`xmlns prefix must be bound to ${Ut}.`);break;default:}switch(i){case Ut:t.fail(e===""?`the default namespace may not be set to ${i}.`:`may not assign a prefix (even "xmlns") to the URI ${Ut}.`);break;case be:switch(e){case"xml":break;case"":t.fail(`the default namespace may not be set to ${i}.`);break;default:t.fail("may not assign the xml namespace to another prefix.")}break;default:}}function Ss(t,e){for(let i of Object.keys(e))Ue(t,i,e[i])}var Ns=t=>Kn.test(t),Es=t=>Xn.test(t),Ft=0,Li=1,Xe=2;$t.EVENTS=["xmldecl","text","processinginstruction","doctype","comment","opentagstart","attribute","opentag","closetag","cdata","error","end","ready"];var Bi={xmldecl:"xmldeclHandler",text:"textHandler",processinginstruction:"piHandler",doctype:"doctypeHandler",comment:"commentHandler",opentagstart:"openTagStartHandler",attribute:"attributeHandler",opentag:"openTagHandler",closetag:"closeTagHandler",cdata:"cdataHandler",error:"errorHandler",end:"endHandler",ready:"readyHandler"},$e=class{constructor(e){this.opt=e??{},this.fragmentOpt=!!this.opt.fragment;let i=this.xmlnsOpt=!!this.opt.xmlns;if(this.trackPosition=this.opt.position!==!1,this.fileName=this.opt.fileName,i){this.nameStartCheck=$n,this.nameCheck=Vn,this.isName=Ns,this.processAttribs=this.processAttribsNS,this.pushAttrib=this.pushAttribNS,this.ns=Object.assign({__proto__:null},Yn);let n=this.opt.additionalNamespaces;n!=null&&(Ss(this,n),Object.assign(this.ns,n))}else this.nameStartCheck=ee,this.nameCheck=Ci,this.isName=Es,this.processAttribs=this.processAttribsPlain,this.pushAttrib=this.pushAttribPlain;this.stateTable=[this.sBegin,this.sBeginWhitespace,this.sDoctype,this.sDoctypeQuote,this.sDTD,this.sDTDQuoted,this.sDTDOpenWaka,this.sDTDOpenWakaBang,this.sDTDComment,this.sDTDCommentEnding,this.sDTDCommentEnded,this.sDTDPI,this.sDTDPIEnding,this.sText,this.sEntity,this.sOpenWaka,this.sOpenWakaBang,this.sComment,this.sCommentEnding,this.sCommentEnded,this.sCData,this.sCDataEnding,this.sCDataEnding2,this.sPIFirstChar,this.sPIRest,this.sPIBody,this.sPIEnding,this.sXMLDeclNameStart,this.sXMLDeclName,this.sXMLDeclEq,this.sXMLDeclValueStart,this.sXMLDeclValue,this.sXMLDeclSeparator,this.sXMLDeclEnding,this.sOpenTag,this.sOpenTagSlash,this.sAttrib,this.sAttribName,this.sAttribNameSawWhite,this.sAttribValue,this.sAttribValueQuoted,this.sAttribValueClosed,this.sAttribValueUnquoted,this.sCloseTag,this.sCloseTagSawWhite],this._init()}get closed(){return this._closed}_init(){var e;this.openWakaBang="",this.text="",this.name="",this.piTarget="",this.entity="",this.q=null,this.tags=[],this.tag=null,this.topNS=null,this.chunk="",this.chunkPosition=0,this.i=0,this.prevI=0,this.carriedFromPrevious=void 0,this.forbiddenState=Ft,this.attribList=[];let{fragmentOpt:i}=this;this.state=i?ot:Mi,this.reportedTextBeforeRoot=this.reportedTextAfterRoot=this.closedRoot=this.sawRoot=i,this.xmlDeclPossible=!i,this.xmlDeclExpects=["version"],this.entityReturnState=void 0;let{defaultXMLVersion:n}=this.opt;if(n===void 0){if(this.opt.forceXMLVersion===!0)throw new Error("forceXMLVersion set but defaultXMLVersion is not set");n="1.0"}this.setXMLVersion(n),this.positionAtNewLine=0,this.doctype=!1,this._closed=!1,this.xmlDecl={version:void 0,encoding:void 0,standalone:void 0},this.line=1,this.column=0,this.ENTITIES=Object.create(Qn),(e=this.readyHandler)===null||e===void 0||e.call(this)}get position(){return this.chunkPosition+this.i}get columnIndex(){return this.position-this.positionAtNewLine}on(e,i){this[Bi[e]]=i}off(e){this[Bi[e]]=void 0}makeError(e){var i;let n=(i=this.fileName)!==null&&i!==void 0?i:"";return this.trackPosition&&(n.length>0&&(n+=":"),n+=`${this.line}:${this.column}`),n.length>0&&(n+=": "),new Error(n+e)}fail(e){let i=this.makeError(e),n=this.errorHandler;if(n===void 0)throw i;return n(i),this}write(e){if(this.closed)return this.fail("cannot write after close; assign an onready handler.");let i=!1;e===null?(i=!0,e=""):typeof e=="object"&&(e=e.toString()),this.carriedFromPrevious!==void 0&&(e=`${this.carriedFromPrevious}${e}`,this.carriedFromPrevious=void 0);let n=e.length,s=e.charCodeAt(n-1);!i&&(s===je||s>=55296&&s<=56319)&&(this.carriedFromPrevious=e[n-1],n--,e=e.slice(0,n));let{stateTable:r}=this;for(this.chunk=e,this.i=0;this.i<n;)r[this.state].call(this);return this.chunkPosition+=n,i?this.end():this}close(){return this.write(null)}getCode10(){let{chunk:e,i}=this;if(this.prevI=i,this.i=i+1,i>=e.length)return Q;let n=e.charCodeAt(i);if(this.column++,n<55296){if(n>=Di||n===Ge)return n;switch(n){case ft:return this.line++,this.column=0,this.positionAtNewLine=this.position,ft;case je:return e.charCodeAt(i+1)===ft&&(this.i=i+2),this.line++,this.column=0,this.positionAtNewLine=this.position,ut;default:return this.fail("disallowed character."),n}}if(n>56319)return n>=57344&&n<=65533||this.fail("disallowed character."),n;let s=65536+(n-55296)*1024+(e.charCodeAt(i+1)-56320);return this.i=i+2,s>1114111&&this.fail("disallowed character."),s}getCode11(){let{chunk:e,i}=this;if(this.prevI=i,this.i=i+1,i>=e.length)return Q;let n=e.charCodeAt(i);if(this.column++,n<55296){if(n>31&&n<127||n>159&&n!==Pi||n===Ge)return n;switch(n){case ft:return this.line++,this.column=0,this.positionAtNewLine=this.position,ft;case je:{let r=e.charCodeAt(i+1);(r===ft||r===zi)&&(this.i=i+2)}case zi:case Pi:return this.line++,this.column=0,this.positionAtNewLine=this.position,ut;default:return this.fail("disallowed character."),n}}if(n>56319)return n>=57344&&n<=65533||this.fail("disallowed character."),n;let s=65536+(n-55296)*1024+(e.charCodeAt(i+1)-56320);return this.i=i+2,s>1114111&&this.fail("disallowed character."),s}getCodeNorm(){let e=this.getCode();return e===ut?ft:e}unget(){this.i=this.prevI,this.column--}captureTo(e){let{i}=this,{chunk:n}=this;for(;;){let s=this.getCode(),r=s===ut,c=r?ft:s;if(c===Q||e.includes(c))return this.text+=n.slice(i,this.prevI),c;r&&(this.text+=`${n.slice(i,this.prevI)}
`,i=this.i)}}captureToChar(e){let{i}=this,{chunk:n}=this;for(;;){let s=this.getCode();switch(s){case ut:this.text+=`${n.slice(i,this.prevI)}
`,i=this.i,s=ft;break;case Q:return this.text+=n.slice(i),!1;default:}if(s===e)return this.text+=n.slice(i,this.prevI),!0}}captureNameChars(){let{chunk:e,i}=this;for(;;){let n=this.getCode();if(n===Q)return this.name+=e.slice(i),Q;if(!Ci(n))return this.name+=e.slice(i,this.prevI),n===ut?ft:n}}skipSpaces(){for(;;){let e=this.getCodeNorm();if(e===Q||!ct(e))return e}}setXMLVersion(e){this.currentXMLVersion=e,e==="1.0"?(this.isChar=jn,this.getCode=this.getCode10):(this.isChar=Un,this.getCode=this.getCode11)}sBegin(){this.chunk.charCodeAt(0)===65279&&(this.i++,this.column++),this.state=Zn}sBeginWhitespace(){let e=this.i,i=this.skipSpaces();switch(this.prevI!==e&&(this.xmlDeclPossible=!1),i){case wt:if(this.state=Be,this.text.length!==0)throw new Error("no-empty text at start");break;case Q:break;default:this.unget(),this.state=ot,this.xmlDeclPossible=!1}}sDoctype(){var e;let i=this.captureTo(ks);switch(i){case tt:{(e=this.doctypeHandler)===null||e===void 0||e.call(this,this.text),this.text="",this.state=ot,this.doctype=!0;break}case Q:break;default:this.text+=String.fromCodePoint(i),i===Wi?this.state=Gt:ge(i)&&(this.state=Jn,this.q=i)}}sDoctypeQuote(){let e=this.q;this.captureToChar(e)&&(this.text+=String.fromCodePoint(e),this.q=null,this.state=Pe)}sDTD(){let e=this.captureTo(Cs);e!==Q&&(this.text+=String.fromCodePoint(e),e===Xt?this.state=Pe:e===wt?this.state=ts:ge(e)&&(this.state=Rn,this.q=e))}sDTDQuoted(){let e=this.q;this.captureToChar(e)&&(this.text+=String.fromCodePoint(e),this.state=Gt,this.q=null)}sDTDOpenWaka(){let e=this.getCodeNorm();switch(this.text+=String.fromCodePoint(e),e){case _i:this.state=es,this.openWakaBang="";break;case nt:this.state=ss;break;default:this.state=Gt}}sDTDOpenWakaBang(){let e=String.fromCodePoint(this.getCodeNorm()),i=this.openWakaBang+=e;this.text+=e,i!=="-"&&(this.state=i==="--"?Le:Gt,this.openWakaBang="")}sDTDComment(){this.captureToChar(me)&&(this.text+="-",this.state=is)}sDTDCommentEnding(){let e=this.getCodeNorm();this.text+=String.fromCodePoint(e),this.state=e===me?ns:Le}sDTDCommentEnded(){let e=this.getCodeNorm();this.text+=String.fromCodePoint(e),e===tt?this.state=Gt:(this.fail("malformed comment."),this.state=Le)}sDTDPI(){this.captureToChar(nt)&&(this.text+="?",this.state=os)}sDTDPIEnding(){let e=this.getCodeNorm();this.text+=String.fromCodePoint(e),e===tt&&(this.state=Gt)}sText(){this.tags.length!==0?this.handleTextInRoot():this.handleTextOutsideRoot()}sEntity(){let{i:e}=this,{chunk:i}=this;t:for(;;)switch(this.getCode()){case ut:this.entity+=`${i.slice(e,this.prevI)}
`,e=this.i;break;case vs:{let{entityReturnState:n}=this,s=this.entity+i.slice(e,this.prevI);this.state=n;let r;s===""?(this.fail("empty entity name."),r="&;"):(r=this.parseEntity(s),this.entity=""),(n!==ot||this.textHandler!==void 0)&&(this.text+=r);break t}case Q:this.entity+=i.slice(e);break t;default:}}sOpenWaka(){let e=this.getCode();if(ee(e))this.state=xs,this.unget(),this.xmlDeclPossible=!1;else switch(e){case xe:this.state=ys,this.xmlDeclPossible=!1;break;case _i:this.state=ls,this.openWakaBang="",this.xmlDeclPossible=!1;break;case nt:this.state=ds;break;default:this.fail("disallowed character in tag name"),this.state=ot,this.xmlDeclPossible=!1}}sOpenWakaBang(){switch(this.openWakaBang+=String.fromCodePoint(this.getCodeNorm()),this.openWakaBang){case"[CDATA[":!this.sawRoot&&!this.reportedTextBeforeRoot&&(this.fail("text data outside of root node."),this.reportedTextBeforeRoot=!0),this.closedRoot&&!this.reportedTextAfterRoot&&(this.fail("text data outside of root node."),this.reportedTextAfterRoot=!0),this.state=Oe,this.openWakaBang="";break;case"--":this.state=He,this.openWakaBang="";break;case"DOCTYPE":this.state=Pe,(this.doctype||this.sawRoot)&&this.fail("inappropriately located doctype declaration."),this.openWakaBang="";break;default:this.openWakaBang.length>=7&&this.fail("incorrect syntax.")}}sComment(){this.captureToChar(me)&&(this.state=rs)}sCommentEnding(){var e;let i=this.getCodeNorm();i===me?(this.state=as,(e=this.commentHandler)===null||e===void 0||e.call(this,this.text),this.text=""):(this.text+=`-${String.fromCodePoint(i)}`,this.state=He)}sCommentEnded(){let e=this.getCodeNorm();e!==tt?(this.fail("malformed comment."),this.text+=`--${String.fromCodePoint(e)}`,this.state=He):this.state=ot}sCData(){this.captureToChar(Xt)&&(this.state=ps)}sCDataEnding(){let e=this.getCodeNorm();e===Xt?this.state=cs:(this.text+=`]${String.fromCodePoint(e)}`,this.state=Oe)}sCDataEnding2(){var e;let i=this.getCodeNorm();switch(i){case tt:{(e=this.cdataHandler)===null||e===void 0||e.call(this,this.text),this.text="",this.state=ot;break}case Xt:this.text+="]";break;default:this.text+=`]]${String.fromCodePoint(i)}`,this.state=Oe}}sPIFirstChar(){let e=this.getCodeNorm();this.nameStartCheck(e)?(this.piTarget+=String.fromCodePoint(e),this.state=Ai):e===nt||ct(e)?(this.fail("processing instruction without a target."),this.state=e===nt?ue:Ie):(this.fail("disallowed character in processing instruction name."),this.piTarget+=String.fromCodePoint(e),this.state=Ai)}sPIRest(){let{chunk:e,i}=this;for(;;){let n=this.getCodeNorm();if(n===Q){this.piTarget+=e.slice(i);return}if(!this.nameCheck(n)){this.piTarget+=e.slice(i,this.prevI);let s=n===nt;s||ct(n)?this.piTarget==="xml"?(this.xmlDeclPossible||this.fail("an XML declaration must be at the start of the document."),this.state=s?Tt:Si):this.state=s?ue:Ie:(this.fail("disallowed character in processing instruction name."),this.piTarget+=String.fromCodePoint(n));break}}}sPIBody(){if(this.text.length===0){let e=this.getCodeNorm();e===nt?this.state=ue:ct(e)||(this.text=String.fromCodePoint(e))}else this.captureToChar(nt)&&(this.state=ue)}sPIEnding(){var e;let i=this.getCodeNorm();if(i===tt){let{piTarget:n}=this;n.toLowerCase()==="xml"&&this.fail("the XML declaration must appear at the start of the document."),(e=this.piHandler)===null||e===void 0||e.call(this,{target:n,body:this.text}),this.piTarget=this.text="",this.state=ot}else i===nt?this.text+="?":(this.text+=`?${String.fromCodePoint(i)}`,this.state=Ie);this.xmlDeclPossible=!1}sXMLDeclNameStart(){let e=this.skipSpaces();if(e===nt){this.state=Tt;return}e!==Q&&(this.state=hs,this.name=String.fromCodePoint(e))}sXMLDeclName(){let e=this.captureTo(Ms);if(e===nt){this.state=Tt,this.name+=this.text,this.text="",this.fail("XML declaration is incomplete.");return}if(ct(e)||e===jt){if(this.name+=this.text,this.text="",!this.xmlDeclExpects.includes(this.name))switch(this.name.length){case 0:this.fail("did not expect any more name/value pairs.");break;case 1:this.fail(`expected the name ${this.xmlDeclExpects[0]}.`);break;default:this.fail(`expected one of ${this.xmlDeclExpects.join(", ")}`)}this.state=e===jt?Ni:fs}}sXMLDeclEq(){let e=this.getCodeNorm();if(e===nt){this.state=Tt,this.fail("XML declaration is incomplete.");return}ct(e)||(e!==jt&&this.fail("value required."),this.state=Ni)}sXMLDeclValueStart(){let e=this.getCodeNorm();if(e===nt){this.state=Tt,this.fail("XML declaration is incomplete.");return}ct(e)||(ge(e)?this.q=e:(this.fail("value must be quoted."),this.q=Di),this.state=us)}sXMLDeclValue(){let e=this.captureTo([this.q,nt]);if(e===nt){this.state=Tt,this.text="",this.fail("XML declaration is incomplete.");return}if(e===Q)return;let i=this.text;switch(this.text="",this.name){case"version":{this.xmlDeclExpects=["encoding","standalone"];let n=i;this.xmlDecl.version=n,/^1\.[0-9]+$/.test(n)?this.opt.forceXMLVersion||this.setXMLVersion(n):this.fail("version number must match /^1\\.[0-9]+$/.");break}case"encoding":/^[A-Za-z][A-Za-z0-9._-]*$/.test(i)||this.fail("encoding value must match /^[A-Za-z0-9][A-Za-z0-9._-]*$/."),this.xmlDeclExpects=["standalone"],this.xmlDecl.encoding=i;break;case"standalone":i!=="yes"&&i!=="no"&&this.fail('standalone value must match "yes" or "no".'),this.xmlDeclExpects=[],this.xmlDecl.standalone=i;break;default:}this.name="",this.state=ms}sXMLDeclSeparator(){let e=this.getCodeNorm();if(e===nt){this.state=Tt;return}ct(e)||(this.fail("whitespace required."),this.unget()),this.state=Si}sXMLDeclEnding(){var e;this.getCodeNorm()===tt?(this.piTarget!=="xml"?this.fail("processing instructions are not allowed before root."):this.name!=="version"&&this.xmlDeclExpects.includes("version")&&this.fail("XML declaration must contain a version."),(e=this.xmldeclHandler)===null||e===void 0||e.call(this,this.xmlDecl),this.name="",this.piTarget=this.text="",this.state=ot):this.fail("The character ? is disallowed anywhere in XML declarations."),this.xmlDeclPossible=!1}sOpenTag(){var e;let i=this.captureNameChars();if(i===Q)return;let n=this.tag={name:this.name,attributes:Object.create(null)};switch(this.name="",this.xmlnsOpt&&(this.topNS=n.ns=Object.create(null)),(e=this.openTagStartHandler)===null||e===void 0||e.call(this,n),this.sawRoot=!0,!this.fragmentOpt&&this.closedRoot&&this.fail("documents may contain only one root."),i){case tt:this.openTag();break;case xe:this.state=We;break;default:ct(i)||this.fail("disallowed character in tag name."),this.state=ie}}sOpenTagSlash(){this.getCode()===tt?this.openSelfClosingTag():(this.fail("forward-slash in opening tag not followed by >."),this.state=ie)}sAttrib(){let e=this.skipSpaces();e!==Q&&(ee(e)?(this.unget(),this.state=qe):e===tt?this.openTag():e===xe?this.state=We:this.fail("disallowed character in attribute name."))}sAttribName(){let e=this.captureNameChars();e===jt?this.state=Ei:ct(e)?this.state=gs:e===tt?(this.fail("attribute without value."),this.pushAttrib(this.name,this.name),this.name=this.text="",this.openTag()):e!==Q&&this.fail("disallowed character in attribute name.")}sAttribNameSawWhite(){let e=this.skipSpaces();switch(e){case Q:return;case jt:this.state=Ei;break;default:this.fail("attribute without value."),this.text="",this.name="",e===tt?this.openTag():ee(e)?(this.unget(),this.state=qe):(this.fail("disallowed character in attribute name."),this.state=ie)}}sAttribValue(){let e=this.getCodeNorm();ge(e)?(this.q=e,this.state=Ti):ct(e)||(this.fail("unquoted attribute value."),this.state=Fi,this.unget())}sAttribValueQuoted(){let{q:e,chunk:i}=this,{i:n}=this;for(;;)switch(this.getCode()){case e:this.pushAttrib(this.name,this.text+i.slice(n,this.prevI)),this.name=this.text="",this.q=null,this.state=bs;return;case ne:this.text+=i.slice(n,this.prevI),this.state=fe,this.entityReturnState=Ti;return;case ft:case ut:case Ge:this.text+=`${i.slice(n,this.prevI)} `,n=this.i;break;case wt:this.text+=i.slice(n,this.prevI),this.fail("disallowed character.");return;case Q:this.text+=i.slice(n);return;default:}}sAttribValueClosed(){let e=this.getCodeNorm();ct(e)?this.state=ie:e===tt?this.openTag():e===xe?this.state=We:ee(e)?(this.fail("no whitespace between attributes."),this.unget(),this.state=qe):this.fail("disallowed character in attribute name.")}sAttribValueUnquoted(){let e=this.captureTo(As);switch(e){case ne:this.state=fe,this.entityReturnState=Fi;break;case wt:this.fail("disallowed character.");break;case Q:break;default:this.text.includes("]]>")&&this.fail('the string "]]>" is disallowed in char data.'),this.pushAttrib(this.name,this.text),this.name=this.text="",e===tt?this.openTag():this.state=ie}}sCloseTag(){let e=this.captureNameChars();e===tt?this.closeTag():ct(e)?this.state=ws:e!==Q&&this.fail("disallowed character in closing tag.")}sCloseTagSawWhite(){switch(this.skipSpaces()){case tt:this.closeTag();break;case Q:break;default:this.fail("disallowed character in closing tag.")}}handleTextInRoot(){let{i:e,forbiddenState:i}=this,{chunk:n,textHandler:s}=this;t:for(;;)switch(this.getCode()){case wt:{if(this.state=Be,s!==void 0){let{text:r}=this,c=n.slice(e,this.prevI);r.length!==0?(s(r+c),this.text=""):c.length!==0&&s(c)}i=Ft;break t}case ne:this.state=fe,this.entityReturnState=ot,s!==void 0&&(this.text+=n.slice(e,this.prevI)),i=Ft;break t;case Xt:switch(i){case Ft:i=Li;break;case Li:i=Xe;break;case Xe:break;default:throw new Error("impossible state")}break;case tt:i===Xe&&this.fail('the string "]]>" is disallowed in char data.'),i=Ft;break;case ut:s!==void 0&&(this.text+=`${n.slice(e,this.prevI)}
`),e=this.i,i=Ft;break;case Q:s!==void 0&&(this.text+=n.slice(e));break t;default:i=Ft}this.forbiddenState=i}handleTextOutsideRoot(){let{i:e}=this,{chunk:i,textHandler:n}=this,s=!1;t:for(;;){let r=this.getCode();switch(r){case wt:{if(this.state=Be,n!==void 0){let{text:c}=this,a=i.slice(e,this.prevI);c.length!==0?(n(c+a),this.text=""):a.length!==0&&n(a)}break t}case ne:this.state=fe,this.entityReturnState=ot,n!==void 0&&(this.text+=i.slice(e,this.prevI)),s=!0;break t;case ut:n!==void 0&&(this.text+=`${i.slice(e,this.prevI)}
`),e=this.i;break;case Q:n!==void 0&&(this.text+=i.slice(e));break t;default:ct(r)||(s=!0)}}s&&(!this.sawRoot&&!this.reportedTextBeforeRoot&&(this.fail("text data outside of root node."),this.reportedTextBeforeRoot=!0),this.closedRoot&&!this.reportedTextAfterRoot&&(this.fail("text data outside of root node."),this.reportedTextAfterRoot=!0))}pushAttribNS(e,i){var n;let{prefix:s,local:r}=this.qname(e),c={name:e,prefix:s,local:r,value:i};if(this.attribList.push(c),(n=this.attributeHandler)===null||n===void 0||n.call(this,c),s==="xmlns"){let a=i.trim();this.currentXMLVersion==="1.0"&&a===""&&this.fail("invalid attempt to undefine prefix in XML 1.0"),this.topNS[r]=a,Ue(this,r,a)}else if(e==="xmlns"){let a=i.trim();this.topNS[""]=a,Ue(this,"",a)}}pushAttribPlain(e,i){var n;let s={name:e,value:i};this.attribList.push(s),(n=this.attributeHandler)===null||n===void 0||n.call(this,s)}end(){var e,i;this.sawRoot||this.fail("document must contain a root element.");let{tags:n}=this;for(;n.length>0;){let r=n.pop();this.fail(`unclosed tag: ${r.name}`)}this.state!==Mi&&this.state!==ot&&this.fail("unexpected end.");let{text:s}=this;return s.length!==0&&((e=this.textHandler)===null||e===void 0||e.call(this,s),this.text=""),this._closed=!0,(i=this.endHandler)===null||i===void 0||i.call(this),this._init(),this}resolve(e){var i,n;let s=this.topNS[e];if(s!==void 0)return s;let{tags:r}=this;for(let c=r.length-1;c>=0;c--)if(s=r[c].ns[e],s!==void 0)return s;return s=this.ns[e],s!==void 0?s:(n=(i=this.opt).resolvePrefix)===null||n===void 0?void 0:n.call(i,e)}qname(e){let i=e.indexOf(":");if(i===-1)return{prefix:"",local:e};let n=e.slice(i+1),s=e.slice(0,i);return(s===""||n===""||n.includes(":"))&&this.fail(`malformed name: ${e}.`),{prefix:s,local:n}}processAttribsNS(){var e;let{attribList:i}=this,n=this.tag;{let{prefix:c,local:a}=this.qname(n.name);n.prefix=c,n.local=a;let d=n.uri=(e=this.resolve(c))!==null&&e!==void 0?e:"";c!==""&&(c==="xmlns"&&this.fail('tags may not have "xmlns" as prefix.'),d===""&&(this.fail(`unbound namespace prefix: ${JSON.stringify(c)}.`),n.uri=c))}if(i.length===0)return;let{attributes:s}=n,r=new Set;for(let c of i){let{name:a,prefix:d,local:u}=c,p,g;d===""?(p=a==="xmlns"?Ut:"",g=a):(p=this.resolve(d),p===void 0&&(this.fail(`unbound namespace prefix: ${JSON.stringify(d)}.`),p=d),g=`{${p}}${u}`),r.has(g)&&this.fail(`duplicate attribute: ${g}.`),r.add(g),c.uri=p,s[a]=c}this.attribList=[]}processAttribsPlain(){let{attribList:e}=this,i=this.tag.attributes;for(let{name:n,value:s}of e)i[n]!==void 0&&this.fail(`duplicate attribute: ${n}.`),i[n]=s;this.attribList=[]}openTag(){var e;this.processAttribs();let{tags:i}=this,n=this.tag;n.isSelfClosing=!1,(e=this.openTagHandler)===null||e===void 0||e.call(this,n),i.push(n),this.state=ot,this.name=""}openSelfClosingTag(){var e,i,n;this.processAttribs();let{tags:s}=this,r=this.tag;r.isSelfClosing=!0,(e=this.openTagHandler)===null||e===void 0||e.call(this,r),(i=this.closeTagHandler)===null||i===void 0||i.call(this,r),(this.tag=(n=s[s.length-1])!==null&&n!==void 0?n:null)===null&&(this.closedRoot=!0),this.state=ot,this.name=""}closeTag(){let{tags:e,name:i}=this;if(this.state=ot,this.name="",i===""){this.fail("weird empty close tag."),this.text+="</>";return}let n=this.closeTagHandler,s=e.length;for(;s-- >0;){let r=this.tag=e.pop();if(this.topNS=r.ns,n?.(r),r.name===i)break;this.fail("unexpected close tag.")}s===0?this.closedRoot=!0:s<0&&(this.fail(`unmatched closing tag: ${i}.`),this.text+=`</${i}>`)}parseEntity(e){if(e[0]!=="#"){let n=this.ENTITIES[e];return n!==void 0?n:(this.fail(this.isName(e)?"undefined entity.":"disallowed character in entity name."),`&${e};`)}let i=NaN;return e[1]==="x"&&/^#x[0-9a-f]+$/i.test(e)?i=parseInt(e.slice(2),16):/^#[0-9]+$/.test(e)&&(i=parseInt(e.slice(1),10)),this.isChar(i)?String.fromCodePoint(i):(this.fail("malformed character entity."),`&${e};`)}};$t.SaxesParser=$e});var ho={};Fn(ho,{apply:()=>co,inject:()=>ao});module.exports=Dn(ho);var Ht=Nt(require("react"),1);var k=Nt(require("react"),1);var v=Nt(require("react"),1);var Et=[{id:"reactome-human",name:"Reactome",species:"human",version:"v99",source:"https://reactome.org/download-data/",terms:2855,genes:11513,license:"CC0-1.0",sha256:"7cba206ff2369a8c94292a7f807a9951ecf8358bffea563b9c173a80fec5c00b",jsonSha256:"05805977053f8ddfc478a115933160257e7e35087664cd6e4eb1314cbd22d441",evidence:"TAS, IEA"},{id:"wikipathways-human",name:"WikiPathways",species:"human",version:"2026-12-10",source:"https://doi.org/10.5281/zenodo.25265151",terms:991,genes:8973,license:"CC0-1.0",sha256:"744567b486eceb13d1238820088cc90d58bcc34d2ebcfed290840df24f47efca",jsonSha256:"ba2cb518b1280394969f99fd89ea85187ba05ce834dafad220cc232cf293c44e",doi:"10.5281/zenodo.25265151"},{id:"go-bp-human",name:"GO BP",species:"human",version:"2026-08-05",source:"https://doi.org/10.5281/zenodo.21844811",terms:13704,genes:17369,license:"CC-BY-4.0",sha256:"e3e302a4792209fe2d6d5056970477bb8d3dd7a2ca366c20555b40cd2b3c8837",jsonSha256:"7d68cda76d3a58bc3d9fc4835792496956635f8da3d1728e80b5c540868d2ea8",doi:"10.5281/zenodo.21844811"},{id:"go-mf-human",name:"GO MF",species:"human",version:"2026-08-05",source:"https://doi.org/10.5281/zenodo.21844811",terms:5167,genes:18185,license:"CC-BY-4.0",sha256:"743d523cf8b2be3343a2b28c425f842a7b8a16e703b481e67498febe63576c19",jsonSha256:"2390f2dce0e70a9e66c1a013515c1b74e4ff2c4cff4f05917494c5bbbacd4e27",doi:"10.5281/zenodo.21844811"},{id:"go-cc-human",name:"GO CC",species:"human",version:"2026-08-05",source:"https://doi.org/10.5281/zenodo.21844811",terms:2105,genes:18812,license:"CC-BY-4.0",sha256:"51b3e49de0af04955aea2f8956bfb2b9b8f1d891fc296f697a74bebc195e0a50",jsonSha256:"925fde3e7247f27ddaafffd7f8fec7353836bb24bf0f224fa52266cf15bc5a50",doi:"10.5281/zenodo.21844811"},{id:"reactome-mouse",name:"Reactome",species:"mouse",version:"v99",source:"https://reactome.org/download-data/",terms:1855,genes:9053,license:"CC0-1.0",sha256:"aa5f46f196f634600dafc72fba080aad47d2c0b4f4a1d1128db44b0698ab67b3",jsonSha256:"e607e1a53c3e544940dad525cd8eef4115f11db1e9c68e574891afea775662d1",evidence:"IEA"},{id:"wikipathways-mouse",name:"WikiPathways",species:"mouse",version:"2026-12-10",source:"https://doi.org/10.5281/zenodo.25265156",terms:214,genes:4830,license:"CC0-1.0",sha256:"df2acdbe4a985937c4fd751e9ac8b27cc6e572113f27e4391a1371b43d00b3a5",jsonSha256:"0ea357e1c0f2b7b4c30ae924cd5e182102d141cdebbb6bfb16ea8f57b825345f",doi:"10.5281/zenodo.25265156"},{id:"go-bp-mouse",name:"GO BP",species:"mouse",version:"2026-08-05",source:"https://doi.org/10.5281/zenodo.21844811",terms:14579,genes:21401,license:"CC-BY-4.0",sha256:"4a95699fdd9f7d03db4883f960c73fe9740ff75ff45be862b897d3f05b5f3dc9",jsonSha256:"c3e014ed3ffb7c1c08f08de39d74da8351b54fcacfcbb0491077511e0cb6bcda",doi:"10.5281/zenodo.21844811"},{id:"go-mf-mouse",name:"GO MF",species:"mouse",version:"2026-08-05",source:"https://doi.org/10.5281/zenodo.21844811",terms:5227,genes:18874,license:"CC-BY-4.0",sha256:"d4356f8a327d1052de7e51ba1360bd41c0aed822f1c18268282c3ceda78fd0c6",jsonSha256:"89d473f9c249b5613eeb364ccd20a5588488e8d7c646d2809ba8f2d9c2781247",doi:"10.5281/zenodo.21844811"},{id:"go-cc-mouse",name:"GO CC",species:"mouse",version:"2026-08-05",source:"https://doi.org/10.5281/zenodo.21844811",terms:2109,genes:22350,license:"CC-BY-4.0",sha256:"1e9e98f20f84a438d2aefcdfb09a0be0b9a52720f8ae5dcaca788013fea11fad",jsonSha256:"d1611df6920d0fa704ecbd6ed50dc3e7e648859bf89a12bda95430e10283f9f6",doi:"10.5281/zenodo.21844811"}];var Ts=Nt(Gi(),1);function Fs(t){if(!Array.isArray(t)||t.length>5e5||t.some(e=>typeof e!="string"||!e.trim()))throw new TypeError("请输入有效的基因标识符列表，单个列表最多 50 万项。")}function Ds(t,e){return t<e?-1:t>e?1:0}function _s(t,e){if(!Number.isFinite(e)||e<0||e>2)throw new RangeError("GSEA 权重指数须在 0 至 2 之间。");if(!Array.isArray(t)||t.length<2||t.length>5e5)throw new RangeError("请提供 2 至 50 万个基因的完整排序分数。");for(let d of t)if(!Array.isArray(d)||typeof d[0]!="string"||!d[0].trim()||!Number.isFinite(d[1]))throw new TypeError("排序表的每一行都需要基因名和有限数值。");let i=t.slice().sort((d,u)=>u[1]-d[1]||Ds(d[0],u[0])),n=i.length;if(i[0][1]===i[n-1][1])throw new RangeError("全部分数相同，无法排序。");let s=new Map,r=new Float64Array(n),c=Math.max(Math.abs(i[0][1]),Math.abs(i[n-1][1])),a=0;for(let d=0;d<n;d++){let[u,p]=i[d];if(s.has(u))throw new TypeError("排序表中存在重复基因，请先合并重复项。");if(s.set(u,d),d&&i[d-1][1]===p&&a++,r[d]=e===0?1:(Math.abs(p)/c)**e,p&&r[d]<1e-300)throw new RangeError("分数幅度跨度过大，请转换分数或减小权重指数。")}return{order:i,index:s,weights:r,N:n,tied:a}}function zs(t,e){let i=new Set;for(let n of t){let s=e.get(n);s!==void 0&&i.add(s)}return[...i].sort((n,s)=>n-s)}function Ps(t,e,i,n,s){let r=i.length-e,c=0,a=0,d=0,u=0,p=0,g=n===0;g&&(n=e);for(let w=0;w<e;w++){let S=t[w],b=(S-w)/r,y=c/n-b;c+=g?1:i[S];let x=c/n-b;if(y<a-1e-12&&(a=y,u=S),x>d+1e-12&&(d=x,p=S+1),s?.points){let M=s.points;M[M.length-1][0]<S&&M.push([S,y]),M.push([S+1,x])}}let m=d+a>=-1e-12;return s&&(s.peak=m?p:u),m?d:a}function Ls(t,e,i){let{order:n,weights:s,N:r}=t,c=0;for(let u of e)c+=s[u];let a={uniformFallback:c===0};i&&(a.positions=e.map(u=>u+1),a.points=[[0,0]]);let d=Ps(e,e.length,s,c,a);return i&&e[e.length-1]<r-1&&a.points.push([r,0]),a.es=d,a.genes=e.filter(u=>d>0?u<a.peak:u>=a.peak).map(u=>n[u][0]),a}function ji(t,e,i=1){let n=_s(t,i);Fs(e);let s=zs(e,n.index);if(s.length===0||s.length===n.N)throw new RangeError("绘制运行富集分数需至少一个命中和一个非命中。");return Ls(n,s,!0)}var Kt={species:"human",library:"reactome-human",mode:"ora",minSize:5,maxSize:500,alpha:.05,weight:1,permutations:1e3,seed:42,direction:"up",absFC:1,adjP:.05},vt={human:"人",mouse:"小鼠",custom:"自定义"},kt={ora:"ORA",de:"差异表 ORA",gsea:"预排序 GSEA"};function Xi(t,e){return t.id==="custom"?"":/^R-(HSA|MMU)-\d+$/.test(e)?"https://reactome.org/content/detail/"+e:/^WP\d+$/.test(e)?"https://www.wikipathways.org/pathways/"+e+".html":/^GO:\d+$/.test(e)?"https://amigo.geneontology.org/amigo/term/"+e:""}var Ke="CDK1 CCNB1 CCNB2 CDC20 MKI67 BUB1 AURKA AURKB PLK1 TOP2A CDC6 MCM2 MCM3 MCM4 MCM5 MCM6 MCM7 PCNA CDC45 ORC1 ORC2 ORC3 ORC4 ORC5 ORC6",Ui="ABL1 AKT1 ALB APOA1 AR ARID1A ATM ATR B2M BAX BCL2 BRAF BRCA1 BRCA2 CALM1 CAT CD14 CD19 CD28 CD34 CD36 CD40 CD44 CDK2 CDK4 CDK6 CDKN1A CDKN2A CFTR COL1A1 CREB1 CTNNB1 CXCR4 CYP2E1 DMD EGFR EGR1 EP300 ERBB2 ERBB3 ESR1 ETS1 FGF2 FOS FOXO1 FN1 GATA3 GSK3B HIF1A HLA-A HMGB1 HMOX1 HPRT1 HRAS HSP90AA1 INS INSR ITGA1 JAK1 JUN KDR KIT KRAS LCK LDLR MAPK1 MAPK3 MAPK8 MDM2 MET MMP2 MMP9 MTOR MYC NFKB1 NOS3 NOTCH1 NRAS PDGFRA PIK3CA PPARA PPARG PTEN RAF1 RB1 RELA RHOA SIRT1 SMAD2 SMAD3 SMAD4 SRC STAT1 STAT3 TBP TERT TGFB1 TGFBR1 TP53 TSC1 UBC VEGFA VHL VIM WNT1 YAP1 ACTB",$i="HK1 HK2 GPI PFKM PFKL PFKP ALDOA ALDOB TPI1 GAPDH PGK1 PGAM1 ENO1 ENO2 ENO3 PKM LDHA LDHB";function Dt(t="ora",e="human"){let i={...Kt,mode:t,species:e,library:e==="custom"?"custom":"reactome-"+e},n=a=>e==="mouse"?{TP53:"Trp53","HLA-A":"H2-K1",INS:"Ins1",GPI:"Gpi1"}[a]??a[0]+a.slice(1).toLowerCase():a,s=[...new Set((Ke+" "+Ui+" "+$i).split(" ").map(n))],r=Ke.split(" ").map(n).join("  ");t==="gsea"&&(r=`gene	score
`+s.map((a,d)=>a+"	"+(4-d*8/(s.length-1)).toFixed(4)).join(`
`)),t==="de"&&(r=`gene	log2FoldChange	padj
`+s.map((a,d)=>a+"	"+(d<25?2.8-d/20:d>=s.length-18?-1.6-d/200:Math.sin(d)/2).toFixed(3)+"	"+(d<25||d>=s.length-18?"0.002":"0.68")).join(`
`));let c=e==="custom"?{name:"demo.gmt",text:["GROUP_A	示例分组 A	"+Ke.replaceAll(" ","	"),"GROUP_B	示例分组 B	"+Ui.replaceAll(" ","	"),"GROUP_C	示例分组 C	"+$i.replaceAll(" ","	")].join(`
`)}:void 0;return{opts:i,input:{text:r,example:!0},gmt:c,demo:!0}}function O({name:t,size:e=16}){return v.default.createElement("svg",{width:e,height:e,"aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"},v.default.createElement("path",{d:{panel:"M3 4h18v16H3zM10 4v16m6-11-3 3 3 3",layout:"M3 4h18v16H3zM10 4v16m4-11 3 3-3 3",trash:"M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",shield:"M12 2 4 5v6c0 5 3 8 8 11 5-3 8-6 8-11V5zM8.5 11.5l2.5 2.5 4.5-5",dna:"M4 3c0 9 16 9 16 18M20 3c0 9-16 9-16 18M6 7h12M8 10h8M6 17h12M8 14h8M5 4h14M5 20h14",network:"M12 7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM19 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM11 7 6 16m7-9 5 9M7.5 18.5h9",expand:"M4 10V4h6M14 4h6v6M4 14v6h6M14 20h6v-6",bar:"M4 3v18M8 5h12v2H8zM8 11h8v2H8zM8 17h5v2H8z",matrix:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",trace:"M3 19h18M3 15 7 6l3 5 3-7 4 9 4-3",audit:"M14 20H4V4h12v4m-9 0h4m-4 4h2m-2 4h2M20 14a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm-1 3 3 4",target:"M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5m0 5 8-8m-3.5 3.5V4L20 1v3h3l-3 3.5Z",compare:"M12 8a6 6 0 1 1 0 8 6 6 0 1 1 0-8zm0 0a6 6 0 0 1 0 8 6 6 0 0 1 0-8z",right:"M4 12h16m-6-6 6 6-6 6",sliders:"M4 4h6m4 0h6M4 12h11m4 0h1M4 20h1m4 0h11M14 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0M19 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M9 20a2 2 0 1 1-4 0 2 2 0 1 1 4 0",copy:"M9 9h12v12H9zM15 6V3H3v12h3",pin:"M9 3h10m-1 0-1 9 3 4H6l3-4 1-9m3 13v5",load:"M12 16V3m-5 5 5-5 5 5M4 14v6h16v-6",save:"M12 3v13m-5-5 5 5 5-5M4 15v5h16v-5",run:"m8 5 11 7-11 7z",info:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 16v-5m0-4v.2",cross:"M6 6l12 12M18 6 6 18",down:"m6 9 6 6 6-6",search:"M17 10.5A6.5 6.5 0 1 1 4 10.5a6.5 6.5 0 0 1 13 0Zm-2 4.5 6 6",check:"M4 12l5 5L20 6",settings:"M3 7h5m4 0h9M3 17h10m4 0h4M8 5h4v4H8zM13 15h4v4h-4z",plot:"M4 4v16h16M9 10a1 1 0 1 1 0 .01M14 15a1.5 1.5 0 1 1 0 .01M18 7a2 2 0 1 1 0 .01",stack:"m3 7 9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4",undo:"M5 12a7 7 0 1 1 2 5M5 5v7h7",table:"M3 4h18v16H3zM3 10h18M3 15h18M10 4v16",link:"M13 4h7v7M20 4 9 15M10 5H4v15h15v-6",back:"M15 6l-6 6 6 6",forward:"M9 6l6 6-6 6",stop:"M6 6h12v12H6z",clock:"M12 7v5l3 2M3 12a9 9 0 1 0 9-9 9 9 0 0 0-8 5M3 3v6h6"}[t]}))}function se({map:t,value:e,change:i,label:n,icons:s}){return v.default.createElement("div",{className:"pl-switch",role:"group","aria-label":n},Object.entries(t).map(([r,c])=>v.default.createElement("button",{key:r,"aria-pressed":e===r,onClick:()=>{e!==r&&i(r)}},s&&v.default.createElement(O,{name:s[r],size:15}),c)))}function Bs({label:t,value:e,placeholder:i,type:n,onValue:s,error:r}){let c=(0,v.useRef)(null),[a,d]=(0,v.useState)(!1),u=n==="gmt"?"导入 GMT":n==="input"?"导入文件":"导入背景",p=n==="gmt",g=(0,v.useRef)(null);(0,v.useEffect)(()=>()=>{g.current=null},[s]);async function m(w){if(!w?.length)return;let S={};if(g.current=S,w.length!==1)return r("请每次导入一个文件。");let b=w[0];if(!b.size||b.size>(p?24:12)*1048576||!(p?/\.gmt$/i:/\.(csv|tsv|txt|xlsx|rnk)$/i).test(b.name))return r(p?"请选择非空 GMT（≤ 24 MiB）。":"请选择 12 MiB 以内的 TXT、CSV、TSV、RNK 或 XLSX。");try{let y=new Uint8Array(await b.arrayBuffer());g.current===S&&s({bytes:y,name:b.name})}catch{g.current===S&&r("无法读取文件，请检查是否已在本机保存。")}}return v.default.createElement("div",{className:"pl-input"+(a?" pl-drag":""),onDragOver:w=>{w.dataTransfer.types.includes("Files")&&(w.preventDefault(),w.dataTransfer.dropEffect="copy",d(!0))},onDragLeave:w=>{w.currentTarget.contains(w.relatedTarget)||d(!1)},onDrop:w=>{d(!1),w.dataTransfer.types.includes("Files")&&(w.preventDefault(),w.stopPropagation(),m(w.dataTransfer.files))}},v.default.createElement("div",{className:"pl-row pl-line"},v.default.createElement("b",null,t),v.default.createElement("input",{"aria-label":u==="导入文件"?"基因表文件":u+"文件",type:"file",ref:c,style:{display:"none"},accept:p?".gmt":".txt,.csv,.tsv,.xlsx,.rnk",onChange:w=>{m(w.target.files),w.target.value=""}}),v.default.createElement("button",{type:"button",className:"pl-link",onClick:()=>c.current.click()},v.default.createElement(O,{name:"load",size:14}),e?.name?"更换":u)),e?.name?v.default.createElement("div",{className:"pl-file"},v.default.createElement(O,{name:"table",size:19}),v.default.createElement("span",null,e.name),v.default.createElement("button",{"aria-label":"移除"+t,onClick:()=>s(p?void 0:{text:""})},v.default.createElement(O,{name:"cross"}))):p?v.default.createElement("small",null,"导入或拖入 GMT，按编号区分大小写。"):v.default.createElement("textarea",{rows:n==="input"?6:3,spellCheck:!1,"aria-label":t,placeholder:i,value:e?.text||"",onChange:w=>s({text:w.target.value})}),a&&v.default.createElement("div",{className:"pl-drop"},v.default.createElement(O,{name:"load",size:23}),"松开导入",t))}var Hs={ora:"基因列表",de:"差异表",gsea:"预排序"},Os={ora:"支持 Symbol、Entrez、Ensembl、UniProt 等。可用空格、逗号或换行分隔。",de:"完整差异表需含基因、log2 倍数变化和校正 P 值。通过映射且有校正 P 值的行构成背景。",gsea:"每行一个基因和有符号分数，使用完整排名。相同基因须先合并。"},Is={"GO BP":"GO 生物过程","GO MF":"GO 分子功能","GO CC":"GO 细胞组分"};function Vi({job:t,edit:e,run:i,cancel:n,busy:s,error:r,changeMode:c,switchBackground:a,forget:d,clearSaved:u,previous:p,restore:g,folded:m,toggle:w}){let{input:S,opts:b,gmt:y,background:x}=t,{species:M,mode:C,library:N}=b,z=M==="custom",B=f=>e({...t,opts:{...b,...f}}),D=(f,_)=>e({...t,[f]:_}),[P,L]=(0,v.useState)(!1);(0,v.useEffect)(()=>L(!1),[t,m]);let F=()=>{u(),e({opts:{...b,geneColumn:"",scoreColumn:"",sheet:"",adjColumn:"",fcColumn:"",backgroundColumn:"",backgroundSheet:""},input:{text:""}})};function E(f,_,X="number",G={}){return v.default.createElement("label",null,_,v.default.createElement("input",{type:X,"aria-label":_,step:X==="number"?"any":void 0,...G,value:b[f]??"",onChange:Z=>B({[f]:X==="number"&&Z.target.value!==""?Number(Z.target.value):Z.target.value})}))}let h=(f,_,X,G)=>v.default.createElement(Bs,{type:f,value:_,label:X,placeholder:G,onValue:Z=>D(f,Z),error:r}),I=Et.find(f=>f.id===N),q=v.default.createElement(se,{map:Hs,value:C,label:"分析方法",change:c}),j=v.default.createElement("div",{className:"pl-line pl-input-actions"},p&&(p.input?.text||p.input?.name||p.background||p.gmt)?v.default.createElement("button",{className:"pl-link",onClick:()=>g(p)},"返回我的输入"):v.default.createElement("button",{className:"pl-link",onClick:()=>e(Dt(C,M),!0)},"载入示例"),v.default.createElement("i",null),v.default.createElement("button",{className:"pl-muted",title:p?"清空当前方法的示例和草稿":"清空当前方法的输入",onClick:F},"清空"),w&&!m&&v.default.createElement("button",{className:"pl-icon pl-toggle","aria-label":"收起分析设置",title:"收起设置，扩大图表区域",onClick:w},v.default.createElement(O,{name:"panel",size:16})));return m?v.default.createElement("aside",{className:"pl-card pl-toolbar pl-row pl-wrap"},v.default.createElement("button",{className:"pl-btn",onClick:w,"aria-expanded":"false","aria-label":"展开分析设置"},v.default.createElement(O,{name:"sliders"}),"分析设置",v.default.createElement(O,{name:"down",size:13})),q,j):v.default.createElement("aside",{className:"pl-controls pl-card"},v.default.createElement("div",{className:"pl-row pl-line"},v.default.createElement("h2",{className:"pl-line"},v.default.createElement(O,{name:"sliders",size:18}),"分析设置"),j),q,v.default.createElement("div",{className:"pl-split pl-species"},v.default.createElement("label",null,"物种",v.default.createElement("select",{"aria-label":"物种",value:M,onChange:f=>{let _=f.target.value;if(t.demo)return e(Dt(C,_),!0);e({...t,gmt:void 0,opts:{...b,species:_,library:_==="custom"?"custom":(z?"reactome":N.split("-").slice(0,-1).join("-"))+"-"+_}})}},Object.entries(vt).map(([f,_])=>v.default.createElement("option",{key:f,value:f},_)))),v.default.createElement("label",null,"基因集库",v.default.createElement("select",{"aria-label":"基因集库",value:N,disabled:z,onChange:f=>B({library:f.target.value})},z?v.default.createElement("option",{value:"custom"},"自定义 GMT"):Et.filter(f=>f.species===M).map(f=>v.default.createElement("option",{key:f.id,value:f.id},Is[f.name]||f.name))))),I&&v.default.createElement("small",{className:"pl-lib"},v.default.createElement(O,{name:"stack",size:14}),I.name," ",I.version," · ",I.terms.toLocaleString("en-US")," 个集合"),z&&h("gmt",y,"自定义库"),v.default.createElement("div",null,h("input",S,{ora:"输入基因",de:"差异表达全表",gsea:"基因与排名分数"}[C],{ora:"粘贴基因编号，或导入表格",de:"gene	log2FoldChange	padj",gsea:"gene	score"}[C]),v.default.createElement("small",null,Os[C]," 可拖入 CSV、TSV、TXT、XLSX 或 RNK。")),C==="ora"&&v.default.createElement("div",null,v.default.createElement("label",null,"背景基因",v.default.createElement("select",{"aria-label":"背景基因",value:x?"custom":"library",onChange:f=>a(f.target.value==="custom")},v.default.createElement("option",{value:"library"},"所选库的全部已注释基因"),v.default.createElement("option",{value:"custom"},"自定义 · 全部可测基因"))),x?v.default.createElement("div",{style:{marginTop:10}},h("background",x,"可测背景","包含所有测得的基因")):v.default.createElement("small",null,"建议使用实验中全部可测基因作背景。")),C==="de"&&v.default.createElement(v.default.Fragment,null,v.default.createElement(se,{label:"筛选方向",value:b.direction,map:{up:"上调",down:"下调",both:"合并"},change:f=>B({direction:f})}),v.default.createElement("div",{className:"pl-split"},E("absFC","|log₂FC| ≥"),E("adjP","校正 P ≤"))),C==="gsea"&&v.default.createElement("div",{className:"pl-split"},E("permutations","置换次数"),E("seed","随机种子")),v.default.createElement("details",{onToggle:f=>{f.currentTarget.open||L(!1)}},v.default.createElement("summary",null,v.default.createElement(O,{name:"settings"}),"参数与列名",v.default.createElement(O,{name:"down",size:14})),v.default.createElement("div",{className:"pl-split"},E("minSize","最小集合"),E("maxSize","最大集合"),E("alpha","BH 阈值"),C==="gsea"?E("weight","权重指数"):null),v.default.createElement("div",{className:"pl-split"},E("geneColumn","基因列","text",{placeholder:"自动识别"}),E("sheet","工作表","text",{placeholder:"第一张"}),C==="gsea"&&E("scoreColumn","分数列","text",{placeholder:"score"}),C==="de"&&v.default.createElement(v.default.Fragment,null,E("fcColumn","倍数变化列","text",{placeholder:"log2FC"}),E("adjColumn","校正 P 列","text",{placeholder:"padj"})),x&&v.default.createElement(v.default.Fragment,null,E("backgroundColumn","背景列","text",{placeholder:"gene"}),E("backgroundSheet","背景工作表","text",{placeholder:"第一张"}))),v.default.createElement("button",{className:"pl-link",onClick:()=>e({...t,opts:{...Kt,species:M,library:N,mode:C}},t.demo)},"恢复默认参数"),v.default.createElement("div",{className:"pl-clear-all"},P?v.default.createElement("div",{role:"group","aria-label":"清除会话数据确认"},v.default.createElement("small",null,"将清除三种方法的全部输入、背景和上次结果。已下载的文件会保留。"),v.default.createElement("div",{className:"pl-row"},v.default.createElement("button",{type:"button",className:"pl-btn",onClick:()=>L(!1)},"取消"),v.default.createElement("button",{type:"button",className:"pl-btn pl-confirm",onClick:d},"确认清除"))):v.default.createElement("button",{type:"button",className:"pl-muted",onClick:()=>L(!0)},v.default.createElement(O,{name:"trash",size:14}),"清除会话数据"))),v.default.createElement("div",{className:"pl-launch"},v.default.createElement("button",{title:"Ctrl + Enter 或 ⌘ + Enter","aria-keyshortcuts":"Control+Enter Meta+Enter",className:"pl-primary pl-run",disabled:s==="export",onClick:s?n:()=>i(t)},v.default.createElement(O,{name:s?"stop":"run",size:18}),s==="run"?"取消分析":s?"正在导出…":"运行分析")))}var T=Nt(require("react"),1),Ye="#132e54",gt="#506b8f",we="#2764e6",Ki="#0ea5cd",Qi="#eaf4ff",Zi="#bf572a",bt=900,mt=12,lt=51,zt=466,_t=495,le=t=>t==null?"—":t===0?"0":Math.abs(t)<.001||Math.abs(t)>=1e3?t.toExponential(2):Number(t.toPrecision(3)).toString(),Ct=t=>String(t+1).padStart(2,"0"),oe=(t,e,i)=>Math.max(e,Math.min(i,t)),ve=t=>t.direction??(t.es==null?"":t.es<0?"negative":"positive");function Ze(t,e,i){let n=[""],s=e,r=Array.from(String(t)),c=a=>/[^\x00-\xff]/u.test(a)?1.05:/[il.!:|,' ]/.test(a)?.32:/[WMwm%]/.test(a)?.96:/[a-z]/.test(a)?.55:.68;for(let a=0;a<r.length;a++){let d=r[a],u=c(d);if(i>1&&n.length===1&&a&&r[a-1]===" "&&d!==" "){let p=0;for(let g=a;g<r.length&&r[g]!==" "&&p<=e;g++)p+=c(r[g]);p>s&&p<=e&&(s=0)}if(u>s){if(n.length===i){n[n.length-1]=Array.from(n.at(-1)).slice(0,-2).join("").trimEnd()+"…";break}s=e,n.push("")}!n.at(-1)&&!d.trim()||(n[n.length-1]+=d,s-=u)}return n}function Ji(t,e,i,n=mt,s=zt){if(!t.length)return;let r=Math.min(7,t.length,Math.max(1,Math.floor((s-8)/62)),Math.ceil(Math.sqrt(t.length*s/i))),c=Math.ceil(t.length/r);t.forEach((a,d)=>{let u=Math.floor(d/r),p=Math.min(r,t.length-u*r);a.x=n+s/2+(d%r-(p-1)/2)*(s-12)/r,a.y=e+(u+.5)*i/c})}function Je(t,e,i,n,s=mt,r=zt){let c=[],a=new Set(t);for(let b of a){let y=new Set([b]);for(let x of y){a.delete(x);for(let M of x.links)y.add(Ri(M,x))}c.push([...y])}if(c.length>1){let b=[[],[]];for(let C of c.sort((N,z)=>z.length-N.length))b[b[0].length<=b[1].length?0:1].push(...C);let y=r>n,x=y?r:n,M=oe(x*b[0].length/t.length,78,x-78);for(let[C,N]of b.entries()){let z=e.filter(P=>N.includes(P.a)),B=C?M:0,D=C?x-M:M;y?Je(N,z,i,n,s+B,D):Je(N,z,i+B,D,s,r)}return}let d=t.length,u=s+r/2,p=i+n/2,g=r/2-37,m=n/2-37,w=Math.sqrt((r-40)*(n-40)/d);if(d===2){let b=r>n;for(let[y,x]of t.entries()){let M=y?1:-1;x.x=u+M*(b?Math.min(g,r*.24):g*.13),x.y=p+M*(b?m*.13:Math.min(m,n*.24))}return}t.forEach((b,y)=>{let x=2*Math.PI*y/d+.22;b.x=u+g*.82*Math.cos(x),b.y=p+m*.82*Math.sin(x)});function S(b,y,x){let M=b.x-y.x,C=b.y-y.y,N=Math.hypot(M,C)||.01,z=x*M/N,B=x*C/N;b.dx+=z,b.dy+=B,y.dx-=z,y.dy-=B}for(let b=0;b<190;b++){let y=1-b/190;for(let x of t)x.dx=(u-x.x)*.035,x.dy=(p-x.y)*.035;for(let x=0;x<d;x++)for(let M=x+1;M<d;M++){let C=t[x],N=t[M],z=Math.hypot(C.x-N.x,C.y-N.y);S(C,N,.11*w**2/Math.max(6,z))}for(let{a:x,b:M,score:C}of e){let N=Math.hypot(x.x-M.x,x.y-M.y),z=56+(.88-.56*C)*w;S(x,M,(z-N)*(.13+.22*C))}for(let x of t){let M=Math.min(.62,(y*10+.2)/(Math.hypot(x.dx,x.dy)||1));x.x=oe(x.x+x.dx*M,u-g,u+g),x.y=oe(x.y+x.dy*M,p-m,p+m)}}for(let[b,y,x]of[["x",u,g],["y",p,m]]){let M=Math.min(...t.map(z=>z[b])),C=Math.max(...t.map(z=>z[b])),N=Math.min(2*x/Math.max(1,C-M),d<=3?1.25:2.7);for(let z of t)z[b]=y+(z[b]-(M+C)/2)*N*.93}for(let b=0;b<70;b++){let y=!0;for(let x=0;x<d;x++)for(let M=x+1;M<d;M++){let C=t[x],N=t[M],z=C.x-N.x,B=C.y-N.y,D=Math.hypot(z,B),P=C.r+N.r+16-D;if(!(P<=.1)){y=!1;for(let[L,F]of[[C,1],[N,-1]])L.x=oe(L.x+F*P*.51*(D?z/D:1),u-g,u+g),L.y=oe(L.y+F*P*.51*(D?B/D:0),p-m,p+m)}}if(y)return}Ji(t,i,n,s,r)}function Ws({a:t,b:e},i,n){let s=e.x-t.x,r=e.y-t.y,c=Math.hypot(s,r),a=1/0,d="";for(let u of[0,44,-44,82,-82,128,-128]){let p=(t.x+e.x)/2-u*r/c,g=(t.y+e.y)/2+u*s/c;if(p<mt+5||p>mt+zt-5||g<lt+5||g>n-5)continue;let m=Math.abs(u)*.02;for(let w of i){if(w===t||w===e)continue;let S=1/0;for(let b=1;b<28;b++){let y=b/28,x=1-y,M=x*x*t.x+2*x*y*p+y*y*e.x-w.x,C=x*x*t.y+2*x*y*g+y*y*e.y-w.y;S=Math.min(S,M*M+C*C)}m+=Math.max(0,w.r+7-Math.sqrt(S))}if(m<a&&(a=m,d="M"+t.x+" "+t.y+" Q"+p.toFixed(2)+" "+g.toFixed(2)+" "+e.x+" "+e.y),m===0)break}return d}function qs(t,e,i){let n=t.map((p,g)=>({i:g,row:p,genes:new Set(p.genes),links:[]})),s=Math.max(1,...n.map(p=>p.genes.size)),r=[];for(let p of n){p.r=13+11*Math.sqrt(p.genes.size/s);for(let g of n.slice(p.i+1)){if(ve(p.row)!==ve(g.row))continue;let m=0;for(let b of p.genes)g.genes.has(b)&&m++;let w=p.genes.size+g.genes.size-m;if(!m||m/w<e)continue;let S={a:p,b:g,shared:m,union:w,score:m/w,id:Ct(p.i)+"-"+Ct(g.i)};r.push(S),p.links.push(S),g.links.push(S)}}let c=n.filter(p=>p.links.length),a=n.filter(p=>!p.links.length),d=a.length&&c.length?32+Math.ceil(a.length/7)*65:0,u=lt+i-d;c.length&&Je(c,r,lt,i-d),Ji(a,d?u+28:lt+18,d?d-28:i-62);for(let p of n)p.links.sort((g,m)=>m.score-g.score),p.x=+p.x.toFixed(2),p.y=+p.y.toFixed(2);for(let p of r)p.path=Ws(p,c,u);return{nodes:n,edges:r,solo:a,boundary:u}}var Ri=(t,e)=>t.a===e?t.b:t.a,Qe=(t,e)=>t.a===e||t.b===e,Gs=(t,e,i)=>e?ve(t.row)==="negative"?Zi:we:t.row.q<=i?we:"#537697",tn=t=>"共享 "+t.shared+" / 并集 "+t.union+" · Jaccard "+le(t.score),Yt=t=>Ct(t.i)+"  "+t.row.name,ye=(t,e)=>(e?"核心 ":"命中 ")+t.genes.size+"  ·  "+(e?"NES "+le(t.row.nes):"富集倍数 "+le(t.row.fold))+"  ·  BH "+le(t.row.q);function Yi({y:t,a:e,edge:i,ranked:n}){if(!e&&!i)return null;let s=i?Ct(i.a.i)+" ↔ "+Ct(i.b.i)+"   "+i.a.row.name+"  /  "+i.b.row.name:Yt(e),r=[];if(i){for(let a of i.a.genes)if(i.b.genes.has(a)&&r.push(a),r.length===7)break}let c=i?tn(i)+"  ·  "+r.join("、")+(i.shared>r.length?"…":""):ye(e,n)+"  ·  "+(e.links.length?e.links.length+" 个邻居，最相似 "+Ct(Ri(e.links[0],e).i)+"   Jaccard "+le(e.links[0].score):"当前阈值下无邻居");return T.default.createElement("g",{pointerEvents:"none"},T.default.createElement("rect",{x:"12",y:t,width:"876",height:"60",rx:"10",fill:Qi}),T.default.createElement("rect",{x:"12",y:t+13,width:"3.5",height:"34",rx:"2",fill:we}),T.default.createElement("text",{x:"28",y:t+23,fontWeight:"650",fontSize:"14"},Ze(s,56,1)[0]),T.default.createElement("text",{x:"28",y:t+45,fontSize:"12.5",fill:"#345679"},Ze(c,63,1)[0]))}function en({rows:t,selected:e,onPick:i,meta:n,threshold:s=.3}){let r=n.mode==="gsea",c=n.alpha??.05,[a,d]=(0,T.useState)(null),u=(0,T.useMemo)(()=>{let h=t.slice(0,20);if(t.length>20&&e&&!h.some(I=>I.id===e.id)){let I=t.find(q=>q.id===e.id);I&&(h[19]=I)}return h},[t,e?.id]),p=u.length<=12?39:29,g=Math.max(305,p*u.length+37),m=lt+g+12,w=m+119,{nodes:S,edges:b,solo:y,boundary:x}=(0,T.useMemo)(()=>qs(u,s,g),[u,s,g]),M=S.find(h=>h.row.id===e?.id),C=S.find(h=>h===a),N=b.find(h=>h===a),z=h=>Gs(h,r,c),B=r?"同向核心基因":"命中基因",D=h=>r&&ve(h.a.row)==="negative"?"#df8655":Ki,P=C||N,L=[n.example?"合成示例":"",{human:"人",mouse:"小鼠",custom:"自定义"}[n.species],n.library?.name,n.library?.version,r?"预排序 GSEA":n.mode==="de"?"差异表 ORA":"ORA",n.n!=null?"n = "+n.n:"",n.tested!=null?"BH / "+n.tested:"",n.library?.doi?"DOI "+n.library.doi:""].filter(Boolean).join(" · "),F=()=>d(null);function E(h,I=!1){return i?{onMouseEnter:()=>d(h),onMouseLeave:F,onFocus:()=>d(h),onBlur:F,onClick:()=>i(h.row),role:"button",tabIndex:I?-1:0,cursor:"pointer","aria-label":Yt(h)+" · "+ye(h,r)+" · "+h.links.length+" 个邻居","aria-pressed":M===h,onKeyDown:q=>{(q.key==="Enter"||q.key===" ")&&(q.preventDefault(),i(h.row)),q.key==="Escape"&&F();let j={ArrowRight:h.i+1,ArrowDown:h.i+1,ArrowLeft:h.i-1,ArrowUp:h.i-1,Home:0,End:S.length-1}[q.key];Number.isInteger(j)&&(q.preventDefault(),q.currentTarget.ownerSVGElement.querySelectorAll("[data-node]")[(j+S.length)%S.length]?.focus())}}:{}}return T.default.createElement("svg",{className:"pl-figure",xmlns:"http://www.w3.org/2000/svg",width:bt,height:w,viewBox:"0 0 "+bt+" "+w,role:"group","aria-label":"通路相似度网络",fontFamily:"Segoe UI, Microsoft YaHei, sans-serif",fontSize:"13",fill:Ye,onMouseLeave:F},T.default.createElement("title",null,"通路相似度网络 · "+(n.library?.name||"PathwayLens")),T.default.createElement("desc",null,B+"按交集除以并集计算 Jaccard，连线阈值 "+s+"。"),T.default.createElement("rect",{width:bt,height:w,fill:"white"}),T.default.createElement("text",{x:"14",y:"29",fontSize:"16",fontWeight:"700"},"通路相似度网络"),T.default.createElement("text",{x:"148",y:"29",fill:gt},S.length," 项 · ",b.length," 条连线"),T.default.createElement("g",{fill:gt,fontSize:"12.5"},T.default.createElement("circle",{cx:"335",cy:"24",r:"7",fill:"#d7eaff",stroke:"#7dafe8"}),T.default.createElement("circle",{cx:"352",cy:"26",r:"4.5",fill:"#d7eaff",stroke:"#7dafe8"}),T.default.createElement("text",{x:"365",y:"29"},r?"核心数":"命中数"),T.default.createElement("circle",{cx:"445",cy:"24",r:"5.5",fill:we}),T.default.createElement("text",{x:"457",y:"29"},r?"正向":"BH ≤ "+c),T.default.createElement("circle",{cx:"546",cy:"24",r:"5.5",fill:r?Zi:"#537697"}),T.default.createElement("text",{x:"558",y:"29"},r?"负向":"BH > "+c),T.default.createElement("line",{x1:"684",x2:"705",y1:"24",y2:"24",stroke:Ki,strokeWidth:"3.5",strokeLinecap:"round"}),T.default.createElement("text",{x:"715",y:"29",fill:Ye,fontWeight:"600"},"Jaccard ≥ "+s)),T.default.createElement("rect",{x:mt,y:lt,width:zt,height:g,rx:"14",fill:"#f4f9ff",stroke:"#dceafa"}),!!(b.length&&y.length)&&T.default.createElement("g",null,T.default.createElement("line",{x1:mt+16,x2:mt+zt-16,y1:x,y2:x,stroke:"#c7ddf5",strokeDasharray:"3 4"}),T.default.createElement("text",{x:mt+16,y:x+20,fontSize:"12",fill:gt},"无连线 · ",y.length," 项")),!b.length&&T.default.createElement("text",{x:mt+zt/2,y:lt+g-20,textAnchor:"middle",fill:gt},S.length<2?"至少需要两个条目才能比较":"当前阈值下，没有符合条件的连线"),b.map(h=>{let I=Qe(h,M);return T.default.createElement("g",{key:h.id,"data-edge":h.id,"data-score":h.score,"data-shared":h.shared,onMouseEnter:()=>d(h),onMouseLeave:F,cursor:i?"help":void 0},T.default.createElement("title",null,Yt(h.a)+" ↔ "+Yt(h.b)+`
`+tn(h)),i&&T.default.createElement("path",{"data-transient":"edge-input",d:h.path,fill:"none",stroke:"transparent",strokeWidth:"9",pointerEvents:"stroke"}),T.default.createElement("path",{d:h.path,fill:"none",stroke:D(h),strokeWidth:.75+3.2*h.score,strokeOpacity:I?.75:b.length>60?.16:.39,pointerEvents:"none"}))}),P&&T.default.createElement("g",{"data-transient":"true",pointerEvents:"none"},T.default.createElement("rect",{x:mt+1,y:lt+1,width:zt-2,height:x-lt-2,rx:"13",fill:"#f4f9ff",opacity:".78"}),(C?C.links:[N]).map(h=>T.default.createElement("path",{key:h.id,d:h.path,stroke:D(h),strokeWidth:1+3.5*h.score,fill:"none",strokeOpacity:".92"}))),S.map(h=>T.default.createElement("g",{key:h.row.id,"data-node":h.row.id,transform:"translate("+h.x+","+h.y+")",...E(h)},T.default.createElement("title",null,Yt(h)+" · "+h.row.id+`
`+ye(h,r)+" · "+h.links.length+" 个邻居"),T.default.createElement("circle",{r:h.r+6,fill:"transparent"}),h===M&&T.default.createElement("circle",{r:h.r+4,fill:"white",stroke:z(h),strokeWidth:"1.8"}),T.default.createElement("circle",{r:h.r,fill:z(h),stroke:"white",strokeWidth:"2"}),T.default.createElement("text",{y:"4.7",textAnchor:"middle",fontSize:"13.5",fontWeight:"700",fill:"#fff",pointerEvents:"none"},Ct(h.i)))),T.default.createElement("text",{x:_t+8,y:lt+18,fontWeight:"600",fill:gt},"条目索引"),T.default.createElement("text",{x:bt-22,y:lt+18,textAnchor:"end",fontSize:"12",fontWeight:"600",fill:gt},r?"核心数":"命中数"),T.default.createElement("line",{x1:_t,x2:bt-12,y1:lt+27,y2:lt+27,stroke:"#d9e6f6"}),S.map(h=>{let I=Ze(h.row.name,22,p===39?2:1),q=lt+32+(h.i+.5)*p;return T.default.createElement("g",{key:h.row.id,"data-index":h.row.id,transform:"translate("+_t+","+q+")",...E(h,!0)},T.default.createElement("title",null,Yt(h)+" · "+h.row.id+`
`+ye(h,r)),T.default.createElement("rect",{width:bt-_t-12,y:1-p/2,height:p-2,rx:"7",fill:h===M?Qi:h.i%2?"#f7faff":"white"}),T.default.createElement("text",{x:"10",y:"4.5",fontSize:"12.5",fill:z(h),fontWeight:"700"},Ct(h.i)),T.default.createElement("text",{x:"40",fontWeight:h===M?650:450,fontSize:"13.5"},I.map((j,f)=>T.default.createElement("tspan",{key:f,x:"40",y:I.length>1?f*16-3:4.5},j))),T.default.createElement("text",{x:bt-_t-22,y:"4.5",fontWeight:"600",textAnchor:"end",fill:z(h)},h.genes.size))}),T.default.createElement(Yi,{y:m,a:M||S[0],ranked:r}),P&&T.default.createElement("g",{"data-transient":"true",pointerEvents:"none"},S.map(h=>{let I=C===h||N&&Qe(N,h),q=C?.links.find(j=>Qe(j,h));return!I&&!q?T.default.createElement("circle",{key:h.i,cx:h.x,cy:h.y,r:h.r+6,fill:"#f4f9ff",opacity:".65"}):T.default.createElement("g",{key:h.i},T.default.createElement("circle",{cx:h.x,cy:h.y,r:h.r+6,fill:"none",stroke:I?Ye:D(q),strokeWidth:I?2:1.5}),T.default.createElement("rect",{x:_t,y:lt+33+h.i*p,width:bt-_t-12,height:p-2,rx:"7",fill:"none",stroke:I?"#679ded":"#c2e2f9",strokeWidth:"1.5"}))}),T.default.createElement(Yi,{y:m,a:C,edge:N,ranked:r})),T.default.createElement("text",{x:"14",y:w-34,fontSize:"12.5",fill:gt},B,"的交集数 ÷ 并集数。线越粗，相似度越高。连线仅表示成员重叠。"),T.default.createElement("text",{x:"14",y:w-12,fontSize:"11.5",fill:gt},L),T.default.createElement("text",{x:bt-13,y:w-12,textAnchor:"end",fontSize:"11.5",fill:gt,fontWeight:"600"},"PathwayLens"))}var o=Nt(require("react"),1);var l=Nt(require("react"),1);var K=t=>t==null||!Number.isFinite(t)?"—":t===0?"0":Math.abs(t)<.001||Math.abs(t)>=1e3?t.toExponential(2):Number(t.toPrecision(3)).toString(),et=896,Lt="#132e54",$="#506b8d",it="#2764e6",dt="#1547b9",ei="#0ea5cd",js="#eaf4ff",ii="#d8e6f7",xt="#c35b21",Xs={fontVariantNumeric:"tabular-nums"},Mt=(t,e,i)=>Math.max(e,Math.min(t,i)),ke=t=>t>0?"+"+K(t):K(t),ni=t=>K(t*100)+"%",si=t=>t===Number.MIN_VALUE?"<1e−323":K(t),Pt=t=>t==null?"—":t===Number.MIN_VALUE?"<1e−323":Number(t.toPrecision(6)).toString(),re=["#83cce9","#64bce9","#49aae7","#3697e5","#2d85e7","#2c74e9","#2764e6","#2054ce","#1446b9","#10379a"],Re=t=>/[^\x00-\xff]/u.test(t)?1.04:/[ilI.,'’!|: ]/.test(t)?.31:/[MWmw@]/.test(t)?.91:/[A-Z]/.test(t)?.69:.56;function Bt(t,e,i){let n=[...String(t??"")],s=e/i,r=0,c=0;for(let a=0;a<n.length;a++)if(r+=Re(n[a]),r<=s-1.1&&(c=a+1),r>s)return n.slice(0,c).join("").trimEnd()+"…";return n.join("")}function Ce(t,e,i,n=2){let s=[...String(t??"").trim()],r=[];for(;s.length&&r.length<n-1;){let c=0,a=0,d=0;for(;c<s.length&&a+Re(s[c])<=e/i;)a+=Re(s[c]),/[\s/,\-\u3000-\uffff]/.test(s[c])&&(d=c+1),c++;if(c===s.length)break;let u=d>c*.55?d:c;r.push(s.splice(0,Math.max(1,u)).join("").trim())}return r.push(Bt(s.join("").trim(),e,i)),r}function sn({text:t,x:e,active:i}){let n=e-42,s=Bt(t,n,13.5)===t?[t]:Ce(t,n,12.5);return l.default.createElement("text",{x:e,textAnchor:"end",fontWeight:i?650:500,fill:i?dt:Lt,fontSize:s.length===1?13.5:12.5},s.map((r,c)=>l.default.createElement("tspan",{key:c,x:e,y:s.length===1?4.6:c===0?-2.5:11.8},r)))}function Me({width:t=et,height:e,meta:i,title:n,description:s,children:r}){let c=[i.example?"合成示例":"",vt[i.species],i.library.name+" "+i.library.version,kt[i.mode],"n = "+i.n,"BH 校正 "+i.tested+" 项",i.library.doi?"DOI "+i.library.doi:""].filter(Boolean).join("   ·   ");return l.default.createElement("svg",{className:"pl-figure",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 "+t+" "+e,width:t,height:e,role:"group","aria-label":n,fontFamily:"Segoe UI, Microsoft YaHei, sans-serif",fontSize:"13",fill:Lt,style:Xs},l.default.createElement("title",null,n+" · "+i.library.name),l.default.createElement("desc",null,s),l.default.createElement("rect",{width:t,height:e,fill:"#fff"}),r,l.default.createElement("line",{x1:16,x2:t-16,y1:e-(t<et?55:31),y2:e-(t<et?55:31),stroke:ii}),t<et?l.default.createElement("g",{fill:$,fontSize:"11.5"},Ce(c,t-34,11.5,2).map((a,d)=>l.default.createElement("text",{key:d,x:17,y:e-39+d*14},a))):l.default.createElement("text",{x:17,y:e-11,fontSize:"11.5",fill:$},Bt(c,t-154,11.5)),l.default.createElement("g",{transform:"translate("+(t-116)+" "+(e-15)+")"},l.default.createElement("path",{d:"M0 3 L6 -4 L12 1",fill:"none",stroke:it,strokeWidth:"1.5"}),l.default.createElement("circle",{cy:"3",r:"2.4",fill:ei}),l.default.createElement("circle",{cx:"6",cy:"-4",r:"2.6",fill:it}),l.default.createElement("circle",{cx:"12",cy:"1",r:"2.4",fill:dt}),l.default.createElement("text",{x:"20",y:"4",fontSize:"12",fill:dt,fontWeight:"650"},"PathwayLens")))}function ae({title:t,details:e,x:i,y:n,height:s,color:r=it,width:c=342}){let a=Ce(t,c-32,13.5),d=19+a.length*17+e.length*18,u=Mt(i-c/2,9,et-c-9),p=Mt(n>d+31?n-d-23:n+23,7,s-d-7);return l.default.createElement("g",{"data-transient":"tooltip",role:"tooltip",pointerEvents:"none",transform:"translate("+u+" "+p+")"},l.default.createElement("rect",{x:"-2",y:"3",width:c+4,height:d+3,rx:"10",fill:Lt,opacity:".075"}),l.default.createElement("rect",{width:c,height:d,rx:"8",fill:"#fff",stroke:"#aacaf7"}),l.default.createElement("rect",{x:"1",y:"11",width:"3",height:d-22,rx:"1.5",fill:r}),a.map((g,m)=>l.default.createElement("text",{key:m,x:"14",y:21+m*17,fontSize:"13.5",fontWeight:"650"},g)),e.map((g,m)=>l.default.createElement("text",{key:m,x:"14",y:23+a.length*17+m*18,fill:m===0?r:$,fontWeight:m===0?600:450,fontSize:"12.5"},Bt(g,c-32,12.5))))}function Ae(t,e){return[t.es==null?"命中 "+t.hits+"/"+e.n+"  ("+ni(t.geneRatio)+")    背景 "+t.size+"/"+e.N:"ES "+ke(t.es)+"    NES "+ke(t.nes)+"    核心 "+t.hits+"/"+t.size,t.es==null?"富集倍数 "+Pt(t.fold)+"    期望命中 "+Pt(t.expected):"峰位 "+t.peak+"    同号置换 "+t.sameSign+"/"+e.permutations,"P "+Pt(t.p)+"    BH q "+Pt(t.q),t.id]}function oi({width:t=et,numberY:e=4,r:i,index:n,meta:s,y:r,selected:c,onPick:a,h:d,hover:u,setHover:p,columns:g=0,children:m}){let w=c?.id===i.id,S=()=>p(C=>C?.r===i?C:{r:i,index:n,column:g?0:-1}),b=()=>p(null);function y(C){if(C.key==="Enter"||C.key===" ")a(i);else if(C.key==="Escape"){b();return}else if(g&&["ArrowLeft","ArrowRight"].includes(C.key)){let N=u?.r===i?u.column:-1;p({r:i,index:n,column:Mt(N+(C.key==="ArrowLeft"?-1:1),0,g-1)})}else if(["ArrowUp","ArrowDown","Home","End"].includes(C.key)){let N=C.currentTarget.ownerSVGElement.querySelectorAll(".pl-hit"),z=C.key==="Home"?0:C.key==="End"?N.length-1:n+(C.key==="ArrowUp"?-1:1);N[Mt(z,0,N.length-1)]?.focus()}else return;C.preventDefault(),C.stopPropagation()}let x=[i.name,...Ae(i,s)].join(" · "),M=a?{onClick:()=>a(i),onFocus:S,onBlur:b,onPointerEnter:()=>p({r:i,index:n,column:-1}),onPointerLeave:b,onKeyDown:y,tabIndex:0,role:"button","aria-pressed":w,"aria-label":x,style:{cursor:"pointer",outline:"none"}}:{};return l.default.createElement("g",{className:"pl-hit",transform:"translate(0 "+r+")",...M},!a&&l.default.createElement("title",null,x),l.default.createElement("rect",{className:"pl-band",x:6,y:-d/2,rx:"6",width:t-12,height:d,fill:w?js:"#f6faff",fillOpacity:w?.9:n%2?.54:0}),w&&l.default.createElement("rect",{x:"6",y:-d/2+4,width:"3",height:d-8,rx:"1.5",fill:it}),l.default.createElement("text",{x:"17",y:e,fontSize:"11",fill:w?dt:"#728aab",fontWeight:w?650:450},String(n+1).padStart(2,"0")),m,a&&u?.r===i&&l.default.createElement("rect",{"data-transient":"row",pointerEvents:"none",x:6,y:-d/2,rx:"6",width:t-12,height:d,fill:"none",stroke:"#6da0f3",strokeWidth:"1.3"}))}function ht({x:t,y:e=23,fill:i,text:n,dotted:s=!1}){return l.default.createElement("g",{transform:"translate("+t+" "+e+")",fontSize:"12",fill:$},s?l.default.createElement("line",{x1:"0",x2:"18",y1:"0",y2:"0",stroke:i,strokeWidth:"1.7",strokeDasharray:"4 3"}):l.default.createElement("rect",{x:"0",y:"-5",width:"12",height:"10",rx:"3",fill:i}),l.default.createElement("text",{x:s?24:18,y:"4"},n))}function on(t){if(!(t>0))return 1;let e=10**Math.floor(Math.log10(t));return([1,1.25,1.5,2,2.5,3,4,5,6,8,10].find(n=>n*e>=t*(1-1e-12))??10)*e}function ti(t,e){return Math.max(3,12*Math.sqrt(t/e))}function Us({rows:t,selected:e,onPick:i,meta:n,bar:s,axis:r,score:c,bound:a,two:d,ratio:u,maxLog:p,maxHits:g,fillFor:m}){let[w,S]=(0,l.useState)(null),b=382,y=34,x=270,M=80,C=62,N=M+C*t.length,z=Math.max(258,N+83),B=h=>y+(x-y)*(d?(1+h/a)/2:h/a),D=t[w?.index]===w?.r&&w?.r,P=4,L=n.mode==="gsea",F=d?[-a,0,a]:Array.from({length:P+1},(h,I)=>I*a/P),E="BH q ≤ "+K(n.alpha);return l.default.createElement(Me,{width:b,height:z,meta:n,title:r,description:s?"条长代表校正 P 值的负对数。":"气泡面积表示基因数，颜色越深表示校正 P 值越小。"},l.default.createElement("rect",{x:6,y:2,width:b-12,height:47,rx:7,fill:"#f1f7ff"}),l.default.createElement("text",{x:15,y:19,fontSize:13,fontWeight:650},r),l.default.createElement("text",{x:b-15,y:19,fontSize:11.5,fill:dt,textAnchor:"end"},E),s?l.default.createElement(l.default.Fragment,null,l.default.createElement(ht,{x:16,y:35,fill:it,text:L?"正向富集":"达到阈值"}),l.default.createElement(ht,{x:127,y:35,fill:L?xt:"#a9c6ee",text:L?"负向富集":"未达阈值"}),l.default.createElement("text",{x:b-15,y:39,fontSize:11.5,textAnchor:"end",fill:$},"条越长，BH q 越小")):l.default.createElement(l.default.Fragment,null,l.default.createElement("circle",{cx:21,cy:35,r:4.5,fill:"#cee1ff",stroke:"#4985ed"}),l.default.createElement("circle",{cx:39,cy:35,r:8,fill:"#cee1ff",stroke:"#4985ed"}),l.default.createElement("text",{x:54,y:39,fontSize:11.5,fill:$},L?"核心数":"命中数"," ≤ ",g),l.default.createElement("text",{x:222,y:39,fontSize:11.5,textAnchor:"end",fill:$},"−log₁₀ q　0"),re.map((h,I)=>l.default.createElement("rect",{key:h,width:8.3,x:228+I*8,y:30,height:10,fill:h})),l.default.createElement("text",{x:314,y:39,fontSize:11.5,fill:$},K(p))),l.default.createElement("g",{fontSize:11.5,fill:$},F.map((h,I)=>l.default.createElement("text",{key:I,x:B(h),y:70,textAnchor:"middle"},u?ni(h):Number(h.toPrecision(4)).toString())),l.default.createElement("text",{x:b-16,y:70,textAnchor:"end"},"BH 校正 P")),t.map((h,I)=>{let q=c(h),j=B(q??0),f=B(0),_=e?.id===h.id,X=m(h),G=Bt(h.name,b-56,13),Z=ti(h.hits,g)*.85;return l.default.createElement(oi,{key:h.id,width:b,r:h,index:I,meta:n,selected:e,onPick:i,hover:w,setHover:S,y:M+C*(I+.5),h:C-2,numberY:-10},l.default.createElement("text",{x:37,y:-10,fill:_?dt:Lt,fontSize:13,fontWeight:_?650:500},G),l.default.createElement("g",{transform:"translate(0 10)"},l.default.createElement("line",{x1:y,x2:x,stroke:"#cadcf2",strokeWidth:1.6}),F.map((J,W)=>l.default.createElement("line",{key:W,x1:B(J),x2:B(J),y1:-6,y2:6,stroke:J===0?"#839ec0":"#d2e2f6"})),s?l.default.createElement("rect",{x:y,width:Math.max(0,j-y),y:-7,height:14,rx:4,fill:X}):q==null?l.default.createElement("text",{x:f,y:4,fill:$},"NA"):l.default.createElement(l.default.Fragment,null,l.default.createElement("line",{x1:f,x2:j,stroke:"#8db6f3",strokeWidth:2.5}),_&&l.default.createElement("circle",{cx:j,r:Z+2.3,fill:"none",stroke:it,strokeWidth:1.4}),l.default.createElement("circle",{cx:j,r:Z,fill:X,stroke:"#fff"})),l.default.createElement("text",{x:b-16,y:4.6,textAnchor:"end",fontSize:12.5,fontWeight:h.q<=n.alpha?650:500,fill:h.q<=n.alpha?dt:$},si(h.q))))}),l.default.createElement("text",{x:b/2,y:N+19,textAnchor:"middle",fontSize:12,fill:$},d?"低分端 ←　NES　→ 高分端":r),D&&l.default.createElement(ae,{title:D.name,details:Ae(D,n),x:b/2,y:M+C*(w.index+.5),height:z,width:350,color:D.es<0?xt:it}))}function $s({rows:t,selected:e,onPick:i,meta:n,bar:s,metric:r="fold",slim:c=!1}){let[a,d]=(0,l.useState)(null),u=n.mode==="gsea",p=u&&!s,g=!u&&!s&&r==="ratio",m=318,w=et-115,S=37,b=70,y=b+S*t.length,x=Math.max(244,y+80),M=Math.max(...t.map(f=>f.hits),1),C=Math.max(1,...t.map(f=>f.negLog10Q)),N=f=>s?f.negLog10Q:u?f.nes:g?f.geneRatio:f.fold,z=Math.max(0,...t.map(f=>Math.abs(N(f)??0))),B=p?6:5,D=z===0?1:Math.min(g?1:1/0,on(z/(p?3:B))*(p?3:B)),P=f=>m+(w-m)*(p?(1+f/D)/2:f/D),L=s?-Math.log10(n.alpha):g||p?null:1,F=L!=null&&P(L)>m+7&&P(L)<w-4,E="BH q ≤ "+K(n.alpha),h=s?"−log₁₀ (BH 校正 P)":p?"标准化富集分数  NES":g?"命中比例  GeneRatio  (k/n)":"富集倍数  Fold enrichment",I=[...new Set([Math.max(1,Math.round(M/4)),Math.max(1,Math.round(M/2)),M])],q=t[a?.index]===a?.r&&a?.r,j=f=>s?u?f.es>0?it:xt:f.q<=n.alpha?it:"#a9c6ee":re[Mt(Math.round((re.length-1)*f.negLog10Q/C),0,re.length-1)];return c?l.default.createElement(Us,{rows:t,selected:e,onPick:i,meta:n,bar:s,axis:h,score:N,bound:D,two:p,ratio:g,maxLog:C,maxHits:M,fillFor:j}):l.default.createElement(Me,{height:x,meta:n,title:h,description:s?"条长代表校正 P 值的负对数，右列列出 BH q。":"气泡大小代表基因数，颜色越深表示校正 P 值越小。"},l.default.createElement("rect",{x:6,y:3,width:et-12,height:40,rx:8,fill:"#f2f7ff"}),s?l.default.createElement(l.default.Fragment,null,l.default.createElement(ht,{x:20,fill:it,text:u?"正向富集  +":E}),l.default.createElement(ht,{x:178,fill:u?xt:"#a9c6ee",text:u?"负向富集  −":"未达阈值"}),F&&l.default.createElement(ht,{x:m,fill:"#6581a8",text:"显著阈值  q = "+K(n.alpha),dotted:!0}),l.default.createElement("text",{x:et-20,y:27,textAnchor:"end",fontSize:"12",fill:$},"条越长，BH q 越小")):l.default.createElement(l.default.Fragment,null,l.default.createElement("text",{x:"19",y:"27",fontSize:"12",fill:$},u?"核心数":"命中数"),I.map((f,_)=>l.default.createElement("g",{key:f,transform:"translate("+(82+_*76)+" 23)"},l.default.createElement("circle",{r:ti(f,M),fill:"#c9defd",stroke:"#568fe6",strokeWidth:"1.2"}),l.default.createElement("text",{x:17,y:4,fontSize:"12",fill:Lt},f))),l.default.createElement("text",{x:m,y:"27",fontSize:"12",fill:$},"−log₁₀ (BH q)"),l.default.createElement("text",{x:408,y:"27",fontSize:"12",textAnchor:"end",fill:$},"0"),re.map((f,_)=>l.default.createElement("rect",{key:f,x:416+_*14,y:17.5,width:"14.3",height:"11",fill:f})),l.default.createElement("text",{x:565,y:27,fontSize:"12",fill:$},K(C)),F&&l.default.createElement(ht,{x:636,text:"1 倍",fill:"#6581a8",dotted:!0}),l.default.createElement("circle",{cx:749,cy:23,r:"3",fill:it}),l.default.createElement("text",{x:760,y:27,fontWeight:"550",fontSize:"12",fill:dt},E)),l.default.createElement("g",{fontSize:"12",fontWeight:"600",fill:$},l.default.createElement("text",{x:17,y:61},"条目"),l.default.createElement("text",{x:et-17,y:61,textAnchor:"end"},"BH 校正 P"),p&&l.default.createElement(l.default.Fragment,null,l.default.createElement("text",{x:m,y:61,fill:xt},"← 低分端"),l.default.createElement("text",{x:w,y:61,fill:dt,textAnchor:"end"},"高分端 →"))),Array.from({length:B+1},(f,_)=>{let X=D*(p?(_-3)/3:_/B),G=P(X);return l.default.createElement("g",{key:_},l.default.createElement("line",{x1:G,x2:G,y1:b,y2:y,stroke:X===0?"#9fb8d9":ii,strokeDasharray:X===0?void 0:"3 4"}),l.default.createElement("text",{x:G,y:y+17,textAnchor:"middle",fill:$,fontSize:"12"},g?ni(X):K(X)))}),t.map((f,_)=>{let X=N(f),G=P(X??0),Z=e?.id===f.id,J=f.q<=n.alpha,W=j(f),H=ti(f.hits,M),U=G-m>57&&(!F||G-P(L)>52||G<=P(L)||G>w-56);return l.default.createElement(oi,{key:f.id,r:f,index:_,meta:n,selected:e,onPick:i,hover:a,setHover:d,y:b+(_+.5)*S,h:S-2},l.default.createElement(sn,{x:m-20,text:f.name,active:Z}),s?l.default.createElement(l.default.Fragment,null,l.default.createElement("rect",{x:m,y:-9,width:Math.max(0,G-m),height:18,rx:"4",fill:W}),l.default.createElement("text",{x:U?G-6:G+6,y:4,textAnchor:U?"end":"start",fill:U&&(u||J)?"#fff":$,fontSize:"11.5",fontWeight:"550"},K(X)),u&&l.default.createElement("text",{x:m-10,y:4,textAnchor:"middle",fill:W,fontWeight:"700"},f.es>0?"+":"−")):X==null?l.default.createElement("text",{x:G,y:"4",textAnchor:"middle",fill:$},"NA"):l.default.createElement(l.default.Fragment,null,l.default.createElement("line",{x1:P(0),x2:G,y1:"0",y2:"0",stroke:Z?"#87b6fa":"#c0dafa",strokeWidth:Z?2:1.5}),Z&&l.default.createElement("circle",{cx:G,r:H+3,fill:"none",stroke:it,strokeWidth:"1.4"}),l.default.createElement("circle",{cx:G,r:H,fill:W,stroke:"#fff",strokeWidth:"1.25"})),!s&&J&&l.default.createElement("circle",{cx:et-89,cy:"0",r:"3",fill:it}),l.default.createElement("text",{x:et-17,y:4.5,textAnchor:"end",fill:J?dt:$,fontWeight:J?650:500,fontSize:"12.5"},si(f.q)))}),F&&l.default.createElement("line",{pointerEvents:"none",x1:P(L),x2:P(L),y1:b,y2:y,stroke:"#6581a8",strokeDasharray:"4 4",strokeWidth:"1.15",opacity:".74"}),l.default.createElement("line",{x1:m,x2:w,y1:y,y2:y,stroke:"#abc5e7"}),l.default.createElement("text",{x:(m+w)/2,y:y+39,textAnchor:"middle",fontSize:"13",fontWeight:"600"},h),q&&l.default.createElement(ae,{title:q.name,details:Ae(q,n),x:P(N(q)??0),y:b+(a.index+.5)*S,height:x,color:q.es<0?xt:dt}))}function Vs({rows:t,selected:e,onPick:i,meta:n}){let[s,r]=(0,l.useState)(null),{cols:c,total:a,sets:d}=(0,l.useMemo)(()=>{let D=new Map,P=t.map(F=>new Set(F.genes));for(let F of P)for(let E of F)D.set(E,(D.get(E)||0)+1);return{cols:[...D].sort((F,E)=>E[1]-F[1]||(F[0]<E[0]?-1:F[0]>E[0]?1:0)).slice(0,22),total:D.size,sets:P}},[t]),u=n.mode==="gsea",p=313,g=150,m=Math.min(50,(et-p-66)/Math.max(c.length,1)),w=34,S=g+t.length*w,b=S+43,y=D=>p+m*(D+.5),x=t[s?.index]===s?.r&&s?.r,M=x?s.column:-1,C=c[M]?.[0],N=C&&d[s.index].has(C),z=x?.es<0?xt:it,B=u?"核心":"命中";return l.default.createElement(Me,{height:b,meta:n,title:B+"基因矩阵",description:"每行一个条目，每列一个基因。列上方为该基因在图中的出现次数，末列为每个条目全部"+B+"基因数。"},l.default.createElement("text",{x:18,y:24,fontSize:"15",fontWeight:"650"},B,"基因矩阵"),l.default.createElement("text",{x:18,y:46,fontSize:"12.5",fill:$},"按图中出现次数排列，显示 ",c.length," / ",a," 个基因"),u?l.default.createElement(l.default.Fragment,null,l.default.createElement(ht,{x:18,y:72,text:"正向  +",fill:it}),l.default.createElement(ht,{x:104,y:72,text:"负向  −",fill:xt}),l.default.createElement(ht,{x:193,y:72,text:"非核心",fill:"#e2ebf7"})):l.default.createElement(l.default.Fragment,null,l.default.createElement(ht,{x:18,y:72,text:"命中",fill:it}),l.default.createElement(ht,{x:104,y:72,text:"未命中",fill:"#e2ebf7"})),l.default.createElement("rect",{x:"6",y:g-31,width:et-12,height:"26",rx:5,fill:"#f2f7ff"}),l.default.createElement("g",{fontSize:"12",fontWeight:"600",fill:$},l.default.createElement("text",{x:17,y:g-14},"条目"),l.default.createElement("text",{x:p-13,y:g-14,textAnchor:"end"},"出现次数"),l.default.createElement("text",{x:et-15,y:g-14,textAnchor:"end"},B,"数")),c.map(([D,P],L)=>{let F=y(L);return l.default.createElement("g",{key:D},l.default.createElement("title",null,D+" · "+P+" 个条目"),l.default.createElement("text",{transform:"translate("+(F-3)+" "+(g-54)+") rotate(-62)",fontSize:"12.5",fontWeight:"550"},Bt(D,99,12.5)),l.default.createElement("rect",{x:F-5,y:g-36-15*P/t.length,width:10,height:15*P/t.length,rx:2,fill:ei}),l.default.createElement("text",{x:F,y:g-14,textAnchor:"middle",fill:dt,fontSize:"12",fontWeight:"650"},P))}),C&&l.default.createElement("rect",{"data-transient":"column",x:y(M)-m/2,y:g-31,width:m,height:S-g+31,fill:"#b6dafe",opacity:".3",rx:"4",pointerEvents:"none"}),t.map((D,P)=>{let L=D.es<0?xt:it,F=e?.id===D.id,E=g+(P+.5)*w;return l.default.createElement(oi,{key:D.id,r:D,index:P,meta:n,y:E,selected:e,onPick:i,hover:s,setHover:r,columns:c.length,h:w-1},l.default.createElement(sn,{x:p-13,text:D.name,active:F}),c.map(([h],I)=>{let q=d[P].has(h),j=y(I);return l.default.createElement("g",{key:h,transform:"translate("+j+" 0)"},l.default.createElement("rect",{x:-m/2+1.8,width:m-3.6,y:-10.5,height:21,rx:"4",fill:q?L:F?"#d5e6fb":"#e9f0fa"}),q&&u&&l.default.createElement("path",{d:D.es<0?"M-4 0 H4":"M-4 0 H4 M0 -4 V4",stroke:"#fff",strokeWidth:"1.75",strokeLinecap:"round"}),i&&l.default.createElement("rect",{"data-transient":"cell",x:-m/2,y:-16,width:m,height:32,fill:"transparent",onPointerEnter:()=>r({r:D,index:P,column:I}),onPointerLeave:()=>r({r:D,index:P,column:-1})}))}),l.default.createElement("text",{x:et-16,y:4,textAnchor:"end",fontSize:"12.5",fill:F?dt:$,fontWeight:"600"},D.hits))}),x&&(C?l.default.createElement(l.default.Fragment,null,l.default.createElement("rect",{"data-transient":"active-cell",x:y(M)-m/2,y:g+(s.index+.5)*w-12,width:m,height:24,rx:"5",fill:"none",stroke:z,strokeWidth:"1.8",pointerEvents:"none"}),l.default.createElement(ae,{title:C+"  ·  "+(N?u?"核心基因":"命中":u?"非核心基因":"未命中"),details:[x.name,x.id,"在图中 "+c[M][1]+" / "+t.length+" 个条目中出现，BH q "+Pt(x.q)],x:y(M),y:g+(s.index+.5)*w,height:b,color:z})):l.default.createElement(ae,{title:x.name,details:Ae(x,n),x:p+170,y:g+(s.index+.5)*w,height:b,color:z})))}function Ks(t,e){let i=0,n=t.length-1;for(;n-i>1;){let d=i+n>>>1;t[d][0]<e?i=d:n=d}let[s,r]=t[i],[c,a]=t[n];return e===c?a:r+(a-r)*(e-s)/(c-s)}function nn(t,e,i){let n=0,s=t.length;for(;n<s;){let r=n+s>>>1;t[r]<e||i>0&&t[r]===e?n=r+1:s=r}return t[Mt(i>0?n:n-1,0,t.length-1)]}function Ys({data:t,x:e,y:i,color:n,top:s,bottom:r,height:c}){let[a,d]=(0,l.useState)(null),{points:u,peak:p,order:g,positions:m,members:w,edge:S}=t,b=g.length,y=a?.rank??p,[x,M]=g[y-1],C=Ks(u,y),N=S.has(x)?"核心基因":w.has(x)?"集合成员":"非集合成员",z=["排名 "+y+" / "+b+"    "+N,"排序分数 "+Pt(M),"运行 ES "+Pt(C)];function B(F){let E=F.currentTarget.getBoundingClientRect();return Mt(Math.round((F.clientX-E.left)*b/E.width),1,b)}function D(F){let E;switch(F.key){case"ArrowLeft":E=y-1;break;case"ArrowRight":E=y+1;break;case"ArrowUp":E=nn(m,y,1);break;case"ArrowDown":E=nn(m,y,-1);break;case"Home":E=1;break;case"End":E=b;break;case"PageUp":E=y+Math.ceil(b*.05);break;case"PageDown":E=y-Math.ceil(b*.05);break;case"Enter":case" ":E=p;break;case"Escape":if(!a)return;d(null);break;default:return}E!=null&&d({rank:Mt(E,1,b),pinned:!0}),F.preventDefault(),F.stopPropagation()}let P=e(y),L=i(C);return l.default.createElement("g",{"data-transient":"trace"},l.default.createElement("rect",{x:e(0),width:e(b)-e(0),y:s,height:r-s,fill:"transparent",role:"slider",tabIndex:0,"aria-label":"基因排名，左右逐位，上下跳至下一处或上一处命中，回车返回峰位","aria-valuemin":1,"aria-valuemax":b,"aria-valuenow":y,"aria-valuetext":[x,...z].join(" · "),style:{cursor:"crosshair",outline:"none"},onKeyDown:D,onFocus:()=>d(F=>F??{rank:p}),onBlur:()=>d(null),onPointerMove:F=>{a?.pinned||d({rank:B(F)})},onPointerLeave:()=>d(F=>F?.pinned?F:null),onClick:F=>{if(F.detail===0)return;let E=B(F);d(a?.pinned&&a.rank===E?null:{rank:E,pinned:!0})}}),a&&l.default.createElement("g",{pointerEvents:"none"},l.default.createElement("line",{x1:e(0),x2:e(b),y1:L,y2:L,stroke:"#5881b1",strokeDasharray:"3 4"}),l.default.createElement("line",{x1:P,x2:P,y1:s,y2:r,stroke:Lt,strokeOpacity:".72",strokeDasharray:"4 3"}),l.default.createElement("circle",{cx:P,cy:L,r:"9",fill:n,opacity:".16"}),l.default.createElement("circle",{cx:P,cy:L,r:"4.5",fill:"#fff",stroke:n,strokeWidth:"2"}),l.default.createElement(ae,{title:x+(a.pinned?"  ·  已固定":""),details:z,x:P+(y>b/2?-144:144),y:L,height:c,width:254,color:n})))}function Qs({selected:t,meta:e,ranked:i,onPick:n}){let s=(0,l.useMemo)(()=>{let W=ji(i,t.members,e.weight),H=i.slice().sort((U,rt)=>rt[1]-U[1]||(U[0]<rt[0]?-1:U[0]>rt[0]?1:0));return{...W,order:H,members:new Set(t.members),edge:new Set(W.genes)}},[t,i,e.weight]),{points:r,positions:c,peak:a,es:d,order:u}=s,p=u.length,g=486,m=75,w=et-27,S=88,b=304,y=W=>m+W*(w-m)/p,x=d<0?xt:it,[M,C]=r.reduce(([W,H],[,U])=>[Math.min(W,U),Math.max(H,U)],[0,0]),N=on((C-M)/5),z=Math.floor(M/N+1e-10),B=Math.ceil(C/N-1e-10),D=W=>b-(W/N-z)*(b-S)/(B-z),P=r.map(([W,H])=>y(W)+","+D(H)).join(" "),L=y(a),F=D(d),E=a>p/2,h=L+(E?-9:9),I=F+(d>0?-10:14),q=333,j=382,f=23,_=Math.max(Math.abs(u[0][1]),Math.abs(u[p-1][1])),X=Math.min(780,p),G=[...new Set([1,...[1,2,3].map(W=>Math.round(p*W/4)).filter(W=>W>1&&W<p),p])],Z="核心 "+t.hits+" / "+t.size,J=Ce(t.name,508,15);return l.default.createElement(Me,{height:g,meta:e,title:"运行富集分数",description:t.name+"。运行分数曲线、集合命中位置及排名分数，峰位 "+a+"，"+Z+"。"},l.default.createElement("rect",{x:"6",y:"4",width:et-12,height:"56",rx:"8",fill:"#f2f7ff"}),l.default.createElement("text",{x:"18",fontWeight:"650",fontSize:"15"},J.map((W,H)=>l.default.createElement("tspan",{key:H,x:"18",y:J.length===1?27:24+19*H},W))),J.length===1&&l.default.createElement("text",{x:"18",y:"46",fill:$,fontSize:"12"},Bt(t.id,360,12)+"    ·    "+Z),[["ES",ke(d)],["NES",ke(t.nes)],["BH q",si(t.q)]].map(([W,H],U)=>l.default.createElement("g",{key:W,transform:"translate("+(545+U*113)+" 0)"},l.default.createElement("line",{x1:0,x2:0,y1:15,y2:49,stroke:"#d1e2f8"}),l.default.createElement("text",{x:"55",y:"24",textAnchor:"middle",fill:$,fontSize:"12"},W),l.default.createElement("text",{x:"55",y:"45",textAnchor:"middle",fontWeight:"650",fontSize:"16",fill:U===2?dt:x},H))),l.default.createElement("text",{x:m-10,y:S-12,textAnchor:"end",fill:$,fontSize:"12"},"运行 ES"),Array.from({length:B-z+1},(W,H)=>{let U=(H+z)*N;return l.default.createElement("g",{key:H},l.default.createElement("line",{x1:m,x2:w,y1:D(U),y2:D(U),stroke:U===0?"#9bb8dd":ii,strokeDasharray:U===0?void 0:"3 4"}),l.default.createElement("text",{x:m-10,y:D(U)+4,textAnchor:"end",fill:$,fontSize:"12"},K(U)))}),l.default.createElement("polygon",{points:P,fill:x,opacity:".105"}),l.default.createElement("polyline",{points:P,stroke:x,strokeWidth:"2.4",fill:"none",strokeLinejoin:"round"}),l.default.createElement("line",{x1:L,x2:L,y1:F,y2:q+11,stroke:x,strokeDasharray:"4 4"}),l.default.createElement("circle",{cx:L,cy:F,r:"8",fill:x,opacity:".16"}),l.default.createElement("circle",{cx:L,cy:F,r:"4.5",fill:x,stroke:"#fff",strokeWidth:"1.6"}),l.default.createElement("text",{x:h,y:I,textAnchor:E?"end":"start",fill:x,fontWeight:"650",stroke:"#fff",strokeWidth:"3",paintOrder:"stroke"},"峰位 ",a),l.default.createElement("text",{x:m-10,y:q+4,textAnchor:"end",fill:$,fontSize:"12"},"集合命中"),l.default.createElement("rect",{x:m,y:q-11,width:w-m,height:22,fill:"#f1f6fc"}),l.default.createElement("rect",{x:d>0?m:L,y:q-11,width:d>0?L-m:w-L,height:22,fill:x,opacity:".08"}),c.map(W=>{let H=d>0?W<=a:W>a;return l.default.createElement("line",{key:W,x1:y(W),x2:y(W),y1:q-(H?11:8),y2:q+(H?11:8),stroke:H?x:"#7993b4",strokeWidth:H?1.8:1.3})}),l.default.createElement("text",{x:m-10,y:j+4,textAnchor:"end",fill:$,fontSize:"12"},"排序分数"),l.default.createElement("line",{x1:m,x2:w,y1:j,y2:j,stroke:"#aec5e0"}),Array.from({length:X},(W,H)=>{let U=Math.floor(H*p/X),rt=Math.floor((H+1)*p/X),St=Math.max(0,u[U][1]/_),Zt=Math.min(0,u[rt-1][1]/_);return l.default.createElement("g",{key:H},St>0&&l.default.createElement("rect",{x:y(U),y:j-f*St,width:y(rt)-y(U)+.12,height:f*St,fill:ei}),Zt<0&&l.default.createElement("rect",{x:y(U),y:j,width:y(rt)-y(U)+.12,height:-f*Zt,fill:"#e58b52"}))}),l.default.createElement("text",{x:m-10,y:j-f+3,fill:$,fontSize:"11",textAnchor:"end"},K(_)),l.default.createElement("text",{x:m-10,y:j+f+3,fill:$,fontSize:"11",textAnchor:"end"},K(-_)),G.map((W,H)=>l.default.createElement("g",{key:W},l.default.createElement("line",{x1:y(W),x2:y(W),y1:"408",y2:"412",stroke:"#9bb8dd"}),l.default.createElement("text",{x:y(W),y:"425",fontSize:"12",textAnchor:H===G.length-1?"end":"middle",fill:$},W))),l.default.createElement(ht,{x:m,y:443,fill:x,text:"核心成员  "+t.hits}),l.default.createElement(ht,{x:m+127,y:443,fill:"#7993b4",text:"其余成员  "+(t.size-t.hits)}),l.default.createElement("text",{x:(m+w)/2,y:"447",textAnchor:"middle",fill:Lt,fontSize:"13",fontWeight:"600"},"基因排名"),l.default.createElement("text",{x:w,y:"447",textAnchor:"end",fill:$,fontSize:"12"},"高分 → 低分"),n&&l.default.createElement(Ys,{key:t.id,data:s,x:y,y:D,color:x,top:S,bottom:j+f,height:g}))}function ln({kind:t,...e}){return t==="matrix"?l.default.createElement(Vs,{...e}):t==="trace"&&e.selected?l.default.createElement(Qs,{...e}):l.default.createElement($s,{...e,bar:t==="bar"})}function rn(t,e){if(!t.size||!e.length)return 0;let i=0;for(let n of e)t.has(n)&&i++;return i/(t.size+e.length-i)}function an(t,e,i=!1){let n=[],s=[],r=0;for(let c of t)if(c.hits){if(i&&s.some(a=>a.direction===c.direction&&rn(a.ids,c.genes)>=.7)){r++;continue}if(n.push(c),i&&s.push({ids:new Set(c.genes),direction:c.direction}),n.length>=e)break}return{retained:n,skipped:r}}function pn(t,e){if(!e||!e.hits)return[];let i=new Set(e.genes),n=[];for(let s of t){if(!s.hits||s.id===e.id||s.direction!==e.direction)continue;let r=rn(i,s.genes);r>0&&n.push({item:s,score:r})}return n.sort((s,r)=>r.score-s.score||s.item.p-r.item.p).slice(0,4)}function Se(t,e,i){let n=URL.createObjectURL(new Blob([t],{type:i})),s=document.createElement("a");s.download=e,s.href=n,document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(n),3e4)}async function Zs(t,e,i){if(!t)throw Error("请先选择有命中项的图。");let n=t.cloneNode(!0);n.querySelectorAll("[data-transient]").forEach(c=>c.remove()),n.querySelectorAll("[role=button]").forEach(c=>{c.removeAttribute("role"),c.removeAttribute("tabindex"),c.removeAttribute("aria-pressed"),c.style.removeProperty("cursor")}),n.querySelectorAll("[cursor]").forEach(c=>c.removeAttribute("cursor"));let s=new XMLSerializer().serializeToString(n);if(e==="svg")return Se(s,i+".svg","image/svg+xml;charset=utf-8");let r=URL.createObjectURL(new Blob([s],{type:"image/svg+xml"}));try{let c=new Image;c.src=r,await c.decode();let a=document.createElement("canvas");a.width=c.width*3,a.height=c.height*3,a.getContext("2d").drawImage(c,0,0,a.width,a.height);let d=await new Promise(u=>a.toBlob(u,"image/png"));if(!d)throw Error("PNG 导出失败。");Se(d,i+".png","image/png")}finally{URL.revokeObjectURL(r)}}var At=t=>t.toLocaleString("en-US");function Js({m:t,go:e}){let i=[["纳入基因",At(t.n),"/ "+At(t.inputCount),"dna","核对输入与映射"],[t.mode==="gsea"?"有注释基因":t.backgroundType==="自定义背景"?"自定义背景":"背景基因",At(t.mode==="gsea"?t.annotated:t.N),"","stack","查看背景与方法"],["检验集合",At(t.tested),"","network","查看所有检验条目"],["显著条目",At(t.significant),"BH ≤ "+t.alpha,"target","仅查看显著条目"]];return o.default.createElement("section",{className:"pl-summary","aria-label":"本轮统计"},i.map(([n,s,r,c,a],d)=>o.default.createElement("button",{className:"pl-card pl-metric",key:n,title:a,"aria-label":a,onClick:()=>e(d)},o.default.createElement("span",{className:"pl-metric-icon"},o.default.createElement(O,{name:c,size:21})),o.default.createElement("span",{className:"pl-metric-body"},o.default.createElement("span",{className:"pl-stat-name"},n,o.default.createElement(O,{name:"forward",size:12})),o.default.createElement("strong",null,s),r&&o.default.createElement("small",null,r)))))}function cn({items:t,columns:e,onPick:i,selected:n,limit:s=10,empty:r="无符合条件的条目。"}){let[c,a]=(0,o.useState)(0),d=Math.max(1,Math.ceil(t.length/s)),u=Math.min(d-1,c);return o.default.createElement(o.default.Fragment,null,o.default.createElement("div",{className:"pl-scroll"},o.default.createElement("table",null,o.default.createElement("thead",null,o.default.createElement("tr",null,e.map(([p])=>o.default.createElement("th",{key:p},p)))),o.default.createElement("tbody",null,t.slice(u*s,(u+1)*s).map((p,g)=>o.default.createElement("tr",{key:g,className:i?n?.id===p.id?"pl-active":"pl-click":"",onClick:i?()=>i(p):void 0},e.map(([m,w])=>o.default.createElement("td",{key:m},w(p)))))))),!t.length&&o.default.createElement("div",{className:"pl-nothing"},r),o.default.createElement("div",{className:"pl-row pl-pager"},o.default.createElement("small",null,"共 ",At(t.length)," 条"),o.default.createElement("div",{className:"pl-line"},o.default.createElement("button",{className:"pl-icon","aria-label":"上一页",disabled:!u,onClick:()=>a(u-1)},o.default.createElement(O,{name:"back"})),o.default.createElement("span",null,u+1," / ",d),o.default.createElement("button",{className:"pl-icon","aria-label":"下一页",disabled:u===d-1,onClick:()=>a(u+1)},o.default.createElement(O,{name:"forward"})))))}function Rs({result:t}){let{meta:e,audit:i,backgroundAudit:n}=t,[s,r]=(0,o.useState)("all"),[c,a]=(0,o.useState)(""),u=(s==="bg"?n:i).filter(p=>(s!=="check"||!p.included&&p.status!=="仅背景"||p.note.startsWith("别名"))&&(!c||[p.id,p.symbol,p.note,p.status].join(" ").toLowerCase().includes(c.toLowerCase())));return o.default.createElement("section",{className:"pl-card pl-pad"},o.default.createElement("div",{className:"pl-row pl-wrap"},o.default.createElement("h2",null,"输入核对"),o.default.createElement(se,{label:"核对范围",map:{all:"全部输入",check:"需复核",...n.length?{bg:"背景表"}:{}},value:s,change:r})),o.default.createElement("div",{className:"pl-row pl-wrap pl-qa-info"},o.default.createElement("div",null,Object.entries(s==="bg"?e.backgroundCounts:e.counts).map(([p,g])=>o.default.createElement("span",{className:"pl-chip",key:p},p," ",g))),o.default.createElement("input",{value:c,"aria-label":"查找编号",onChange:p=>a(p.target.value),placeholder:"查找编号或状态"})),o.default.createElement(cn,{key:s+c,items:u,limit:14,empty:"此范围没有待显示的记录。",columns:[["原行",p=>p.row],["输入",p=>p.id||"空"],["标准符号",p=>o.default.createElement("b",null,p.symbol||"—")],["状态",p=>o.default.createElement("span",{className:p.included?"pl-good":"pl-muted"},p.status)],...e.mode==="ora"?[]:[["分数",p=>p.score??"—"]],...e.mode==="de"?[["校正 P",p=>p.adj??"—"]]:[],["依据与备注",p=>p.note]]}))}function to({m:t}){let e={分析方法:kt[t.mode]+" · "+vt[t.species],基因集库:t.library.name+" "+t.library.version,来源:t.library.source,标识符版本:t.idSnapshot,背景定义:t.backgroundType+" · N = "+t.N,集合大小:t.minSize+" – "+t.maxSize+"（与背景或排名求交后）",多重检验:"对本轮 "+t.tested+" 项统一做 Benjamini–Hochberg 校正，阈值 "+t.alpha,数据来源:t.inputName,"数据库 SHA-256":t.library.sha256,...t.parameters};return o.default.createElement("section",{className:"pl-card pl-pad pl-methods"},o.default.createElement("h2",null,"分析记录"),o.default.createElement("p",null,t.mode==="gsea"?"按分数降序，使用基因集置换得到同号经验 P 值，加一修正后统一做 BH 校正。这里的 BH 校正 P 值与经典 GSEA 软件给出的汇总 FDR 估计不同。":"单侧超几何检验计算观察到当前命中数或更多的概率。富集倍数等于命中比例除以背景比例。所有符合大小条件的集合均参与校正，包括零命中项。"),o.default.createElement("dl",null,Object.entries(e).filter(([,i])=>i!==""&&i!=null).map(([i,n])=>o.default.createElement(o.default.Fragment,{key:i},o.default.createElement("dt",null,i),o.default.createElement("dd",null,n)))),t.library.id.startsWith("go-")&&o.default.createElement("p",null,"© Gene Ontology Consortium · CC BY 4.0 · DOI ",t.library.doi,"。按 is_a 和 part_of 关系累积祖先注释。"),o.default.createElement("p",null,"通路间可能共享大量基因。富集反映统计关联，仅凭这些结果无法判断通路激活、抑制或因果关系。"))}function eo({a:t,b:e,clear:i,ranked:n,onGene:s}){let r=new Set(t.genes),c=e.genes.filter(p=>r.has(p)),a=r.size+e.genes.length-c.length,d=t.id===e.id,u=!n||t.direction===e.direction;return o.default.createElement("section",{className:"pl-compare"},o.default.createElement("div",{className:"pl-row pl-wrap"},o.default.createElement("b",{className:"pl-line"},o.default.createElement(O,{name:"compare"}),"通路对比"),o.default.createElement("button",{className:"pl-link",onClick:i},"结束对比",o.default.createElement(O,{name:"cross",size:13}))),o.default.createElement("div",{className:"pl-compare-title"},o.default.createElement("b",null,"A"),t.name),d?o.default.createElement("small",null,"已固定 A，点击图中其他条目比较",n?"同向核心":"命中","基因。"):o.default.createElement(o.default.Fragment,null,o.default.createElement("div",{className:"pl-compare-title"},o.default.createElement("b",null,"B"),e.name),u?o.default.createElement(o.default.Fragment,null,o.default.createElement("div",{className:"pl-overlap",role:"img","aria-label":"仅 A "+(t.hits-c.length)+"，共有 "+c.length+"，仅 B "+(e.hits-c.length)},[t.hits-c.length,c.length,e.hits-c.length].map((p,g)=>o.default.createElement("span",{key:g,style:{width:100*p/a+"%"}}))),o.default.createElement("div",{className:"pl-key"},o.default.createElement("span",null,"仅 A ",t.hits-c.length),o.default.createElement("span",null,"共有 ",c.length),o.default.createElement("span",null,"仅 B ",e.hits-c.length)),o.default.createElement("small",null,"Jaccard 相似度",o.default.createElement("b",null,c.length," / ",a," · ",(c.length/a*100).toFixed(1),"%")),c.length>0&&o.default.createElement("div",{className:"pl-genes pl-shared"},c.map(p=>o.default.createElement("button",{className:"pl-chip",key:p,onClick:()=>s(p)},p)))):o.default.createElement("small",null,"两个条目富集方向不同，请选择同方向条目以比较核心基因。")))}function io({close:t,children:e,notice:i}){let n=(0,o.useRef)(null);return(0,o.useEffect)(()=>{let s=n.current;return s.showModal(),()=>s.close()},[]),o.default.createElement("dialog",{"aria-label":"图表与条目详情",className:"pl-focus",ref:n,onCancel:s=>{s.preventDefault(),t()}},e,i&&o.default.createElement("div",{role:"status",className:"pl-notice"},o.default.createElement(O,{name:"check"}),i))}function no({row:t,m:e,onTrace:i,rows:n,pick:s,gene:r,onGene:c,onCompare:a,notify:d}){let u=e.mode==="gsea",p=Xi(e.library,t.id),g=(0,o.useMemo)(()=>pn(n,t),[n,t]),[m,w]=(0,o.useState)(!1);return o.default.createElement("div",{className:"pl-evidence"},o.default.createElement("div",{className:"pl-row pl-wrap"},o.default.createElement("div",{className:"pl-name"},o.default.createElement("h3",null,t.name),p?o.default.createElement("a",{target:"_blank",rel:"noopener noreferrer",referrerPolicy:"no-referrer",href:p},t.id,o.default.createElement(O,{name:"link",size:12})):o.default.createElement("small",null,t.id)),o.default.createElement("span",{className:t.q<=e.alpha?"pl-yes":"pl-no"},t.q<=e.alpha?"显著":"未达阈值"," · BH ",K(t.q))),o.default.createElement("div",{className:"pl-stats"},(u?[["NES",K(t.nes)],["ES",K(t.es)],["集合大小",t.size],["同号置换",t.sameSign],["P",K(t.p)]]:[["命中比",t.hits+" / "+e.n],["背景比",t.size+" / "+e.N],["富集倍数",K(t.fold)],["期望命中",K(t.expected)],["P",K(t.p)]]).map(([S,b])=>o.default.createElement("span",{key:S},S," ",o.default.createElement("b",null,b))),a&&o.default.createElement("button",{className:"pl-link",onClick:a},o.default.createElement(O,{name:"compare"}),"加入对比"),u&&o.default.createElement("button",{className:"pl-link",onClick:i},"查看曲线",o.default.createElement(O,{name:"forward",size:13}))),o.default.createElement("div",{className:"pl-genes"},o.default.createElement("strong",null,u?"核心基因":"命中基因"," · ",t.hits)," ",t.genes.slice(0,m?t.hits:14).map(S=>o.default.createElement("button",{className:"pl-chip","aria-pressed":S===r,key:S,title:"筛选包含 "+S+" 的条目",onClick:()=>c(S)},S)),t.hits>14&&o.default.createElement("button",{className:"pl-link",onClick:()=>w(!m)},m?"收起":"展开 "+t.hits+" 个")),t.hits>0&&o.default.createElement("div",{className:"pl-gene-tools pl-row pl-wrap"},o.default.createElement("small",null,"点击基因精确筛选"),o.default.createElement("button",{className:"pl-link",onClick:async()=>{try{await navigator.clipboard.writeText(t.genes.join(`
`)),d("已复制 "+t.hits+" 个基因")}catch{d("剪贴板不可用，请从 Excel 提取基因")}}},o.default.createElement(O,{name:"copy",size:13}),"复制基因")),g.length>0&&o.default.createElement("details",{className:"pl-related"},o.default.createElement("summary",null,"相似条目 ",o.default.createElement(O,{name:"down",size:14})),o.default.createElement("small",null,"按当前筛选结果中",u?"同向核心":"命中","基因的交集数除以并集数排序。相似度只用于比较。"),g.map(({item:S,score:b})=>o.default.createElement("button",{key:S.id,onClick:()=>s(S)},o.default.createElement("span",null,S.name),o.default.createElement("b",null,(b*100).toFixed(1),"%")))))}function dn({result:t,demo:e,report:i,busy:n,error:s,notify:r,notice:c}){let{meta:a,rows:d,ranked:u}=t,[p,g]=(0,o.useState)("overview"),[m,w]=(0,o.useState)("bubble"),[S,b]=(0,o.useState)(10),[y,x]=(0,o.useState)(""),[M,C]=(0,o.useState)("hits"),[N,z]=(0,o.useState)("q"),[B,D]=(0,o.useState)(""),[P,L]=(0,o.useState)("all"),F=(0,o.useRef)(null),[E,h]=(0,o.useState)(!1),[I,q]=(0,o.useState)(null),[j,f]=(0,o.useState)("fit"),_=(0,o.useRef)(null),X=(0,o.useRef)(!1),[G,Z]=(0,o.useState)("fold"),[J,W]=(0,o.useState)(.7),[H,U]=(0,o.useState)(""),[rt,St]=(0,o.useState)(null),Zt=(0,o.useRef)(null),pe=(0,o.useRef)(null),[Jt,li]=(0,o.useState)(!1),wn=!!(y||H||M!=="hits"||P!=="all"||N!=="q"||Jt);function ri(A="hits"){x(""),U(""),C(A),L("all"),z("q"),D(""),li(!1)}function ai(A){U(A===H?"":A),x(""),pe.current?.scrollIntoView({block:"nearest"})}function vn(A){A<2?g(A===0?"audit":"methods"):(ri(A===2?"all":"sig"),g("table"))}let Ot=m==="network",ce=Ot?Math.min(20,S):S,yt=(0,o.useMemo)(()=>{let A=y.toLowerCase().trim(),at=d.filter(st=>(!H||st.genes.includes(H))&&(M==="all"||st.hits>0)&&(M!=="sig"||st.q<=a.alpha)&&(P==="all"||st.direction===P)&&(!A||st.name.toLowerCase().includes(A)||st.id.toLowerCase().includes(A)||st.genes.some(qt=>qt.toLowerCase().includes(A))));return N==="effect"&&at.sort((st,qt)=>u?Math.abs(qt.nes||0)-Math.abs(st.nes||0):qt.fold-st.fold),N==="hits"&&at.sort((st,qt)=>qt.hits-st.hits),at},[y,M,N,P,d,H,a.alpha,u]),{retained:Rt,skipped:kn}=(0,o.useMemo)(()=>an(yt,ce,Jt),[yt,ce,Jt]),R=yt.find(A=>A.id===B)||Rt[0];function It(A){D(A.id),A.hits||St(null),p==="table"&&g("overview")}let Wt=R&&R.hits&&!Rt.includes(R)?[...Rt.slice(0,ce-1),R]:Rt,pi=e?"示例数据":"本次结果",te=!!(Wt.length&&R?.hits);(0,o.useEffect)(()=>{E?X.current=!0:X.current&&(X.current=!1,(_.current?.disabled?pe.current?.querySelector("input"):_.current)?.focus({preventScroll:!0}))},[E]),(0,o.useEffect)(()=>{let A=F.current;if(!A)return;let at=new ResizeObserver(([st])=>q(Math.round(st.contentRect.width)));return at.observe(A),()=>at.disconnect()},[te,E,m,p]);let Ee=I!=null&&I<695,Te=Ee&&j==="fit"&&(m==="bubble"||m==="bar"),ci=j==="fit"?"100%":Number(j)*(Ot?9:8.96)+"px",Cn="PathwayLens-"+a.mode+"-"+a.library.id,Mn=[["条目",A=>o.default.createElement("button",{className:"pl-table-link",onClick:()=>It(A)},A.name,o.default.createElement("small",null,A.id))],["集合大小",A=>A.size],[u?"核心数":"命中数",A=>A.hits],...u?[["ES",A=>K(A.es)],["NES",A=>K(A.nes)]]:[["富集倍数",A=>K(A.fold)]],["P",A=>K(A.p)],["BH 校正 P",A=>o.default.createElement("b",{className:A.q<=a.alpha?"pl-good":""},K(A.q))]],di=o.default.createElement("section",{className:"pl-card pl-out"+(E?" pl-expanded":"")},E&&o.default.createElement("div",{className:"pl-row pl-focusbar"},o.default.createElement("div",{className:"pl-line"},o.default.createElement(O,{name:"plot",size:19}),o.default.createElement("h2",null,a.library.name," · ",kt[a.mode]),o.default.createElement("small",null,vt[a.species]," · ",pi)),o.default.createElement("button",{className:"pl-btn",onClick:()=>h(!1),"aria-label":"退出放大"},o.default.createElement(O,{name:"cross"}),"退出放大 ",o.default.createElement("kbd",null,"Esc"))),o.default.createElement("div",{className:"pl-row pl-wrap pl-tools",ref:pe},o.default.createElement("div",{className:"pl-search"},o.default.createElement(O,{name:"search"}),o.default.createElement("input",{value:y,onChange:A=>x(A.target.value),placeholder:"搜索条目、ID 或基因","aria-label":"搜索结果"}),y&&o.default.createElement("button",{"aria-label":"清除搜索",onClick:()=>x("")},o.default.createElement(O,{name:"cross",size:14}))),o.default.createElement("div",{className:"pl-line pl-wrap"},u&&o.default.createElement("select",{value:P,onChange:A=>L(A.target.value),"aria-label":"富集方向"},o.default.createElement("option",{value:"all"},"双向"),o.default.createElement("option",{value:"positive"},"正向"),o.default.createElement("option",{value:"negative"},"负向")),o.default.createElement("select",{value:M,onChange:A=>C(A.target.value),"aria-label":"条目范围"},o.default.createElement("option",{value:"hits"},"有命中"),o.default.createElement("option",{value:"sig"},"仅显著"),o.default.createElement("option",{value:"all"},"全部检验")),o.default.createElement("select",{value:N,onChange:A=>z(A.target.value),"aria-label":"排序"},o.default.createElement("option",{value:"q"},"按 BH ↑"),o.default.createElement("option",{value:"effect"},u?"按 |NES| ↓":"按倍数 ↓"),o.default.createElement("option",{value:"hits"},"按数量 ↓")),p==="overview"?m!=="trace"&&o.default.createElement("select",{"aria-label":"显示条数",onChange:A=>b(+A.target.value),value:ce},[5,10,15,20,...Ot?[]:[30]].map(A=>o.default.createElement("option",{value:A,key:A},"Top ",A))):o.default.createElement("button",{className:"pl-btn",disabled:!!n||!yt.length,onClick:()=>i("csv",yt)},o.default.createElement(O,{name:"save"}),"筛选 CSV"))),wn&&o.default.createElement("div",{className:"pl-condition pl-line pl-wrap"},H&&o.default.createElement("button",{className:"pl-chip",onClick:()=>U(""),title:"移除精确基因筛选"},u?"核心":"命中","基因 · ",H,o.default.createElement(O,{name:"cross",size:13})),o.default.createElement("span",{role:"status"},"筛选后 ",At(yt.length)," / ",At(a.tested)," 项"),o.default.createElement("button",{className:"pl-link",onClick:()=>ri()},o.default.createElement(O,{name:"undo",size:13}),"重置筛选")),p==="table"?o.default.createElement(cn,{key:[M,y,N,P,H].join("|"),items:yt,columns:Mn,onPick:It,selected:R}):o.default.createElement("div",{className:"pl-workbench"},o.default.createElement("div",{className:"pl-canvas"},o.default.createElement("div",{className:"pl-row pl-wrap pl-plotbar"},o.default.createElement(se,{label:"图形",map:{bubble:"气泡图",bar:"条形图",matrix:"基因矩阵",network:"通路网络",...u?{trace:"富集曲线"}:{}},icons:{bubble:"plot",bar:"bar",matrix:"matrix",network:"network",trace:"trace"},value:m,change:w}),o.default.createElement("div",{className:"pl-line"},(E||Ee||j!=="fit")&&te&&o.default.createElement("select",{"aria-label":"图表缩放",className:"pl-zoom",title:"调整屏幕上的图表大小",value:j,onChange:A=>{f(A.target.value),F.current&&(F.current.scrollLeft=0)}},o.default.createElement("option",{value:"fit"},"适应宽度"),[75,100,125,150,200].map(A=>o.default.createElement("option",{key:A,value:A},A,"%"))),["svg","png"].map(A=>o.default.createElement("button",{key:A,className:"pl-link",title:A==="svg"?"保存矢量图":"保存三倍分辨率位图",disabled:!te,onClick:()=>Zs(F.current?.querySelector("svg"),A,Cn+"-"+m).then(()=>r("已请求下载 "+A.toUpperCase())).catch(at=>{E&&h(!1),s(at.message)})},o.default.createElement(O,{name:"save",size:14}),A.toUpperCase())),!E&&o.default.createElement("button",{ref:_,"aria-label":"放大图表",title:"放大图表与详情",className:"pl-icon",onClick:()=>h(!0),disabled:!te},o.default.createElement(O,{name:"expand"})))),te?o.default.createElement(o.default.Fragment,null,o.default.createElement("div",{className:"pl-plot"+(j==="fit"?"":" pl-zoomed")+(Te?" pl-slim":""),key:m,ref:F,style:{"--pl-chart-width":ci}},Ot?o.default.createElement(en,{rows:Wt,meta:a,selected:R,onPick:It,threshold:J}):o.default.createElement(ln,{kind:m,rows:Wt,meta:a,ranked:u,selected:R,onPick:It,metric:G,slim:Te})),o.default.createElement("div",{className:"pl-hint"},Ee&&!Te&&j==="fit"&&o.default.createElement("div",{className:"pl-pan-hint"},"需要看细节时，可在图上方切到 100% 并横向滚动。"),j!=="fit"&&I!=null&&parseFloat(ci)>I&&o.default.createElement("div",{className:"pl-pan-hint"},"横向滚动查看完整图表，导出保留全图。"),o.default.createElement("div",{className:"pl-row pl-wrap"},m==="bubble"&&!u?o.default.createElement("label",{className:"pl-line"},"横轴",o.default.createElement("select",{"aria-label":"气泡图横轴",value:G,onChange:A=>Z(A.target.value)},o.default.createElement("option",{value:"fold"},"富集倍数"),o.default.createElement("option",{value:"ratio"},"命中比例"))):Ot?o.default.createElement("label",{className:"pl-line"},"相似度 ≥"," ",o.default.createElement("input",{type:"range",min:"0.05",max:"1",step:"0.05","aria-label":"网络相似度阈值",value:J,onChange:A=>W(+A.target.value)}),o.default.createElement("b",null,Math.round(J*100),"%")):o.default.createElement("span",null,m==="trace"?"移动查看分数，点击固定，再点解除":m==="matrix"?"色块表示基因归属":"选择条目查看命中详情"),m!=="trace"&&o.default.createElement("label",{className:"pl-line"},o.default.createElement("input",{type:"checkbox",checked:Jt,onChange:A=>{li(A.target.checked),D("")}}),"精简相似条目"),R&&!E&&o.default.createElement("button",{className:"pl-link",onClick:()=>Zt.current?.scrollIntoView({block:"nearest"})},"查看条目详情",o.default.createElement(O,{name:"down",size:13}))),R&&!Rt.includes(R)&&R.hits>0&&o.default.createElement("div",null,"图中保留了当前选择，替换最后一项。"),Jt&&m!=="trace"&&o.default.createElement("div",null,"按排序跳过与已选",u?"同向核心":"命中","基因 Jaccard 相似度 ≥ 70% 的条目。本图跳过"," ",kn," 项，检验和校正保持不变。",Ot&&J>=.7&&"如需查看相似条目之间的连线，请关闭精简或调低阈值。"),m==="trace"&&o.default.createElement("label",{className:"pl-line pl-trace-select"},"条目",o.default.createElement("select",{"aria-label":"曲线条目",value:R?.id,onChange:A=>It(Wt.find(at=>at.id===A.target.value))},Wt.map(A=>o.default.createElement("option",{value:A.id,key:A.id},A.name)))))):o.default.createElement("div",{className:"pl-nothing"},R&&!R.hits?o.default.createElement(o.default.Fragment,null,o.default.createElement("p",null,"所选条目没有命中基因，已保留统计详情。"),Wt.length>0&&o.default.createElement("button",{className:"pl-link",onClick:()=>D("")},"返回有命中的条目")):a.tested?M==="sig"?"当前筛选下没有显著条目。":"没有符合筛选的命中项。":"没有集合通过大小筛选。请核对背景和集合范围。")),R&&o.default.createElement("div",{className:"pl-details",ref:Zt},rt&&o.default.createElement(eo,{a:rt,b:R,clear:()=>St(null),ranked:!!u,onGene:ai}),o.default.createElement(no,{key:R.id,row:R,m:a,rows:yt,pick:It,onTrace:()=>{w("trace"),pe.current?.scrollIntoView({block:"nearest"})},onGene:ai,gene:H,onCompare:!rt&&R.hits?()=>St(R):null,notify:r}))));return o.default.createElement(o.default.Fragment,null,o.default.createElement("div",{className:"pl-row pl-wrap pl-context"},o.default.createElement("div",{className:"pl-line pl-wrap"},o.default.createElement("span",{className:"pl-kind "+(e?"pl-demo":"")},pi),o.default.createElement("b",null,vt[a.species]," · ",a.library.name),o.default.createElement("span",null,kt[a.mode],"　/　",a.minSize,"–",a.maxSize," 个基因")),o.default.createElement("button",{className:"pl-xlsx",disabled:!!n,onClick:()=>i("xlsx")},o.default.createElement(O,{name:"save"}),"导出 Excel")),o.default.createElement(Js,{m:a,go:vn}),o.default.createElement("nav",{className:"pl-nav"},Object.entries({overview:["富集图","plot"],table:["结果表","table"],audit:["输入核对","audit"],methods:["分析记录","clock"]}).map(([A,[at,st]])=>o.default.createElement("button",{"aria-pressed":A===p,key:A,onClick:()=>g(A)},o.default.createElement(O,{name:st,size:16}),at))),p==="audit"?o.default.createElement(Rs,{result:t}):p==="methods"?o.default.createElement(to,{m:a}):E?o.default.createElement(io,{close:()=>h(!1),notice:c},di):di,a.warnings.length>0&&o.default.createElement("div",{className:"pl-notes"},o.default.createElement("b",null,"解读提示"),a.warnings.map((A,at)=>o.default.createElement("p",{key:at},A))))}function hn(t,e=t.opts.mode,i=!0){let{species:n,library:s}=t.opts;return{opts:{...Kt,species:n,library:s,mode:e},input:{text:""},untouched:!0,...i&&t.gmt?{gmt:t.gmt}:{},demo:!1}}function Ne(t,e){return t.job=e,e.demo||e.untouched||(t.drafts??={},t.drafts[e.opts.mode]=e),e}function fn(t,e,i){if(i===e.opts.mode)return e;Ne(t,e);let n=t.drafts?.[i]??(e.demo?Dt(i,e.opts.species):hn(e,i));return Ne(t,n)}function un(t,e,i){if(e.opts.mode!=="ora"||!!e.background===i)return e;e.background&&(t.backgroundMemory=e.background);let n=i?t.backgroundMemory??{text:""}:void 0;return{...e,background:n,demo:!1,untouched:!1}}function mn(t,e){return delete t.completed,delete t.drafts,delete t.backgroundMemory,t.job=hn(e,e.opts.mode,!1)}var xn=`.pl-app {
  --ink: #142e54;
  --quiet: #5b7392;
  --accent: #2460d8;
  --border: #d6e5f9;
  --light: #f2f7fe;
  position: relative;
  height: 100%;
  width: 100%;
  min-width: 0;
  overflow: auto;
  background:
    radial-gradient(ellipse at 76% 0%, #daecff 0%, transparent 45%),
    linear-gradient(155deg, #e6f2ff 0%, #f4f9ff 42%, #eaf3ff 100%);
  scrollbar-color: #b2ccef transparent;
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
  outline: 2px solid #397ef4;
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
  color: var(--accent);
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
  background: #d8e4f6;
  width: 1px;
  height: 13px;
  display: block;
}
.pl-wrap,
.pl-stats {
  flex-wrap: wrap;
}
.pl-shell {
  max-width: 1580px;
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
  color: var(--accent);
}
.pl-brand b {
  font-size: 16px;
}
.pl-brand i {
  height: 22px;
  margin: 0 4px;
  background: #bdd5f0;
}
.pl-local {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #316ca7;
  font-size: 12px;
  margin-right: 8px;
}

.pl-app :is(.pl-btn, .pl-primary, .pl-xlsx, .pl-icon) {
  height: 34px;
  padding: 0 12px;
  border-radius: 9px;
  border: 1px solid #d4e3f7;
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
  color: #215fd9;
  border-color: #85b1f6;
  background: #f4f8ff;
}
.pl-main {
  display: grid;
  grid-template-columns: clamp(284px, 25cqw, 346px) minmax(0, 1fr);
  align-items: start;
  gap: clamp(14px, 1.5cqw, 25px);
}
.pl-card {
  border: 1px solid var(--border);
  border-radius: 17px;
  background: #fff;
  box-shadow:
    0 6px 26px #20488009,
    0 1px 3px #234e8506;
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
  background: #edf4ff;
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
  color: #215fd9;
  font-weight: 650;
  box-shadow: 0 1px 3px #245c9f20;
  border-color: #cfe0fb;
}
.pl-app .pl-switch button:hover {
  color: #114bc1;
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
  border: 1px solid #d3e2f5;
  background: white;
  color: var(--ink);
  padding: 7px 9px;
  font-size: 13px;
  font-weight: 400;
  border-radius: 9px;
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
  outline: 1px solid #558cea;
  border-color: #558cea;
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
  background: #f7fbff;
  overflow: auto;
}
.pl-app input::placeholder,
.pl-app textarea::placeholder {
  color: #7890ac;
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
  background: #e5f3ff;
  color: #1456a9;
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
  border-top: 1px solid #e4eef9;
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
  color: #185acb;
  background: #e0eeff;
}
.pl-kind.pl-demo {
  background: #daeaff;
  color: #2559b6;
}
.pl-no {
  background: #edf2f9;
  color: #546783;
}
/* Results overview and section navigation */
.pl-summary {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(7px, 0.85cqw, 16px);
}
.pl-app button.pl-metric {
  justify-content: flex-start;
  gap: clamp(10px, 0.9cqw, 16px);
  color: var(--ink);
  border: 1px solid #d5e6fc;
  border-radius: 15px;
  background: linear-gradient(122deg, #f8fcff, #fff 75%);
  padding: 15px clamp(10px, 1.2cqw, 22px);
  text-align: left;
  box-shadow: 0 4px 14px #25599907;
  transition:
    border 0.18s,
    box-shadow 0.18s,
    transform 0.18s;
}
.pl-metric-body {
  min-width: 0;
  flex: 1;
}
.pl-metric .pl-stat-name {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #566f92;
  font-size: 13px;
  margin-bottom: 4px;
  line-height: 18px;
  font-weight: 500;
}
.pl-metric .pl-stat-name svg {
  color: #7998c3;
  transition: transform 0.15s;
}
.pl-metric-icon {
  width: 38px;
  height: 38px;
  display: grid;
  place-content: center;
  color: #2764e6;
  border-radius: 12px;
  background: #e5efff;
}
.pl-metric:nth-child(2) .pl-metric-icon {
  background: #e1f7ff;
  color: #0586b7;
}
.pl-metric:nth-child(3) .pl-metric-icon {
  color: #655bd9;
  background: #efedff;
}
.pl-app .pl-metric:last-child {
  background: linear-gradient(125deg, #dcecff 0%, #f3f9ff 98%);
  border-color: #c3ddff;
}
.pl-metric:last-child .pl-metric-icon {
  background: linear-gradient(145deg, #469ffb, #2357dc);
  color: #fff;
  box-shadow: 0 4px 9px #2c64de25;
}
.pl-app button.pl-metric:hover {
  border-color: #8bb9ff;
  box-shadow: 0 5px 14px #2250aa16;
  transform: translateY(-1px);
}
.pl-app button.pl-metric:hover .pl-stat-name svg {
  transform: translateX(2px);
  color: var(--accent);
}
.pl-summary strong {
  font-size: clamp(23px, 2.25cqw, 31px);
  font-weight: 650;
  letter-spacing: -0.9px;
  line-height: 1.15;
}
.pl-summary .pl-metric:last-child strong {
  color: #225bd7;
}
.pl-summary small {
  display: inline-block;
  margin-left: 6px;
  font-size: 12px;
  font-weight: 400;
}
.pl-nav {
  gap: 24px;
  margin: 8px 0 12px;
  padding: 0 3px;
  border-bottom: 1px solid #d1e2f8;
}
.pl-app .pl-nav button {
  line-height: 1.5;
  gap: 7px;
  position: relative;
  padding: 11px 2px 12px;
  color: #536b8a;
  font-size: 14px;
}
.pl-app .pl-nav button[aria-pressed='true'] {
  font-weight: 650;
  color: var(--accent);
}
.pl-app .pl-nav button[aria-pressed='true']::after {
  position: absolute;
  bottom: -1px;
  height: 3px;
  left: 0;
  right: 0;
  border-radius: 3px;
  background: var(--accent);
  content: '';
}
.pl-app .pl-nav button:hover {
  color: var(--accent);
}
.pl-out {
  overflow: hidden;
}
.pl-tools,
.pl-pad {
  padding: 14px 18px;
}
.pl-tools {
  border-bottom: 1px solid #e6effc;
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
.pl-search > svg {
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
  margin: 13px 18px 7px;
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
  width: var(--pl-chart-width, 100%);
  min-width: 0;
  max-width: 990px;
  height: auto;
  margin: auto;
}
.pl-hit {
  cursor: pointer;
}
.pl-hint {
  font-size: 12px;
  color: var(--quiet);
  margin: 6px 20px 12px;
}
.pl-evidence {
  border-top: 1px solid var(--border);
  background: #f6faff;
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
  background: #eaf2ff;
  font:
    12px/1.55 Consolas,
    'Microsoft YaHei',
    monospace;
  padding: 2px 6px;
  color: #2e5692;
}
.pl-notes {
  font-size: 12.5px;
  color: var(--quiet);
  margin: 14px 3px 0;
}
.pl-notes b {
  color: #35537b;
}
.pl-notes p {
  margin: 4px 0;
}
.pl-app .pl-hint input[type='checkbox'] {
  width: 14px;
  height: 14px;
  appearance: auto;
  accent-color: var(--accent);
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
  color: var(--accent);
}
.pl-related button:hover {
  background: #eaf3ff;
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
  border-bottom: 1px solid #e3edf8;
  overflow-wrap: anywhere;
  line-height: 1.45;
}
.pl-app th {
  background: #f2f7fe;
  color: #44648b;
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
  background: #eaf3ff;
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
  color: var(--accent);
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
  color: #375477;
}
.pl-methods dl {
  display: grid;
  grid-template-columns: minmax(120px, 1fr) 3fr;
  font-size: 13px;
  align-items: stretch;
}
.pl-methods dt,
.pl-methods dd {
  border-top: 1px solid #e4eefb;
  padding: 9px 10px;
  overflow-wrap: anywhere;
}
.pl-methods dt {
  background: #f5f9ff;
  color: #4b668a;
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
  border-color: #cce1ff;
  background: #eef6ff;
  color: var(--accent);
  display: flex;
  align-items: center;
  gap: 10px;
}
.pl-progress span {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid #66a6f8;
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
  color: #4d6682;
}
.pl-empty {
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 15px;
  justify-content: center;
  min-height: 425px;
}
.pl-app dialog.pl-shade {
  color: var(--ink);
  position: fixed;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  border: none;
  margin: 0;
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
/* Branding, input and feedback */
.pl-header {
  position: relative;
  isolation: isolate;
}
.pl-decoration {
  width: 58%;
  position: absolute;
  left: 25%;
  top: 0;
  height: 100%;
  z-index: -1;
  mask-image: linear-gradient(to right, transparent 4%, black 38%, black 60%, transparent 95%);
  opacity: 0.42;
  pointer-events: none;
}
.pl-brand img {
  filter: drop-shadow(0 4px 6px #1c71ef20);
}
.pl-app .pl-header .pl-btn {
  background: #ffffffaa;
  border-color: #cbdefa;
}
.pl-app button:not(.pl-metric),
.pl-app input,
.pl-app select,
.pl-app textarea {
  transition:
    color 0.14s,
    background-color 0.14s,
    box-shadow 0.16s,
    border-color 0.16s,
    transform 0.16s;
}
.pl-app button:not(:disabled):active {
  transform: translateY(1px);
}
.pl-app button:disabled {
  cursor: default;
}
.pl-app .pl-primary,
.pl-app .pl-xlsx {
  color: white;
  background: linear-gradient(112deg, #2786fa, #295ee4 78%);
  box-shadow:
    0 4px 12px #225fe32b,
    inset 0 1px 0 #ffffff40;
  border-color: #256de3;
}
.pl-app .pl-primary:hover,
.pl-app .pl-xlsx:hover {
  background: linear-gradient(112deg, #2179ed, #214fd2);
  box-shadow: 0 6px 15px #225fe336;
}
.pl-controls h2 svg,
.pl-focusbar > div > svg {
  color: var(--accent);
}
.pl-controls .pl-switch button {
  padding-block: 7px;
}
.pl-app :is(select, input, textarea):hover {
  border-color: #9cbbed;
}
.pl-app :is(select, input, textarea):focus {
  outline: 0;
  border-color: #649bf4;
  box-shadow: 0 0 0 3px #4c8aff20;
}
.pl-app select {
  appearance: none;
  padding-right: 27px;
  background: white
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 16 16'%3E%3Cpath d='M4 6l4 4 4-4' fill='none' stroke='%2342628a' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")
    no-repeat right 8px center;
}
.pl-input {
  position: relative;
}
.pl-input .pl-drop {
  background: #f3f9ffef;
  border: 2px dashed #5b96fb;
  color: var(--accent);
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  pointer-events: none;
  border-radius: 10px;
  font-weight: 600;
  backdrop-filter: blur(3px);
}
.pl-app .pl-input .pl-link {
  gap: 4px;
}
.pl-launch {
  position: sticky;
  bottom: 0;
  z-index: 1;
  border-radius: 10px;
  background: #fff;
  box-shadow: 0 -6px 12px 2px #fff;
}
.pl-app .pl-run {
  height: 43px;
  gap: 9px;
  letter-spacing: 0.5px;
}
.pl-run svg {
  fill: currentColor;
  stroke-width: 0.6;
}
.pl-notice {
  position: fixed;
  z-index: 1000;
  left: 50%;
  transform: translateX(-50%);
  bottom: 32px;
  max-width: 90%;
  display: flex;
  gap: 8px;
  align-items: center;
  background: #142e54ed;
  font-size: 13px;
  font-weight: 500;
  color: white;
  box-shadow: 0 10px 34px #11264622;
  border: 1px solid #ffffff35;
  padding: 10px 17px;
  border-radius: 12px;
  pointer-events: none;
}
/* Active filters, chart controls and focus view */
.pl-app .pl-search input {
  padding-right: 29px;
}
.pl-search > button {
  position: absolute;
  right: 7px;
  width: 20px;
  height: 20px;
  border-radius: 6px;
  color: #617ba1;
}
.pl-search > button:hover {
  background: #deebff;
}
.pl-condition {
  padding: 9px 18px 0;
  font-size: 12px;
  color: var(--quiet);
}
.pl-condition .pl-link {
  margin-left: auto;
}
.pl-plotbar .pl-switch {
  flex-wrap: wrap;
}
.pl-app .pl-plotbar .pl-switch button {
  gap: 6px;
}
.pl-plotbar .pl-line {
  margin-left: auto;
}
.pl-app .pl-hint select {
  height: 28px;
  font-size: 12px;
  padding-block: 0;
  color: #375779;
}
.pl-app .pl-hint input[type='range'] {
  width: min(120px, 30cqw);
  height: 20px;
  border: none;
  cursor: pointer;
  accent-color: var(--accent);
  padding: 0;
  appearance: auto;
}
.pl-app .pl-hint .pl-trace-select {
  margin-top: 10px;
}
.pl-app .pl-hint .pl-trace-select select {
  flex: 1;
  width: 0;
}
.pl-canvas,
.pl-details {
  min-width: 0;
}
.pl-app .pl-focus {
  background: none;
  width: min(1640px, 96vw);
  height: min(1160px, 94dvh);
  max-width: none;
  max-height: none;
  margin: auto;
  padding: 0;
  color: var(--ink);
  border: 0;
  border-radius: 18px;
  box-shadow: 0 30px 90px #0b29504a;
  container: focus / inline-size;
  overflow: hidden;
}
.pl-focus::backdrop {
  background: rgba(19, 44, 83, 0.36);
  backdrop-filter: blur(5px);
}
.pl-app:has(.pl-focus[open]) {
  overflow: hidden;
}
.pl-focus .pl-expanded {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: auto;
}
.pl-focusbar {
  padding: 13px 18px;
  background: linear-gradient(110deg, #e5f1ff, #f6faff);
  border-bottom: 1px solid var(--border);
}
.pl-app kbd {
  font-size: 11px;
  font-family: inherit;
  color: var(--quiet);
}
.pl-focus .pl-workbench {
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) clamp(290px, 25cqw, 392px);
  flex: 1;
}
.pl-focus .pl-canvas,
.pl-focus .pl-details {
  overflow: auto;
  overscroll-behavior: contain;
}
.pl-focus .pl-details {
  background: #f6faff;
  border-left: 1px solid var(--border);
}
.pl-focus .pl-details > :first-child {
  border-top: none;
}
.pl-focus .pl-plot .pl-figure {
  max-width: 1220px;
}
.pl-app .pl-plot.pl-zoomed .pl-figure {
  max-width: none;
}
.pl-app .pl-plot.pl-slim .pl-figure {
  max-width: 500px;
}
.pl-app .pl-zoom {
  height: 30px;
  font-size: 12px;
  padding-block: 0;
  color: #365989;
}
.pl-pan-hint {
  margin: 6px 0 10px;
  text-align: center;
  font-size: 12px;
  color: #526e94;
}
.pl-app .pl-input-actions {
  gap: 7px;
}
.pl-app .pl-toggle {
  width: 25px;
  height: 25px;
  color: #5879a9;
  border-color: transparent;
}
.pl-input-actions .pl-toggle:hover {
  background: #ecf4ff;
  border-color: #e0ebfe;
}
.pl-toolbar {
  padding: 10px 14px;
  gap: 15px;
}
.pl-app .pl-toolbar > .pl-btn {
  color: var(--accent);
  font-weight: 600;
  border-color: #cbe0ff;
  background: linear-gradient(114deg, #f3f9ff, #eef5ff);
}
.pl-toolbar .pl-switch {
  flex: 1;
  max-width: 360px;
}
.pl-toolbar .pl-input-actions {
  margin-left: auto;
}
.pl-toolbar .pl-input-actions .pl-link {
  color: #235bcc;
}
.pl-main.pl-folded {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 14px;
}
.pl-app .pl-clear-all {
  border-top: 1px solid var(--border);
  margin-top: 13px;
  padding-top: 9px;
}
.pl-clear-all .pl-row {
  margin-top: 9px;
}
.pl-app .pl-clear-all .pl-confirm {
  color: #ab3932;
  border-color: #ebbfb8;
}
.pl-app .pl-clear-all .pl-confirm:hover {
  background: #fff6f6;
  color: #a9281b;
}
.pl-app .pl-toolbar .pl-switch button {
  padding-inline: 12px;
}
@container pl (max-width:1120px) {
  .pl-main.pl-folded {
    gap: 10px;
  }
  .pl-header {
    height: 66px;
  }
  .pl-folded .pl-context {
    margin-bottom: 9px;
  }
  .pl-folded .pl-nav {
    margin-block: 3px 8px;
  }
  .pl-app .pl-folded .pl-metric {
    padding-block: 11px;
  }
  .pl-app .pl-folded .pl-tools {
    padding-block: 10px;
  }
}
@container pl (max-width:665px) {
  .pl-app .pl-toolbar {
    row-gap: 8px;
    padding: 10px;
    column-gap: 8px;
  }
  .pl-toolbar .pl-switch {
    order: 3;
    flex-basis: 100%;
    max-width: none;
  }
  .pl-app .pl-toolbar .pl-switch button {
    font-size: 13px;
  }
  .pl-app .pl-toolbar .pl-btn {
    height: 30px;
    font-size: 12px;
    padding: 0 9px;
  }
  .pl-focusbar + .pl-tools {
    padding-block: 9px;
  }
  .pl-app .pl-input-actions {
    gap: 6px;
  }
}
@container pl (max-width:520px) {
  .pl-app .pl-context .pl-xlsx {
    height: 31px;
    font-size: 12px;
    padding: 0 8px;
  }
  .pl-context .pl-line > span:last-child {
    display: none;
  }
  .pl-app .pl-context .pl-line > b {
    font-size: 13px;
  }
  .pl-app .pl-input-actions button {
    font-size: 12px;
  }
  .pl-hint .pl-row {
    row-gap: 8px;
  }
  .pl-app .pl-input-actions .pl-toggle {
    width: 23px;
  }
}
@container pl (max-width:360px) {
  .pl-app .pl-controls > div > h2 > svg {
    display: none;
  }
  .pl-app .pl-context .pl-xlsx svg {
    display: none;
  }
  .pl-app .pl-header .pl-btn {
    padding: 0 6px;
  }
}

.pl-focus .pl-plotbar {
  position: sticky;
  z-index: 1;
  top: 0;
  background: #fff;
  padding: 14px 0 9px;
  margin-top: 0;
}
.pl-focus .pl-name h3 {
  display: block;
  margin-bottom: 7px;
  font-size: 17px;
}
.pl-focus .pl-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 11px;
  margin-block: 17px;
}
.pl-focus .pl-stats b {
  display: block;
  margin-left: 0;
  font-size: 15px;
}
.pl-focus .pl-stats .pl-link {
  justify-self: start;
}
.pl-focus .pl-genes {
  max-height: 240px;
}
.pl-focus .pl-genes strong {
  display: block;
  margin-bottom: 6px;
}
.pl-app .pl-details .pl-chip,
.pl-app .pl-condition .pl-chip {
  margin: 2px 4px 2px 0;
  overflow-wrap: anywhere;
  white-space: normal;
  font:
    500 12px/1.58 Consolas,
    'Microsoft YaHei',
    monospace;
  color: #214e92;
  background: #e4efff;
  border: 1px solid #dceafe;
  border-radius: 6px;
  padding: 2px 7px;
}
.pl-app .pl-details .pl-chip:is(:hover, [aria-pressed='true']),
.pl-app .pl-condition .pl-chip:hover {
  background: #2464e6;
  color: white;
  border-color: #2464e6;
}
.pl-gene-tools {
  margin-top: 9px;
}
.pl-figure [data-index]:focus:not(:focus-visible),
.pl-figure [data-node]:focus:not(:focus-visible) {
  outline: none;
}
.pl-figure [data-index]:focus-visible,
.pl-figure [data-node]:focus-visible {
  outline: 2px solid #669ef2;
  outline-offset: 0;
}
.pl-app .pl-nothing .pl-link {
  margin-top: 12px;
}
.pl-compare {
  background: #eff6ff;
  border-top: 1px solid var(--border);
  padding: 14px 18px;
  font-size: 13px;
}
.pl-compare-title {
  overflow-wrap: anywhere;
  margin-block: 9px;
}
.pl-compare-title b {
  display: inline-block;
  background: #d4e7ff;
  color: #215cd6;
  padding: 1px 6px;
  margin-right: 7px;
  border-radius: 5px;
}
.pl-compare-title + .pl-compare-title b {
  background: #cff3fc;
  color: #007f9a;
}
.pl-overlap {
  display: flex;
  width: 100%;
  border-radius: 7px;
  overflow: hidden;
  height: 9px;
}
.pl-key {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin: 8px 0;
  color: var(--quiet);
  font-size: 12px;
}
.pl-key span::before {
  display: inline-block;
  content: '';
  width: 8px;
  height: 8px;
  margin-right: 4px;
  border-radius: 50%;
}
.pl-overlap span:nth-child(1),
.pl-key span:nth-child(1)::before {
  background: #3479ed;
}
.pl-overlap span:nth-child(2),
.pl-key span:nth-child(2)::before {
  background: #775fe0;
}
.pl-overlap span:nth-child(3),
.pl-key span:nth-child(3)::before {
  background: #14b9d1;
}
.pl-compare .pl-shared {
  margin-top: 7px;
  max-height: 140px;
}
@container focus (max-width:1020px) {
  .pl-focus .pl-workbench {
    display: block;
    min-height: auto;
  }
  .pl-focus .pl-details {
    border-left: none;
    border-top: 1px solid var(--border);
  }
  .pl-focus .pl-canvas,
  .pl-focus .pl-details {
    overflow: visible;
  }
  .pl-focus .pl-stats {
    display: flex;
  }
}
@container focus (max-width:510px) {
  .pl-app .pl-focusbar small,
  .pl-focusbar kbd,
  .pl-app .pl-focusbar > div > svg {
    display: none;
  }
  .pl-focusbar h2 {
    font-size: 14px;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .pl-plot,
  .pl-evidence,
  .pl-compare,
  .pl-pad,
  .pl-focus[open] {
    animation: pl-appear 0.2s ease-out;
  }
}
@keyframes pl-appear {
  from {
    opacity: 0.3;
    transform: translateY(3px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pl-app *,
  .pl-app *::after {
    transition: none !important;
    animation: none !important;
  }
}
@container pl (max-width:1080px) {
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
    grid-column: 1 / -1;
  }
  .pl-controls textarea {
    height: 110px;
  }
  .pl-controls > div:has(.pl-input) {
    grid-column: 1 / -1;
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
    row-gap: 9px;
    padding: 0;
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
@container pl (max-width:1220px) {
  .pl-app button.pl-metric {
    padding: 12px;
    gap: 9px;
  }
  .pl-metric .pl-metric-icon {
    width: 32px;
    height: 32px;
    border-radius: 10px;
  }
  .pl-metric .pl-metric-icon svg {
    width: 18px;
  }
  .pl-summary .pl-metric small {
    font-size: 11px;
    margin-left: 4px;
  }
  .pl-app .pl-plotbar .pl-switch button {
    padding-inline: 8px;
  }
}
@container pl (min-width:741px) and (max-width:1090px) {
  .pl-main.pl-folded .pl-summary .pl-metric-icon {
    display: grid;
  }
  .pl-main.pl-folded .pl-summary .pl-metric small {
    display: inline-block;
    margin-left: 5px;
  }
  .pl-main.pl-folded .pl-metric-body {
    align-self: center;
  }
}
@container pl (max-width:1090px) {
  .pl-main .pl-metric .pl-metric-icon {
    display: none;
  }
  .pl-summary .pl-metric small {
    display: block;
    margin-left: 0;
  }
  .pl-metric-body {
    align-self: flex-start;
  }
  .pl-app .pl-plotbar .pl-switch svg {
    display: none;
  }
  .pl-app .pl-plotbar .pl-switch button {
    padding-inline: 7px;
  }
  .pl-tools .pl-line,
  .pl-plotbar > .pl-line {
    gap: 7px;
  }
}
@container pl (min-width:601px) and (max-width:830px) {
  .pl-summary .pl-metric small {
    display: inline-block;
    margin-left: 5px;
  }
  .pl-controls > :is(.pl-launch, .pl-input) {
    grid-column: 1/-1;
  }
}
@container pl (max-width:600px) {
  .pl-main .pl-metric .pl-metric-icon {
    display: grid;
  }
  .pl-summary .pl-metric small {
    display: block;
    margin: 1px 0 0;
  }
  .pl-main .pl-metric-body {
    align-self: center;
  }
  .pl-main .pl-metric {
    padding: 11px;
    gap: 9px;
  }
  .pl-header .pl-decoration {
    display: none;
  }
  .pl-app .pl-nav button svg {
    display: none;
  }
  .pl-app .pl-plotbar .pl-switch button {
    font-size: 12px;
    padding-inline: 6px;
  }
  .pl-app .pl-plotbar .pl-switch {
    width: 100%;
  }
  .pl-plotbar .pl-line {
    gap: 13px;
  }
  .pl-main .pl-tools select {
    padding-left: 7px;
    padding-right: 21px;
    background-position: right 4px center;
  }
}
@container pl (max-width:380px) {
  .pl-main .pl-metric .pl-metric-icon {
    display: none;
  }
  .pl-controls .pl-line {
    gap: 5px;
  }
  .pl-app .pl-controls h2 {
    font-size: 15px;
  }
  .pl-app .pl-switch {
    flex-wrap: wrap;
  }
  .pl-main .pl-tools .pl-line {
    gap: 4px;
  }
  .pl-app .pl-tools select {
    font-size: 12px;
  }
}
`;var gn='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" fill="none">%0A  <defs>%0A    <linearGradient id="o" x1="16" y1="1" x2="81" y2="91" gradientUnits="userSpaceOnUse">%0A      <stop stop-color="%2339BDFA"/><stop offset=".52" stop-color="%23337AF5"/><stop offset="1" stop-color="%232350CD"/>%0A    </linearGradient>%0A    <linearGradient id="l" x1="43" y1="12" x2="43" y2="77" gradientUnits="userSpaceOnUse">%0A      <stop stop-color="white" stop-opacity=".27"/><stop offset="1" stop-color="%231150D6" stop-opacity=".18"/>%0A    </linearGradient>%0A  </defs>%0A  <rect x="1" y="1" width="94" height="94" rx="25" fill="url(%23o)"/>%0A  <path d="M3 60Q28 24 60 22T94 15V26Q48 27 3 75Z" fill="white" opacity=".08"/>%0A  <path d="m62 63 16 16" stroke="%23E8FAFF" stroke-width="10" stroke-linecap="round"/>%0A  <circle cx="43" cy="43" r="28" stroke="white" stroke-width="6" fill="url(%23l)"/>%0A  <path d="M16 48 35 36 52 48 73 23M52 48 40 70" stroke="%23ACF5FF" stroke-width="4" stroke-linejoin="round"/>%0A  <circle cx="35" cy="36" r="6.5" fill="white"/><circle cx="52" cy="48" r="6" fill="%2390FCFB"/>%0A  <circle cx="73" cy="23" r="5.5" fill="%2390FCFB"/>%0A</svg>%0A';function lo({close:t}){let e=(0,k.useRef)(null);return(0,k.useEffect)(()=>{let i=e.current;return i.showModal(),()=>i.close()},[]),k.default.createElement("dialog",{className:"pl-shade",ref:e,"aria-label":"操作与方法",onClick:t,onCancel:t},k.default.createElement("section",{className:"pl-help",onClick:i=>i.stopPropagation()},k.default.createElement("div",{className:"pl-line pl-row"},k.default.createElement("h2",null,"PathwayLens · 0.1.2"),k.default.createElement("button",{className:"pl-icon","aria-label":"关闭",autoFocus:!0,onClick:t},k.default.createElement(O,{name:"cross"}))),k.default.createElement("p",null,"示例是人为构造的基因列表和分数，仅用于演示。点「清空」后粘贴自己的基因，或导入本机表格。多列表格请保留表头。输入和计算结果在当前面板的内存中，关闭 DSH 前请导出。"),k.default.createElement("p",null,"三种方法各自保留本次输入和参数。切换方法时不会把基因列表的背景带入其他分析。首次切换到没有草稿的方法，请载入适用的表格。「清空」仅重置当前输入，「参数与列名」中的「清除会话数据」可一并清除三份草稿和上次结果。"),k.default.createElement("h3",null,"如何选方法"),k.default.createElement("p",null,k.default.createElement("b",null,"基因列表"),"　单侧超几何 ORA。已筛选的候选基因放在输入框，全部可测基因另放在背景中。默认使用该库所有成员的并集。列表重复项按标准符号去重。"),k.default.createElement("p",null,k.default.createElement("b",null,"差异表"),"　导入含 gene、log2FoldChange、padj 的完整差异表。缺失 padj 的行排除。上调和下调可分别分析，每次独立校正。若表格经过显著性筛选，请改用基因列表并另附背景。"),k.default.createElement("p",null,k.default.createElement("b",null,"预排序"),"　输入 gene 和 score 两列。使用全部通过质控的基因，按分数降序。NES 的符号表示靠近排名的哪一端。置换同大小基因集，同号经验 P 值经加一修正后进行 BH 校正。权重 0 为等权，1 为按绝对分数加权。与经典 GSEA 汇总 FDR 定义不同。"),k.default.createElement("p",null,k.default.createElement("b",null,"结果"),"　BH 校正包含全部达到大小条件的集合。Top、搜索和图形切换只影响展示。点击条目查看成员。气泡大小代表命中或核心基因数，颜色代表校正后显著性。矩阵是成员关系，不表示表达水平。"),k.default.createElement("h3",null,"探索图表"),k.default.createElement("p",null,"悬停查看数值，点击图中条目查看基因。点击「放大图表」并排查看图和详情，按 Esc 退出。选中一个条目并点「加入对比」，再点另一条目即可比较共同基因。点基因标签可精确筛选包含它的条目。"),k.default.createElement("p",null,"网络只连接达到阈值的条目。相似度是命中基因交集数除以并集数，预排序只在同方向比较核心基因。连线不代表调控或因果。可在输入框拖放表格，用 Ctrl + Enter 或 ⌘ + Enter 运行。"),k.default.createElement("h3",null,"10 个离线库 · 2 个物种"),k.default.createElement("table",null,k.default.createElement("thead",null,k.default.createElement("tr",null,k.default.createElement("th",null,"来源"),k.default.createElement("th",null,"版本"),k.default.createElement("th",null,"人"),k.default.createElement("th",null,"小鼠"))),k.default.createElement("tbody",null,Et.filter(i=>i.species==="human").map(i=>k.default.createElement("tr",{key:i.id},k.default.createElement("td",null,i.name),k.default.createElement("td",null,i.version),k.default.createElement("td",null,i.terms),k.default.createElement("td",null,Et.find(n=>n.species==="mouse"&&i.name===n.name).terms))))),k.default.createElement("p",null,"单次选择一个库。自定义物种需导入 GMT，每行依次是集合 ID、说明和基因标识符，使用制表符分隔。编号精确匹配，区分大小写。内置库使用 HGNC / MGI，优先现行符号，再匹配稳定编号与唯一别名。歧义项排除，不跨物种推断。"),k.default.createElement("p",null,"基因表 ≤12 MiB，GMT ≤24 MiB。输入上限 10 万行。CSV、TSV 和文本请用 UTF-8。XLSX 默认首表，公式和日期单元格需先核对。表格导出包含完整记录，PNG 和 SVG 保存当前视图。"),k.default.createElement("small",null,"GO © Gene Ontology Consortium 2026-08-05 · DOI 10.5281/zenodo.21844811。小鼠标识来自 Mouse Genome Informatics, The Jackson Laboratory。GO、MGI 数据按 CC BY 4.0 使用，经筛选和合并。Reactome、WikiPathways 与 HGNC 按 CC0 使用。详见 DATA.md。仅用于科研。")))}function bn({store:t,load:e}){let[i,n]=(0,k.useState)(()=>t.job||Dt()),[s,r]=(0,k.useState)(t.completed),[c,a]=(0,k.useState)(""),[d,u]=(0,k.useState)(!1),[p,g]=(0,k.useState)(null),m=(0,k.useRef)(null);function w(f){a(f),clearTimeout(m.current),m.current=setTimeout(()=>a(""),2400)}let[S,b]=(0,k.useState)(""),[y,x]=(0,k.useState)(""),[M,C]=(0,k.useState)(!1),N=(0,k.useRef)(null),z=(0,k.useRef)(null),B=i===s?.job?s.result:null,D=!!(B&&!(p??!d));function P(){let f=N.current;N.current=null,f?.worker?.terminate(),b("")}function L(f,_){a(""),P(),x(""),n(Ne(t,f)),_&&q(f)}function F(f,_=!1){L({...f,demo:_,untouched:!1},_)}function E(f){if(f===i.opts.mode)return;let _=fn(t,i,f);L(_,_.demo),!_.demo&&_.input&&(_.input.text||_.input.name)&&w("已恢复该方法的输入与参数"),z.current?.scrollTo({top:0})}function h(){r(void 0),L(mn(t,i),!1),w("已清除三种方法的会话输入和结果")}async function I(f,_,X){P();let G={};N.current=G,b(f),x("");try{let W=function(H){if(N.current===G){if(P(),H.error)return x(H.error);try{X(H)}catch(U){x(U.message)}}};if(f==="run"){let H=_.job.opts.library,U={};H!=="custom"&&await Promise.all(["identities",H].map(async rt=>{U[rt]=await e(rt)})),_.packed=U}if(N.current!==G)return;let Z=URL.createObjectURL(new Blob([`(()=>{var xi=Object.create;var ts=Object.defineProperty;var wi=Object.getOwnPropertyDescriptor;var bi=Object.getOwnPropertyNames;var yi=Object.getPrototypeOf,Ci=Object.prototype.hasOwnProperty;var Vt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(s){throw t=0,s}};var Fi=(e,t,s,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of bi(t))!Ci.call(e,n)&&n!==s&&ts(e,n,{get:()=>t[n],enumerable:!(i=wi(t,n))||i.enumerable});return e};var Ai=(e,t,s)=>(s=e!=null?xi(yi(e)):{},Fi(t||!e||!e.__esModule?ts(s,"default",{value:e,enumerable:!0}):s,e));var bs=Vt(L=>{"use strict";/**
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
\`)){if(!o.startsWith(t==="human"?"HGNC:":"MGI:"))continue;let[h,l,,,f,c,d,u,g]=o.split("	");a(i,l,l);for(let p of[h,d,u,g])for(let m of p.split("|"))a(n,m,l);for(let p of[f,c])for(let m of p.split("|"))a(r,m,l)}for(let o of s)a(i,o,o);return o=>{let h=o.toUpperCase().replace(/^(?:ENTREZ|GENEID|NCBI GENE|ENSEMBL|UNIPROT):\\s*/,"").replace(/^(ENS(?:MUS)?G[0-9]+)\\.\\d+$/,"$1"),l=i.get(h),f=n.get(h),c=r.get(h),d=Array.isArray(l)&&l.includes(o)?o:l??f??c;return d?Array.isArray(d)?{status:"多个候选",note:d.join(" / ").slice(0,1e3)}:{symbol:d,status:"已映射",note:l?o===d?"现行符号":"按符号忽略大小写":f?"数据库编号":"别名或曾用名，请复核"}:{status:"未匹配",note:"请检查物种、拼写和编号版本"}}}function rr(e){D(e?.length&&e.length<=24*Dt,"请选择 24 MiB 以内的 GMT 文件。");let t=[],s=0;for(let i of Nt(e).split(/\\r?\\n/)){if(!i.trim()||i.startsWith("#"))continue;let[n,r,...a]=i.split("	").map(h=>h.trim());D(n&&n.length<=240&&r?.length<=1e3&&a.length&&a.every(h=>h.length<=160),"GMT 每行需用制表符分隔集合名、说明和基因编号。");let o=[...new Set(a.filter(Boolean))];s+=o.length,D(o.length&&s<=25e5&&t.length<25e3,"GMT 需含非空集合，最多 25000 项、250 万条成员关系。"),t.push({id:n,name:!r||/^(?:na$|https?:\\/\\/)/i.test(r)?n:r,genes:o})}return D(t.length,"GMT 为空。"),t}var We=e=>e.bytes||new TextEncoder().encode(e.text);function ni(e,t,s,i,n){let r=new Map,a=[];for(let o of e){let l=!o.id||/^[=#]|^\\d{1,4}[-/]\\d{1,2}[-/]\\d{1,4}$|^\\d{1,2}[-/](jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)$/i.test(o.id)?{status:"空值或格式异常",note:"请核对原始单元格"}:t(o.id),f={...o,symbol:"",included:!1,...l};if(a.push(f),!!f.symbol){if(r.has(f.symbol)){D(s==="ora",n+"的第 "+o.row+" 行与第 "+r.get(f.symbol)+" 行映射到同一基因 "+f.symbol+"，请合并后再计算。"),f.status="重复",f.note="与第 "+r.get(f.symbol)+" 行相同";continue}if(r.set(f.symbol,o.row),s==="de"){if(o.missing){f.status="缺校正 P 值",f.note="未计入已检验背景";continue}if(o.adj>i.adjP||o.score===0||Math.abs(o.score)<i.absFC||i.direction==="up"&&o.score<=0||i.direction==="down"&&o.score>=0){f.status="仅背景";continue}}f.included=!0,f.status="纳入"}}return a}var ri=e=>e.filter(t=>t.included).map(t=>t.symbol),oi=e=>{let t={};for(let s of e)t[s.status]=(t[s.status]||0)+1;return t};async function ai(e,t){let{input:s,background:i,gmt:n}=e,r={...ir,...e.opts},{mode:a,species:o,library:h,alpha:l,minSize:f,maxSize:c,direction:d,adjP:u,absFC:g,permutations:p,weight:m,seed:x}=r;D(["ora","gsea","de"].includes(a)&&["human","mouse","custom"].includes(o),"不支持的方法或物种。"),D(Number.isFinite(l)&&l>0&&l<=1,"BH 阈值需大于 0 且不超过 1。"),D(!i||a==="ora","排名或差异表模式已定义自己的背景。"),a==="de"&&D(Number.isFinite(u)&&u>=0&&u<=1&&Number.isFinite(g)&&g>=0&&["up","down","both"].includes(d),"请核对差异筛选方向、效应阈值和校正 P 阈值。");let b=Ue(s,a,r),y=o==="custom";D(y===(h==="custom"),"自定义 GMT 请使用自定义物种。");let w=[],v,A,S;if(y){D(n,"自定义分析需要 GMT。");let C=We(n);v=rr(C),A={name:"自定义 GMT",species:o,id:"custom",version:"用户提供",source:n.name||"GMT",sha256:await Gt(C),terms:v.length},w.push("自定义 GMT 按原始编号精确匹配，区分大小写，未转换物种或别名。")}else{A=es.find(T=>T.id===h&&T.species===o),D(A,"请为所选物种指定匹配的数据库，可先查询 pathwaylens_catalog。");let[C,z]=await Promise.all([t(h),t("identities")]);D(await Gt(C)===A.sha256&&await Gt(z)===le.sha256,"数据库校验失败，请重新安装完整插件。"),v=JSON.parse(Nt(Ce(C))).map(([T,W,dt])=>({id:T,name:W,genes:dt})),S=Nt(Ce(z)),h==="reactome-mouse"&&w.push("小鼠 Reactome 本版为 IEA 计算推断注释。")}let E=new Set;for(let C of v)for(let z of C.genes)E.add(z);y&&(A.genes=E.size);let P=y?C=>({symbol:C,note:"原始编号"}):nr(S,o,E),F=ni(b.data,P,a,r,"输入表"),k=i?Ue(i,"ora",{geneColumn:r.backgroundColumn,sheet:r.backgroundSheet}):null,O=k?ni(k.data,P,"ora",r,"背景"):[],tt=a==="de"?F.filter(C=>C.included||C.status==="仅背景").map(C=>C.symbol):i?ri(O):void 0,X=ri(F);D(X.length,a==="de"?"筛选后没有可用基因，请核对物种、列名和阈值。":"没有可用基因，请核对物种及编号。");let H=a==="gsea"?F.filter(C=>C.included).map(C=>[C.symbol,C.score]):void 0,G=H?ii({terms:v,ranked:H,minSize:f,maxSize:c,permutations:p,seed:x,weight:m}):ei({terms:v,genes:X,background:tt,minSize:f,maxSize:c}),{rows:I,meta:j}=G;if(H){j.byDirection={};for(let C of["positive","negative"]){let z=I.filter(W=>W.direction===C),T=z[0];j.byDirection[C]={tested:z.length,significant:z.filter(W=>W.q<=l).length,first:T?{id:T.id,name:T.name,es:T.es,nes:T.nes,p:T.p,q:T.q,genes:T.genes.slice(0,40),hits:T.hits}:null}}}let U=new Set(j.excluded||[]);for(let C of F)C.included&&U.has(C.symbol)&&(C.included=!1,C.status="背景外");for(let C of[...F,...O])C.symbol&&!E.has(C.symbol)&&(C.note+=" · 库中无注释");if(H){let C=new Set(X),z=new Map(v.map(T=>[T.id,T.genes]));for(let T of I)T.members=z.get(T.id).filter(W=>C.has(W));X.length<100&&w.push("排序表少于 100 个基因。正式分析请使用全部通过质控的可排序基因。")}else tt||w.push("背景为所选库的全部已注释基因。正式分析优先使用本实验全部可测基因。");let ut=F.filter(C=>!C.symbol).length,Z=F.filter(C=>C.note.startsWith("别名")).length;Z&&w.push(Z+" 行按唯一别名或曾用名转换，请在输入核对中复核。"),ut&&w.push(ut+" 行因未匹配、歧义或格式异常而排除。"),O.some(C=>!C.symbol)&&w.push("自定义背景存在未能映射的编号，请检查背景核对表。");let st={minSize:f,maxSize:c,alpha:l,columns:b.columns.join(" / "),sheet:b.sheetName,...a==="de"?{direction:d,absFC:g,adjP:u}:a==="gsea"?{permutations:p,weight:m,seed:x}:{},inputSha256:await Gt(We(s)),...i?{backgroundSha256:await Gt(We(i)),backgroundName:i.name||"粘贴输入",backgroundColumn:k.columns[0],backgroundSheet:k.sheetName}:{}};return Object.assign(j,{mode:a,species:o,library:A,alpha:l,significant:I.filter(C=>C.q<=l).length,inputCount:F.length,backgroundType:H?"完整排名":a==="de"?"差异表中有校正 P 值且映射成功的基因":i?"自定义背景":"库内并集",idSnapshot:y?"原始编号":le.snapshot,parameters:st,inputName:s.example?"合成示例数据":s.name||"粘贴输入",example:!!s.example,warnings:[...w,...j.warnings],counts:oi(F),backgroundCounts:oi(O),annotated:F.filter(C=>C.included&&E.has(C.symbol)).length,version:"0.1.2"}),{rows:I,meta:j,audit:F,backgroundAudit:O,ranked:H,background:H?void 0:tt??[...E].sort()}}var ne=1048576,or='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',Ze="http://schemas.openxmlformats.org/spreadsheetml/2006/main",li="http://schemas.openxmlformats.org/officeDocument/2006/relationships",hi="http://schemas.openxmlformats.org/package/2006",ar="application/vnd.openxmlformats-officedocument.spreadsheetml.",Ut="14344E",bt="097968",Ye={ora:"ORA",de:"差异表 ORA",gsea:"预排序 GSEA"},Ke={human:"人",mouse:"小鼠",custom:"自定义"},ct=()=>{throw new RangeError("报告过大，请缩小集合范围或按库分别导出。")},Mt=e=>e?"是":"否",Qe=e=>e>45e4,wt="ABCDEFGHIJKLMNOPQRSTUVWXYZ",ci=e=>String(e??"").replace(/[\\u0000-\\u001f\\ufffe\\uffff\\ud800-\\udfff]/gu," "),Je=(e,t)=>e.length<=t?e:e.slice(0,t-10).replace(/[\\ud800-\\udbff]$/,"")+"…（已截短）",ui=e=>ci(Je(String(e??""),32767)),lr=e=>ui(e).replace(/_(?=x[0-9a-f]{4}_)/gi,"_x005F_").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function Ve(e){if(typeof e=="number")return Number.isFinite(e)?String(e):"";let t=ui(e);return/^[\\s\\p{Cf}]*[=+\\-@＝＋－＠]/u.test(t)&&(t="'"+Je(t,32766)),'"'+t.replaceAll('"','""')+'"'}function di(e,t){(!Array.isArray(e)||e.length>1e5)&&ct();let s=0,i=0;for(let n of e){let r=t&&n.members?n.members:n.genes;(!Array.isArray(r)||(s+=r.length)>12e6)&&ct();for(let a of r)(typeof a!="string"||a.length>4096||(i+=a.length+2)>96*ne)&&ct()}return s}function*re(e,t=!1){let s=[],i=2;for(let n of e){let r=t?JSON.stringify(n):n;s.length&&i+r.length+2>24e3&&(yield t?"["+s.join(",")+"]":s.join("; "),s=[],i=2),s.push(r),i+=r.length+2}s.length&&(yield t?"["+s.join(",")+"]":s.join("; "))}function pi(e){let t=e.mode==="gsea";return[["条目 ID",24,"id",s=>s.id],["条目名称",58,"text",s=>s.name],["显著",11,"badge",s=>Mt(s.q<=e.alpha)],["P 值",17,"sci",s=>s.p],["BH q 值",17,"sci",s=>s.q],["集合大小 K",16,"int",s=>s.size],[t?"核心成员数":"命中数 k",16,"int",s=>s.hits],...t?[["方向",13,"text",s=>s.es>0?"高分端":"低分端"],["ES",14,"dec",s=>s.es],["NES",14,"dec",s=>s.nes],["峰位",12,"int",s=>s.peak],["同号次数",15,"int",s=>s.sameSign],["极端次数",15,"int",s=>s.extreme],["等权回退",14,"text",s=>Mt(s.uniformFallback)]]:[["富集倍数 Fold",19,"dec",s=>s.fold],["期望命中数",17,"dec",s=>s.expected],["命中比例 k/n",18,"pct",s=>s.geneRatio],["背景比例 K/N",18,"pct",s=>s.bgRatio]],["−log10 P",16,"dec",s=>s.negLog10P],["−log10 BH q",18,"dec",s=>s.negLog10Q]]}function gi(e){let t=e.library.id??"";if(t==="custom")return"用户提供的基因集";let s=t.startsWith("go-"),i=[s?"© Gene Ontology Consortium，已筛选并合并祖先注释":e.library.name+" · CC0 1.0，已筛选并映射"];return e.species==="mouse"&&i.push("Mouse Genome Informatics, The Jackson Laboratory, Bar Harbor, Maine, USA"),e.species==="human"&&i.push("HGNC · CC0"),(s||e.species==="mouse")&&i.push("GO / MGI 数据适用 CC BY 4.0 https://creativecommons.org/licenses/by/4.0/"),i.join(" | ")}function mi(e,t=e.rows){di(t,!1);let s=e.meta,i=pi(s),n=i.map(u=>u[0]),r=s.library,a=[(s.example?"合成示例 · ":"")+Ye[s.mode],Ke[s.species],r.name,r.version,r.id==="custom"?r.sha256:r.source,gi(s),s.N,s.n,s.alpha],o=1;for(let u of t){let g=0;for(let p of re(u.genes))g++;o=Math.max(o,g)}((o+i.length+a.length)*t.length>5e6||o>16e3)&&ct();let h=s.mode==="gsea"?"核心成员":"命中基因";for(let u=1;u<=o;u++)n.push(h+(o===1?"":" "+u));let l=[...n,"分析模式","物种","基因库","版本","来源或 GMT SHA-256","署名与许可","背景 N","有效查询或排名 n","BH 阈值"],f=","+a.map(Ve).join(",")+\`\\r
\`,c=["\\uFEFF"+l.map(Ve).join(",")+\`\\r
\`],d=c[0].length;for(let u of t){let g=i.map(m=>m[3](u));for(let m of re(u.genes))g.push(m);for(;g.length<n.length;)g.push("");let p=g.map(Ve).join(",")+f;(d+=p.length)>48*ne&&ct(),c.push(p)}return c.join("")}function hr(){let e=[],t=0,s=0,i,n="",r=new vs((o,h)=>{if(o)throw o;(t+=h.length)>64*ne&&ct(),e.push(h)});function a(o,h=!1){if(n+=o,!h&&n.length<65536)return;let l=Zt(n);(s+=l.length)>384*ne&&ct(),i.push(l,h),n=""}return{open(o,h){i=new ms(o,{level:3}),i.mtime=new Date(2020,0,1),r.add(i),a(or+(h??""),h!==void 0)},write:a,finish(){r.end();let o=new Uint8Array(t),h=0;for(let l of e)o.set(l,h),h+=l.length;return o}}}function fr(){let e=[[10,"213D50"],[10,"FFFFFF",!0],[17,"FFFFFF",!0],[11,"FFFFFF"],[10,bt,!0],[18,Ut,!0],[10,Ut,!0]].map(([o,h,l])=>"<font>"+(l?"<b/>":"")+'<sz val="'+o+'"/><color rgb="FF'+h+'"/><name val="Microsoft YaHei"/></font>').join(""),t=["none","gray125",Ut,bt,"F0F6FA","DFF3EE","F5F8FC"].map((o,h)=>h<2?'<fill><patternFill patternType="'+o+'"/></fill>':'<fill><patternFill patternType="solid"><fgColor rgb="FF'+o+'"/><bgColor indexed="64"/></patternFill></fill>').join(""),s=[];function i(o,h,l,f=0,c=!1){s.push('<xf numFmtId="'+f+'" fontId="'+o+'" fillId="'+h+'" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1" applyNumberFormat="1"><alignment horizontal="'+l+'" vertical="center" '+(l==="center"?"":'indent="1" ')+(c?'wrapText="1" ':"")+"/></xf>")}i(0,0,"left"),i(1,2,"left"),i(2,2,"left"),i(3,3,"left"),i(4,5,"center"),i(5,4,"center",3),i(1,3,"left"),i(0,4,"left",0,!0),i(4,5,"center");let n=[["text",0,"left"],["id",49,"left",6],["int",3,"right"],["dec",164,"right"],["sci",165,"right"],["pct",166,"right"],["wrap",0,"left"],["badge",0,"center"]],r={};for(let[o,h,l,f=0]of n){r[o]=s.length;for(let c of[0,6])i(f,c,l,h,o==="wrap")}return{xml:'<styleSheet xmlns="'+Ze+'"><numFmts count="3"><numFmt numFmtId="164" formatCode="0.0000"/><numFmt numFmtId="165" formatCode="0.0000E+00"/><numFmt numFmtId="166" formatCode="0.0000%"/></numFmts><fonts count="7">'+e+'</fonts><fills count="7">'+t+'</fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="'+s.length+'">'+s.join("")+'</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>',indices:r}}var fi=fr();function cr(e,t,s){let i='<c r="'+e+'" s="'+s+'"';if(t==null||t==="")return i+"/>";if(typeof t=="number"){if(!Number.isFinite(t))return i+"/>";if(t===0||Math.abs(t)>=22250738585072014e-324&&Math.abs(t)<=999999999999999e293)return i+"><v>"+t+"</v></c>";t=t===Number.MIN_VALUE?"<1E-323":String(t)}return i+' t="inlineStr"><is><t xml:space="preserve">'+lr(t)+"</t></is></c>"}function ur(){let e=hr(),t=[];function s(r,a,o,h,l){(!Number.isSafeInteger(a)||a>1048576||a<1||o.length>26)&&ct(),t.push(r),e.open("xl/worksheets/sheet"+t.length+".xml");let f="A1:"+wt[o.length-1]+a,c=h==null?"":"<pane "+(h?'xSplit="'+h+'" ':"")+'ySplit="1" topLeftCell="'+wt[h]+'2" activePane="bottom'+(h?"Right":"Left")+'" state="frozen"/>',d=o.map(([,g],p)=>'<col min="'+(p+1)+'" max="'+(p+1)+'" width="'+g+'" customWidth="1"/>').join("");e.write('<worksheet xmlns="'+Ze+'"><sheetPr><tabColor rgb="FF'+l+'"/><pageSetUpPr fitToPage="1"/></sheetPr><dimension ref="'+f+'"/><sheetViews><sheetView workbookViewId="0" showGridLines="0" zoomScale="90">'+c+'</sheetView></sheetViews><sheetFormatPr defaultRowHeight="20"/><cols>'+d+"</cols><sheetData>");let u=0;return{row(g,p,m){let x=++u,b='<row r="'+x+'"'+(p?' ht="'+p+'" customHeight="1"':"")+">";for(let y=0;y<g.length;y++){if(m&&!(y in g))continue;let w=o[y][2]??"text";w==="dec"&&g[y]&&Math.abs(g[y])<1e-4&&(w="sci");let v=m??(w==="badge"&&g[y]==="是"?8:fi.indices[w]+x%2);b+=cr(wt[y]+x,g[y],v)}e.write(b+"</row>")},close(g=""){if(u!==a)throw new Error("工作表行数校验失败。");e.write("</sheetData>"+(h==null?"":'<autoFilter ref="'+f+'"/>')+g+'<pageMargins left="0.3" right="0.3" top="0.5" bottom="0.5" header="0.2" footer="0.2"/><pageSetup orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>',!0)}}}function i(r,a,o,h,l=1,f=Ut,c=-1){let d=s(r,o+1,a,l,f);d.row(a.map(g=>g[0]),30,1);for(let g of h){let p=a[0][3]?a.map(m=>m[3](g)):g;d.row(p,r==="参数与来源"?38:0)}let u=wt[c]+"2:"+wt[c]+(o+1);d.close(c<0||!o?"":'<conditionalFormatting sqref="'+u+'"><cfRule type="dataBar" priority="1"><dataBar><cfvo type="num" val="0"/><cfvo type="max"/><color rgb="FF70C9B2"/></dataBar></cfRule></conditionalFormatting>')}function n(){let r=h=>'<Relationships xmlns="'+hi+'/relationships">'+h.map(([l,f],c)=>'<Relationship Id="rId'+(c+1)+'" Type="'+li+"/"+l+'" Target="'+f+'"/>').join("")+"</Relationships>";e.open("_rels/.rels",r([["officeDocument","xl/workbook.xml"]]));let a=t.map((h,l)=>"worksheets/sheet"+(l+1)+".xml");e.open("xl/_rels/workbook.xml.rels",r([...a.map(h=>["worksheet",h]),["styles","styles.xml"]])),e.open("xl/workbook.xml",'<workbook xmlns="'+Ze+'" xmlns:r="'+li+'"><bookViews><workbookView activeTab="0"/></bookViews><sheets>'+t.map((h,l)=>'<sheet name="'+h+'" sheetId="'+(l+1)+'" r:id="rId'+(l+1)+'"/>').join("")+"</sheets></workbook>"),e.open("xl/styles.xml",fi.xml);let o=(h,l)=>'<Override PartName="/xl/'+h+'" ContentType="'+ar+l+'+xml"/>';return e.open("[Content_Types].xml",'<Types xmlns="'+hi+'/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+o("workbook.xml","sheet.main")+o("styles.xml","styles")+a.map(h=>o(h,"worksheet")).join("")+"</Types>"),e.finish()}return{sheet:s,table:i,finish:n}}function dr(e,{meta:t,rows:s},i,n){let r=t.mode==="gsea",a=[["序号",10,"int"],["条目 ID",23,"id"],["条目名称",49,"wrap"],[r?"核心数":"命中数",13,"int"],[r?"ES":"期望数",14,"dec"],[r?"NES":"富集倍数",15,"dec"],["P 值",17,"sci"],["BH q 值",17,"sci"]],o=[],h=[];function l(d,u,g){let p=o.push([[d],u,g]);h.push("A"+p+":H"+p)}l("PathwayLens    /    基因富集分析",42,2),l([Ye[t.mode],Ke[t.species],t.library.name,t.library.version,Je(ci(t.inputName),38)].filter(Boolean).join("     ·     "),29,3);for(let[d,u]of[[["输入行数",r?"有效排名基因":"有效查询基因","检验集合数","显著集合数"],4],[[t.inputCount,t.n,s.length,i],5]]){let g=[];for(let m=0;m<4;m++)g[2*m]=d[m];let p=o.push([g,u===5?36:25,u]);for(let m=0;m<8;m+=2)h.push(wt[m]+p+":"+wt[m+1]+p)}l("背景 N = "+t.N+"    ·    "+t.backgroundType+"    ·    集合大小 "+t.minSize+"–"+t.maxSize+"    ·    显著阈值 BH q ≤ "+t.alpha,31,7);let f=s.filter(d=>d.hits>0).slice(0,10);if(l(f.length?"命中条目速览    /    按 P 值升序列出前 "+f.length+" 项，显著性以 BH q 为准":"本次没有符合条件的命中条目",26,6),f.length&&(o.push([a.map(d=>d[0]),27,1]),f.forEach((d,u)=>o.push([[u+1,d.id,d.name,d.hits,r?d.es:d.expected,r?d.nes:d.fold,d.p,d.q],36]))),l("如何核对结果",26,6),l(r?"正 ES 表示集合偏向高分端，负 ES 表示偏向低分端。NES 由同号随机集合分数归一化。BH q 为名义 P 的多重校正值。":"富集倍数等于实际命中数除以期望命中数。单侧超几何检验纳入所有合格集合，零命中集合也参与 BH 校正。",34,7),l("在“全部结果”中按条目 ID 查找统计量。“显著结果”仅包含达到当前阈值的条目。请在“映射审计”中核对输入。",34,7),n&&l("成员关系超过 45 万条。“成员分段”按条目保存完整 JSON 列表，按分段序号合并可还原原始成员。",33,7),l("研究用途。富集提示统计关联，解读时须结合实验设计、背景覆盖和基因集之间的重叠。",28,7),t.warnings?.length){l("本次分析提示",26,6);for(let d of t.warnings)l(d,33,7)}let c=e.sheet("分析概览",o.length,a,null,bt);for(let d of o)c.row(...d);c.close('<mergeCells count="'+h.length+'">'+h.map(d=>'<mergeCell ref="'+d+'"/>').join("")+"</mergeCells>")}function pr(e,t,s,i,n){let r=pi(t),a=[...r,[t.mode==="gsea"?"核心成员":"命中基因",75,"text",o=>{let h=re(o.genes),l=h.next().value;return h.next().done?l:l+" … （完整列表见“"+n+"”）"}]];e.table("全部结果",a,s.length,s,1,Ut,r.length-1),e.table("显著结果",a,i.length,i,1,bt,r.length-1)}function gr(e,t,s,i,n){let r=s!=null;if(Qe(i)){function*l(){for(let c of t){let d=r?c.members?[["核心",c.genes],["全部匹配",c.members]]:[["核心",c.genes]]:[["命中",c.genes]];for(let[u,g]of d){let p=0;for(let m of re(g,!0))yield[c.id,u,++p,m]}}}let f=0;for(let c of l())f++;e.table(n,[["条目 ID",27,"id"],["成员类型",17],["分段序号",16,"int"],["成员列表（JSON 数组）",95]],f,l(),1,bt);return}let a=[["条目 ID",28,"id"],[r?"集合成员":"命中基因",27,"id"]];r&&a.push(["核心成员",15,"badge"],["排名",15,"int"],["排序分数",20,"sci"]),a.push(["BH q 值",18,"sci"]);let o=r?new Map(s.map(([l],f)=>[l,f])):null;function*h(){for(let l of t)if(r){let f=new Set(l.genes);for(let c of l.members??l.genes){let d=o.get(c);yield[l.id,c,Mt(f.has(c)),d==null?null:d+1,s[d]?.[1],l.q]}}else for(let f of l.genes)yield[l.id,f,l.q]}e.table(n,a,i,h(),1,bt)}function mr(e,t,s){let{audit:i=[],backgroundAudit:n=[],meta:r}=t,a=[["原表行号",16,"int",h=>h.row],["原始编号",28,"id",h=>h.id],["标准符号",22,"id",h=>h.symbol],["处理状态",19,"text",h=>h.status],["纳入",12,"badge",h=>Mt(h.included)],["核对说明",55,"text",h=>h.note]],o=[];if(r.mode==="de"&&o.push(["log2FC",18,"sci",h=>h.score],["输入校正 P",18,"sci",h=>h.adj]),s&&o.push(["排序分数",19,"sci",h=>h.score]),e.table("映射审计",[...a,...o],i.length,i),s)e.table("完整排名",[["排名",16,"int",h=>h[0]],["标准符号",30,"id",h=>h[1]],["排序分数",24,"sci",h=>h[2]]],s.length,s.map(([h,l],f)=>[f+1,h,l]));else if(n.length)e.table("背景审计",a,n.length,n);else if(r.mode==="de"){let h=i.filter(l=>l.included||l.status==="仅背景");e.table("背景审计",[...a.slice(0,4),["入选查询",16,"badge",l=>Mt(l.included)],...o],h.length,h)}else if(t.background?.length){let h=new Set(i.filter(l=>l.included).map(l=>l.symbol));e.table("背景审计",[["背景成员",32,"id",l=>l],["入选查询",20,"badge",l=>Mt(h.has(l))]],t.background.length,t.background)}else{let h=[["背景定义",r.backgroundType],["背景基因数 N",r.N],["基因库",r.library.name],["库版本",r.library.version],["背景外查询数",r.excluded?.length||0],...(r.excluded??[]).map(l=>["背景外查询",l])];e.table("背景审计",[["项目",27,"id"],["值",70]],h.length,h)}}function vr(e,t){let s=t.library,i=[["分析","PathwayLens 版本",t.version],["分析","分析模式",Ye[t.mode]],["分析","物种",Ke[t.species]],["分析","输入",t.inputName],["分析","有效查询或排名基因 n",t.n],["分析","其中有注释的基因",t.annotated],["分析","背景",t.backgroundType],["分析","背景大小 N",t.N],["分析","已检验集合",t.tested],["分析","未通过检验条件",t.filtered],["分析","校正范围","全部合格集合，采用 Benjamini–Hochberg 法校正。"],["分析","计算方法",t.mode==="gsea"?"预排序加权 ES，同号置换尾概率使用加一修正。":"单侧超几何检验，使用包含实际命中数的上尾概率。"],["分析","精度","极小概率可查 −log10 列。Excel 无法表示的超小数值以文本保存。"],["基因库","库 ID",s.id],["基因库","名称",s.name],["基因库","版本",s.version],["基因库","来源",s.source],["基因库","DOI",s.doi],["基因库","SHA-256",s.sha256],["基因库","上游许可",s.license],["基因库","证据代码",s.evidence],["基因库","署名与改动说明",gi(t)],["基因库","原始集合数",s.terms],["基因库","原始基因数",s.genes],["标识符","映射快照",t.idSnapshot]],n={minSize:"最小集合大小",maxSize:"最大集合大小",alpha:"显著阈值 BH q",columns:"选用列",sheet:"工作表",direction:"差异方向",absFC:"最小 |log2FC|",adjP:"输入校正 P 上限",permutations:"置换次数",weight:"权重指数",seed:"随机种子",inputSha256:"输入 SHA-256",backgroundSha256:"背景 SHA-256"},r={minSize:t.minSize,maxSize:t.maxSize,alpha:t.alpha,permutations:t.permutations,weight:t.weight,seed:t.seed,...t.parameters};for(let[o,h]of Object.entries(r)){let l=o==="direction"?{up:"上调",down:"下调",both:"双向"}[h]??h:h;i.push(["参数",n[o]??o,l])}t.tied!=null&&i.push(["排名","同分额外行数",t.tied]);for(let[o,h]of Object.entries(t.counts??{}))i.push(["输入行统计",o,h]);for(let[o,h]of Object.entries(t.backgroundCounts??{}))i.push(["背景行统计",o,h]);for(let[o,h]of(t.warnings??[]).entries())i.push(["提示",o+1,h]);let a=i.filter(([,,o])=>o!=null&&o!=="").map(([o,h,l])=>[o,h,typeof l=="object"?JSON.stringify(l):l]);e.table("参数与来源",[["类别",18,"id"],["项目",31],["记录值",86,"wrap"]],a.length,a,1,bt)}function vi(e){let{meta:t,rows:s}=e,i=t.mode==="gsea";for(let l of[e.audit,e.backgroundAudit,e.ranked,e.background])l&&(!Array.isArray(l)||l.length>5e5)&&ct();let n=di(s,i),r=s.filter(l=>l.q<=t.alpha),a=i?(e.ranked??[]).slice().sort((l,f)=>f[1]-l[1]||(l[0]<f[0]?-1:l[0]>f[0]?1:0)):null,o=Qe(n)?"成员分段":i?"集合与核心成员":"命中成员",h=ur();return dr(h,e,r.length,Qe(n)),pr(h,t,s,r,o),gr(h,s,a,n,o),mr(h,e,a),vr(h,t),h.finish()}self.onmessage=async({data:e})=>{try{if(e.export){let t=e.export==="xlsx"?vi(e.result):mi(e.result,e.rows);self.postMessage({out:t})}else{let t=await ai(e.job,s=>{let i=atob(e.packed[s]),n=new Uint8Array(i.length);for(let r=0;r<i.length;r++)n[r]=i.charCodeAt(r);return n});self.postMessage({result:t})}}catch(t){self.postMessage({error:t.message||String(t)})}};})();
`],{type:"text/javascript"})),J;try{J=new Worker(Z)}finally{URL.revokeObjectURL(Z)}G.worker=J,J.onerror=H=>W({error:H.message||"本机工作线程未启动，请检查 DSH 版本。"}),J.onmessage=H=>W(H.data),J.postMessage(_)}catch(Z){N.current===G&&(P(),x(Z.message))}}function q(f,_=!1){I("run",{job:f},({result:X})=>{let G={result:X,job:f};t.job=f,t.completed=G,r(G),!_&&z.current?.clientWidth<=1120&&(g(null),z.current.scrollTo({top:0}))})}function j(f,_){let X="PathwayLens-"+B.meta.mode+"-"+B.meta.library.id+"."+f;I("export",{export:f,result:B,rows:_},({out:G})=>{Se(G,X,f==="csv"?"text/csv;charset=utf-8":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"),w("已请求下载 "+f.toUpperCase())})}return(0,k.useEffect)(()=>{let f,_=new ResizeObserver(([X])=>{let G=X.target.getBoundingClientRect().width<=1120;G!==f&&(f=G,u(G),g(null))});return _.observe(z.current),t.job||q(i,!0),()=>{_.disconnect(),clearTimeout(m.current),N.current?.worker?.terminate(),N.current=null}},[]),k.default.createElement("div",{ref:z,className:"pl-app",onKeyDown:f=>{f.key==="Escape"&&M&&C(!1),!M&&!S&&(f.ctrlKey||f.metaKey)&&f.key==="Enter"&&!f.nativeEvent.isComposing&&!f.target.closest("dialog")&&(f.preventDefault(),q(i))}},k.default.createElement("style",null,xn),k.default.createElement("div",{className:"pl-shell"},k.default.createElement("header",{className:"pl-header pl-row"},k.default.createElement("svg",{className:"pl-decoration",viewBox:"0 0 660 84",fill:"none","aria-hidden":"true"},k.default.createElement("g",{stroke:"#75bcfa",strokeWidth:"1.2"},k.default.createElement("path",{d:"M8 56 89 25 140 46 242 13 288 50 374 26 439 59 521 21 563 42 648 11M89 25 121 -10M140 46 159 95M242 13 303 -18M288 50 271 91M374 26 399 -18M439 59 488 91M521 21 485 -17M563 42 626 88"}),k.default.createElement("path",{opacity:".5",d:"M8 -5 140 46 288 50 374 89M89 25 242 13 374 26 521 21 659 62M271 91 374 26 374 89 439 59 563 42"})),[[89,25,4],[140,46,6],[242,13,4],[288,50,7],[374,26,4],[439,59,6],[521,21,5],[563,42,4]].map(([f,_,X])=>k.default.createElement("g",{key:f},k.default.createElement("circle",{cx:f,cy:_,r:X+4,fill:"#bddeff"}),k.default.createElement("circle",{cx:f,cy:_,r:X,fill:"#599ff8",stroke:"#fff",strokeWidth:"1.7"})))),k.default.createElement("div",{className:"pl-line pl-brand"},k.default.createElement("img",{src:gn,width:"40",height:"40",alt:""}),k.default.createElement("h1",null,"Pathway",k.default.createElement("span",null,"Lens")),k.default.createElement("i",null),k.default.createElement("b",null,"基因富集分析")),k.default.createElement("div",{className:"pl-line"},k.default.createElement("span",{className:"pl-local"},k.default.createElement(O,{name:"shield",size:16}),"离线计算"),k.default.createElement("button",{className:"pl-btn",onClick:()=>C(!0)},k.default.createElement(O,{name:"info"}),"方法与版本"))),k.default.createElement("div",{className:"pl-main"+(D?" pl-folded":"")},k.default.createElement(Vi,{job:i,edit:F,run:q,cancel:P,busy:S,error:x,changeMode:E,switchBackground:f=>L(un(t,i,f),!1),forget:h,clearSaved:()=>{i.opts.mode==="ora"&&delete t.backgroundMemory},previous:i.demo?t.drafts?.[i.opts.mode]:null,restore:f=>L(f,!1),folded:D,toggle:B?()=>{g(D),z.current?.scrollTo({top:0})}:null}),k.default.createElement("main",{className:"pl-results"},y&&k.default.createElement("div",{className:"pl-error",role:"alert"},y),S&&k.default.createElement("div",{className:"pl-progress",role:"status"},k.default.createElement("span",null),S==="run"?"正在核对输入并计算富集结果…":"正在整理报告…"),B?k.default.createElement(dn,{key:B.meta.parameters.inputSha256+B.meta.library.id+B.meta.mode,result:B,demo:B.meta.example,report:j,notify:w,notice:c,busy:S,error:x}):!S&&k.default.createElement("section",{className:"pl-card pl-empty"},k.default.createElement(O,{name:"plot",size:42}),k.default.createElement("h2",null,s?"输入或参数已改变":"开始分析"),k.default.createElement("p",null,i.opts.mode==="gsea"?"请使用包含基因和有符号分数的完整排名。":i.opts.mode==="de"?"请使用完整差异表达表，检查列名和方向。":"粘贴基因列表，选择合适的物种、基因集库和背景。"),k.default.createElement("button",{className:"pl-primary",onClick:()=>q(i)},"运行 ",kt[i.opts.mode]),s&&k.default.createElement("button",{className:"pl-btn",onClick:()=>L(s.job,!1)},k.default.createElement(O,{name:"undo"}),"恢复上次输入与结果"))))),M&&k.default.createElement(lo,{close:()=>C(!1)}),c&&k.default.createElement("div",{className:"pl-notice",role:"status"},k.default.createElement(O,{name:"check"}),c))}var yn={meta:{title:"基因富集分析",description:"PathwayLens · 通过人、小鼠和自定义基因集，离线做 ORA 和预排序 GSEA，导出图表与分析记录。"}};var Qt="pathwaylens",ao=["slots","locale","layout"];function po(){return Ht.default.createElement("svg",{width:"19",height:"19",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round"},Ht.default.createElement("circle",{cx:"10.5",cy:"10.5",r:"7.7"}),Ht.default.createElement("path",{d:"m16.3 16.3 5 5M4 12l5-5 5 4 6-7"}),Ht.default.createElement("circle",{cx:"9",cy:"7",r:"1.2",fill:"currentColor"}),Ht.default.createElement("circle",{cx:"14",cy:"11",r:"1.2",fill:"currentColor"}))}function co(t){let e={};t.effect(()=>t.locale.register(Qt,{zh:{panel:yn.meta.title},en:{panel:"PathwayLens"}}),"pathwaylens locale");let i=t.locale.bind(Qt);t.slots.inject("main",()=>t.slots.register({name:"main",key:Qt,locale:Qt},()=>Ht.default.createElement(bn,{store:e,load:__PL_LOAD__}))),t.slots.inject("sidebar.panellist",()=>t.slots.register({name:"sidebar.panellist",id:Qt,locale:Qt,order:18,label:()=>i("panel")},po))}
;return module.exports},meta:()=>({})});
