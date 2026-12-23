MiningEndUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bf3cbyH5+dFeqdLGvw6vXkn", "MiningEndUI");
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
o.MiningEndUI = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/models/FishingModel"), l = t("../../../../scripts/core/events/MessageCenter"), p = t("../../../../scripts/utils/EvName"), h = t("../../../../scripts/mgrs/GSceneMgr"), d = t("../../../../scripts/mgrs/SoundMgr"), u = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../../scripts/gui/uicomponents/UIComponent"), f = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "comUI/MiningEndUI";
e.sitSp = null;
e.btn = null;
e.btn2 = null;
e.btn3 = null;
e.richTextInfo1 = null;
e.richTextInfo = null;
e.award1Label1 = null;
e.award1Label2 = null;
e.award1num1 = null;
e.award1num2 = null;
e.scrollView = null;
e.scrollTextInfo = null;
e.labelSucce = null;
e.labelLevel = null;
e.labeldes = null;
e.btn_label = null;
e.spineNode = null;
e.label1 = null;
e.label2 = null;
e.label3 = null;
e.label4 = null;
e.label5 = null;
e.backBtn = null;
e.labelTitle = null;
e.datas = null;
e.npcid = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
d.SoundMgr.playMusic("fishing");
this.backBtn = this.getPathByNode("UINode/CButton");
this.addButtonListen(this.backBtn, this, this.onBack);
this.labelTitle = this.getPathByNode("Bg/TopBg/Label-title");
this.sitSp = this.getPathByNode("sprite");
this.spineNode = this.getPathByNode("spineNode");
this.spineNode.active = !1;
this.btn = this.getPathByNode("Button1");
this.btn.active = !1;
this.addButtonListen(this.btn, this, this.onClick, 1);
this.btn2 = this.getPathByNode("Button2");
this.btn2.active = !1;
this.addButtonListen(this.btn2, this, this.onClick, 2);
this.btn3 = this.getPathByNode("Button3");
this.btn3.active = !1;
this.addButtonListen(this.btn3, this, this.onClick, 3);
this.richTextInfo1 = this.getPathByNode("richtext1");
this.richTextInfo1.active = !1;
this.richTextInfo = this.getPathByNode("richtext");
this.richTextInfo.active = !1;
this.award1Label1 = this.getPathByNode("awardTxt1");
this.award1Label1.active = !1;
this.award1Label2 = this.getPathByNode("awardTxt2");
this.award1Label2.active = !1;
this.award1num1 = this.getPathByNode("awardnum1");
this.award1num1.active = !1;
this.award1num2 = this.getPathByNode("awardnum2");
this.award1num2.active = !1;
this.scrollTextInfo = this.getPathByNode("scrollView/view/scrollTxt");
this.scrollView = this.getPathByNode("scrollView");
this.scrollView.active = !1;
this.labeldes = this.getPathByNode("Label");
this.labelSucce = this.getPathByNode("DownNode/Label-success");
this.labelLevel = this.getPathByNode("DownNode/Label-level");
this.labeldes.active = !1;
this.labelSucce.active = !1;
this.labelLevel.active = !1;
this.labeldes.getComponent(cc.Label).string = "";
this.richTextInfo1.getComponent(cc.Label).string = "";
this.richTextInfo.getComponent(cc.Label).string = "";
this.scrollTextInfo.getComponent(cc.Label).string = "";
this.labelSucce.getComponent(cc.Label).string = "";
this.labelLevel.getComponent(cc.Label).string = "";
this.btn_label = this.btn.getComponentInChildren(cc.Label);
this.labelTitle.active = !1;
this.richTextInfo.active = !0;
this.labelSucce.active = !0;
this.label1 = this.getPathByNode("DownNode/Label1");
this.label2 = this.getPathByNode("DownNode/Label2");
this.label3 = this.getPathByNode("DownNode/Label3");
this.label4 = this.getPathByNode("DownNode/Label4");
this.label5 = this.getPathByNode("DownNode/Label5");
this.label1.active = !1;
this.label2.active = !1;
this.label3.active = !1;
this.label4.active = !1;
this.label5.active = !1;
this.labelLevel.active = !0;
this.btn.active = !0;
l.MessageCenter.dispatch(p.EvName.ON_HOOK_BG_BACK_BUTTON, {
active: !1
});
this.datas = null;
this.btn.active = !0;
this.labelSucce.active = !0;
this.richTextInfo1.active = !0;
this.award1Label1.active = !0;
this.award1Label2.active = !0;
this.award1num1.active = !0;
this.award1num2.active = !0;
this.scrollView.active = !0;
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(p.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
l.MessageCenter.on(p.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
l.MessageCenter.on(p.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(p.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
l.MessageCenter.off(p.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
l.MessageCenter.off(p.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
};
e.prototype.start = function() {
this.npcid = this.data.id;
var t = a.getItem(this.data.id, "fishpond");
this.btn.getComponentInChildren(cc.Label).string = r.getText(631);
this.richTextInfo1.getComponent(cc.Label).string = r.getText(677);
var e = "", o = "", i = "", s = "", n = "", c = 0, l = this.data.rwd;
for (var p in l) {
var h = a.getItem(p, "item");
if (c % 2 == 0) {
o += r.getText(h.Name) + "\n";
s += l[p] + "\n";
} else {
i += r.getText(h.Name) + "\n";
n += l[p] + "\n";
}
++c;
}
this.award1Label1.getComponent(cc.Label).string = o;
this.award1num1.getComponent(cc.Label).string = s;
this.award1Label2.getComponent(cc.Label).string = i;
this.award1num2.getComponent(cc.Label).string = n;
var d = this.data.extr, u = d.length;
e = "";
for (var g = 0; g < u; g++) {
e += r.getText(d[g]);
g < u - 1 && (e += "\n");
}
var f = c > 0 ? c - 1 : 0;
this.scrollView.height = 250 - 28 * Math.floor(f / 2);
this.scrollTextInfo.getComponent(cc.Label).string = e;
e = r.getText(673) + r.getText(t.Name);
this.labelLevel.getComponent(cc.Label).string = e;
var m = Math.floor(this.data.te / 3600), v = Math.floor((this.data.te - 3600 * m) / 60), y = Math.floor(this.data.te % 60), I = v >= 10 ? v.toString() : "0" + v, b = y >= 10 ? y.toString() : "0" + y, C = m >= 10 ? m.toString() : "0" + m;
e = r.getText(672) + C + ":" + I + ":" + b;
this.labelSucce.getComponent(cc.Label).string = e;
this.onChangeSitSp("ui/onhook/digend");
};
e.prototype.setData = function(t) {
this.datas = t;
this.data = t.data;
};
e.prototype.onClick = function(t) {
var e;
switch (t.node.tag1) {
case 1:
case 2:
l.MessageCenter.dispatch(p.EvName.ON_HOOK_BG_CLOSE);
c.FishingModel.getAutoHungData();
break;

case 3:
l.MessageCenter.dispatch(p.EvName.ON_HOOK_BG_CLOSE);
var o = a.getItem(this.data.events[9], "adventure_martial");
o && o.hasOwnProperty("parameter") && parseInt(o.parameter) > 0 && (null === (e = h.GSceneMgr.go2Scene(o.parameter, cc.v3(o.pox[0], o.pox[1]))) || void 0 === e || e.then(function() {
c.FishingModel.getAutoHungData();
}));
}
};
e.prototype.onBack = function() {
l.MessageCenter.dispatch(p.EvName.ON_HOOK_BG_UI_CALL_BACK, 1);
};
e.prototype.onClose = function() {
l.MessageCenter.dispatch(p.EvName.CHANGE_BGM);
u.PopUpMgr.removePopUp(this.node);
};
e.prototype.setHideBackBtn = function(t) {
this.backBtn.active = t;
};
e.prototype.setBackButtonState = function(t, e) {
this.backBtn.getComponent(cc.Button).interactable = e.interactable;
this.backBtn.active = e.active;
};
e.prototype.setLabelTitle = function(t) {
if (t && this.labelTitle) {
this.labelTitle.active = !0;
this.labelTitle.getComponent(cc.Label).string = t;
}
};
e.prototype.showSwornUI = function() {};
e.prototype.onChangeSitSp = function(t) {
this.setSpriteFrame(this.sitSp, t);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
return n([ f ], e);
}(g.UIComponent);
o.MiningEndUI = m;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/GSceneMgr": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/models/FishingModel": void 0,
"../../../../scripts/utils/EvName": void 0
} ],