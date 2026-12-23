RecruitNode: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "dd2d3s8bjtF3bpPQrRSHxwy", "RecruitNode");
var i, s = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RecruitNode = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/RecruitModel"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/gameconfigs/LangMgr"), p = cc._decorator, h = p.ccclass, d = (p.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.taskName = null;
e.clickBtn = null;
e.tanhao = null;
e.icon1 = null;
e.iconLabel1 = null;
e.icon2 = null;
e.iconLabel2 = null;
e.index = 0;
e.descript = [];
e.array = [];
e.reward = [];
e.gray = [];
e.personNum = 0;
e.reState = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.taskName = this.getPathByNode("label");
this.icon1 = this.getPathByNode("icon1");
this.icon2 = this.getPathByNode("icon2");
this.iconLabel1 = this.getPathByNode("icon1/label1");
this.iconLabel2 = this.getPathByNode("icon2/label1");
this.clickBtn = this.getPathByNode("button");
this.tanhao = this.getPathByNode("button/Background/tanhao");
this.gray = this.getPathByNode("button/Background/gray");
this.tanhao.active = !1;
};
e.prototype.start = function() {
this.personNum = 0;
for (var t = 0; t < this.data.length; t++) if (2 != this.data[t][2]) {
if (0 == this.data[t][2]) {
this.tanhao.active = !1;
this.gray.active = !0;
this.clickBtn.getComponent(cc.Button).interactable = !1;
} else if (1 == this.data[t][2]) {
this.tanhao.active = !0;
this.gray.active = !1;
this.clickBtn.getComponent(cc.Button).interactable = !0;
}
if (t != this.data.length - 1) {
this.index = t;
this.addButtonListen(this.clickBtn, this, this.onClickBtn, t);
this.descript = c.getItem(this.data[t][0], "recruit");
var e = this.descript.reward.split("|"), o = e[0].split(","), i = e[1].split(","), s = o[0], n = o[1], r = i[0], a = i[1];
0 == this.reState && this.personNum++;
var p = cc.assetManager.getBundle("store"), h = l.getText("8181").replace(/\[1\]/, this.personNum);
this.taskName.getComponent(cc.Label).string = h;
this.setSpriteFrameName(this.icon1, "precious", "precious" + s, null, p);
this.iconLabel1.getComponent(cc.Label).string = n;
this.setSpriteFrameName(this.icon2, "precious", "precious" + r, null, p);
this.iconLabel2.getComponent(cc.Label).string = a;
return;
}
this.icon1.active = !1;
this.icon2.active = !1;
this.clickBtn.active = !1;
var d = c.getItem(this.data[t][0], "recruit");
this.taskName.getComponent(cc.Label).string = l.getText(d.describe);
} else 0 == this.reState && this.personNum++;
};
e.prototype.onClickBtn = function(t) {
var e = t.node.tag1;
console.log("tag" + e);
a.RecruitModel.requestAward(this.data[e], 2);
this.tanhao.active = !1;
};
e.prototype.cleanTips = function() {
this.tanhao.active = !1;
};
return n([ h ], e);
}(r.UIComponent));
o.RecruitNode = d;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RecruitModel": void 0
} ],