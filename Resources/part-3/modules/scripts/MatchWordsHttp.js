MatchWordsHttp: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8eece14yt9DU6MxyB6W8blD", "MatchWordsHttp");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MatchWordsHttp = void 0;
var i = t("../../splashscreen/crypto-js"), n = t("../gui/uicomponents/Alert"), r = function() {
function t() {
this._serverUrl = "https://wo.webgame138.com/test/matchService.do";
}
t.prototype.sendRequest = function(t, e, o) {
void 0 === o && (o = null);
if (0 == t || 1 == t) {
var i = e.replace(/[^\u4e00-\u9fa5]+/g, ""), r = this.getPostData(i), a = new XMLHttpRequest();
a.open("POST", this._serverUrl);
a.timeout = 3e4;
a.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
a.send(r);
cc.log("req Match words >>>>>>>" + r);
var s = !1;
a.onreadystatechange = function() {
if (4 == a.readyState && a.status >= 200 && a.status <= 207) {
var i = a.responseText;
cc.log("return>>>>>>>>>>>>>>" + i);
if ("invalid sig" == i) o && o(e); else if (0 == t) {
var r = e;
if ("{}" != i) {
var l = JSON.parse(i);
for (var c in l) {
var p = l[c].maskWord;
r = r.replace(p, "***");
}
}
o && o(r);
} else 1 == t && ("{}" == i ? o && o(e) : n.default.show("输入内容包含敏感字"));
} else if (4 == a.readyState && 0 == a.status && !s) {
a.onerror = null;
a.ontimeout = null;
o && o(e);
s = !0;
}
};
a.onerror = function() {
if (!s) {
a.onreadystatechange = null;
a.ontimeout = null;
o && o(e);
s = !0;
}
};
a.ontimeout = function() {
a.onerror = null;
a.onreadystatechange = null;
o && o(e);
};
}
};
t.prototype.getPostData = function(t) {
return "toCheck=" + encodeURI(t) + "&byPinyin=true&app=bzyxt&sig=" + i.MD5("8a7a00998b0e35552e8466dc654adefe" + t).toString();
};
return t;
}();
o.MatchWordsHttp = new r();
cc._RF.pop();
}, {
"../../splashscreen/crypto-js": void 0,
"../gui/uicomponents/Alert": "Alert"
} ],