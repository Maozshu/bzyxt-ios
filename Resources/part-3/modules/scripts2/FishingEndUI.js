FishingEndUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "90aa3pVXt9HkLctN84Wj6m9", "FishingEndUI");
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
o.FishingEndUI = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/mgrs/GSceneMgr"), p = t("../../../../scripts/models/FishingModel"), h = t("../../../../scripts/utils/EvName"), d = t("../../../../scripts/mgrs/SoundMgr"), u = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../../scripts/gui/uicomponents/UIComponent"), f = t("../../../../scripts/models/LogModel"), m = cc._decorator.ccclass, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "comUI/FishingEndUI";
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
this.labelTitle.active = !1;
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
this.award1Label2 = this.getPathByNode("awardTxt2");
this.award1num1 = this.getPathByNode("awardnum1");
this.award1num2 = this.getPathByNode("awardnum2");
this.scrollTextInfo = this.getPathByNode("scrollView/view/scrollTxt");
this.scrollView = this.getPathByNode("scrollView");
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
this.datas = null;
this.btn.active = !0;
this.labelLevel.active = !0;
this.labelSucce.active = !0;
this.richTextInfo1.active = !0;
c.MessageCenter.dispatch(h.EvName.ON_HOOK_BG_BACK_BUTTON, {
active: !1
});
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(h.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
c.MessageCenter.on(h.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
c.MessageCenter.on(h.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(h.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
c.MessageCenter.off(h.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
c.MessageCenter.off(h.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
};
e.prototype.start = function() {
this.npcid = this.data.id;
this.btn.getComponentInChildren(cc.Label).string = a.getText(631);
this.richTextInfo1.getComponent(cc.Label).string = a.getText(677);
var t = "", e = "", o = "", i = "", s = "", n = 0, c = this.data.rwd;
for (var l in c) {
var p = r.getItem(l, "item");
if (!p) {
f.logModel.sendLogReq("js error>>> no such Item:" + l);
break;
}
if (n % 2 == 0) {
e += a.getText(p.Name) + "\n";
i += c[l] + "\n";
} else {
o += a.getText(p.Name) + "\n";
s += c[l] + "\n";
}
++n;
}
this.award1Label1.getComponent(cc.Label).string = e;
this.award1Label1.getComponent(cc.Label)._forceUpdateRenderData();
this.award1num1.getComponent(cc.Label).string = i;
this.award1Label2.getComponent(cc.Label).string = o;
this.award1num2.getComponent(cc.Label).string = s;
var h = this.data.extr, d = h.length;
t = "";
for (var u = 0; u < d; u++) {
t += a.getText(h[u]);
u < d - 1 && (t += "\n");
}
this.scrollView.getComponent(cc.Widget).enabled = !1;
this.award1Label1.getComponent(cc.Widget).updateAlignment();
this.scrollTextInfo.getComponent(cc.Label).string = t;
var g = this.award1Label1.height;
this.scrollView.y = this.award1Label1.y - g;
var m = r.getItem(this.data.id, "fishpond");
t = "";
m && (t = a.getText(673) + a.getText(m.Name));
this.labelLevel.getComponent(cc.Label).string = t;
var v = Math.floor(this.data.te / 3600), y = Math.floor((this.data.te - 3600 * v) / 60), I = Math.floor(this.data.te % 60), b = y >= 10 ? y.toString() : "0" + y, C = I >= 10 ? I.toString() : "0" + I, _ = v >= 10 ? v.toString() : "0" + v;
t = a.getText(672) + _ + ":" + b + ":" + C;
this.labelSucce.getComponent(cc.Label).string = t;
this.onChangeSitSp("ui/onhook/fishingend");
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
c.MessageCenter.dispatch(h.EvName.ON_HOOK_BG_CLOSE);
p.FishingModel.getAutoHungData();
break;

case 3:
c.MessageCenter.dispatch(h.EvName.ON_HOOK_BG_CLOSE);
var o = r.getItem(this.data.events[9], "adventure_martial");
o && o.hasOwnProperty("parameter") && parseInt(o.parameter) > 0 && (null === (e = l.GSceneMgr.go2Scene(o.parameter, cc.v3(o.pox[0], o.pox[1]))) || void 0 === e || e.then(function() {
p.FishingModel.getAutoHungData();
}));
}
};
e.prototype.onBack = function() {
c.MessageCenter.dispatch(h.EvName.ON_HOOK_BG_UI_CALL_BACK, 1);
};
e.prototype.onClose = function() {
c.MessageCenter.dispatch(h.EvName.CHANGE_BGM);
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
return n([ m ], e);
}(g.UIComponent);
o.FishingEndUI = v;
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
"../../../../scripts/models/LogModel": void 0,
"../../../../scripts/utils/EvName": void 0
} ],