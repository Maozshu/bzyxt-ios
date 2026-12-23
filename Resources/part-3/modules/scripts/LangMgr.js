LangMgr: [ function(t, e) {
"use strict";
cc._RF.push(e, "3e8ccOSlxNLl5w6QPcaT9Km", "LangMgr");
e.exports = {
setDic: function(t) {
this.dic = t;
},
getText: function(t) {
return cc.sys.platform == cc.sys.BYTEDANCE_GAME && this.dic[t + "_dy"] ? this.dic[t + "_dy"] : cc.sys.platform == cc.sys.WECHAT_GAME && this.dic[t + "_wx"] ? this.dic[t + "_wx"] : this.dic[t.toString()] ? this.dic[t.toString()] : this.dic.hasOwnProperty(t.toString()) ? this.dic[t.toString()] : t.toString();
},
getSchool: function(t) {
var e;
switch (t) {
case 1:
e = 71;
break;

case 2:
e = 72;
break;

case 3:
e = 73;
break;

case 4:
e = 74;
break;

case 5:
e = 75;
break;

case 6:
e = 76;
break;

case 7:
e = 77;
break;

case 8:
e = 78;
break;

case 9:
e = 79;
break;

case 10:
e = 50035;
break;

case 11:
e = 50036;
break;

default:
e = 70;
}
return this.getText(e);
},
getGroupName: function(t) {
var e;
switch (parseInt(t)) {
case 1:
e = 71;
break;

case 2:
e = 72;
break;

case 3:
e = 73;
break;

case 4:
e = 74;
break;

case 5:
e = 75;
break;

case 6:
e = 76;
break;

case 7:
e = 77;
break;

case 8:
e = 78;
break;

case 9:
e = 1045;
break;

case 10:
e = 1046;
break;

case 11:
e = 1047;
break;

case 12:
e = 20197;
break;

case 13:
e = 1201122;
break;

case 14:
e = 1201123;
break;

case 16:
e = 1201256;
break;

case 17:
e = 1200581;
break;

case 18:
e = 20194;
break;

case 19:
e = 50035;
break;

case 20:
e = 50036;
break;

default:
e = 70;
}
return this.getText(e);
}
};
cc._RF.pop();
}, {} ],