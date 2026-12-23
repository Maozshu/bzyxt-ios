MuzhuangEndUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "821bf4jeaZPdKQVu0yzfPfN", "MuzhuangEndUI");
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
o.MuzhuangEndUI = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/models/MuzhuangModel"), p = t("../../../../scripts/utils/EvName"), h = t("../../../../scripts/gui/uicomponents/UIComponent"), d = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../../scripts/mgrs/SoundMgr"), g = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "comUI/MZONHookEndUI";
e.sitSp = null;
e.btn = null;
e.btn2 = null;
e.btn3 = null;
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
e.labelNode = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
u.SoundMgr.playMusic("battle1");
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
this.richTextInfo = this.getPathByNode("richtext");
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
this.scrollTextInfo.getComponent(cc.Label).string = "";
this.labelSucce.getComponent(cc.Label).string = "";
this.labelLevel.getComponent(cc.Label).string = "";
this.btn_label = this.btn.getComponentInChildren(cc.Label);
this.labelTitle.active = !1;
this.labelSucce.active = !0;
this.label1 = this.getPathByNode("DownNode/Label1");
this.label2 = this.getPathByNode("DownNode/Label2");
this.label3 = this.getPathByNode("DownNode/Label3");
this.label4 = this.getPathByNode("DownNode/Label4");
this.label5 = this.getPathByNode("DownNode/Label5");
this.label1.active = !0;
this.label2.active = !0;
this.label3.active = !0;
this.label4.active = !0;
this.label5.active = !0;
this.labelLevel.active = !0;
this.btn.active = !0;
this.btn.getComponentInChildren(cc.Label).string = a.getText(631);
this.btn.y = this.btn.y - 30;
this.labelNode = this.getPathByNode("LabelNode");
this.labelNode.removeFromParent(!1);
c.MessageCenter.dispatch(p.EvName.ON_HOOK_BG_BACK_BUTTON, {
active: !1
});
this.onChangeSitSp("ui/onhook/woodEnd");
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(p.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
c.MessageCenter.on(p.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
c.MessageCenter.on(p.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(p.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
c.MessageCenter.off(p.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
c.MessageCenter.off(p.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
};
e.prototype.onBack = function() {
c.MessageCenter.dispatch(p.EvName.ON_HOOK_BG_UI_CALL_BACK, 1);
};
e.prototype.onClose = function() {
c.MessageCenter.dispatch(p.EvName.CHANGE_BGM);
d.PopUpMgr.removePopUp(this.node);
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
e.prototype.setBtnLabel = function(t) {
this.btn_label.string = t;
};
e.prototype.start = function() {
this.setEncounterRichText();
this.setTimeLabel();
this.setReapLabel();
};
e.prototype.onClick = function() {
c.MessageCenter.dispatch(p.EvName.ON_HOOK_BG_CLOSE);
l.MuzhuangModel.removeEndWoodBox();
};
e.prototype.setTimeLabel = function() {
var t = Math.floor(l.MuzhuangModel.timeElapsed / 3600), e = Math.floor((l.MuzhuangModel.timeElapsed - 3600 * t) / 60), o = Math.floor(l.MuzhuangModel.timeElapsed % 60), i = e >= 10 ? e.toString() : "0" + e, s = o >= 10 ? o.toString() : "0" + o, n = t >= 10 ? t.toString() : "0" + t;
this.labelLevel.getComponent(cc.Label).string = a.getText(627) + n + ":" + i + ":" + s;
};
e.prototype.setReapLabel = function() {
this.label4.getComponent(cc.Label).string = l.MuzhuangModel.potGot + "";
this.label5.getComponent(cc.Label).string = l.MuzhuangModel.expGot + "";
};
e.prototype.setEncounterRichText = function() {
var t = "", e = l.MuzhuangModel.suprises;
if (e) for (var o = 0; o < e.length; ++o) {
var i = cc.instantiate(this.labelNode);
this.richTextInfo.addChild(i);
var s = i.getChildByName("Label1");
s && (s.getComponent(cc.Label).string = a.getText(626));
var n = i.getChildByName("Label2");
switch (e[o].type) {
case 1:
var c = r.getItem(e[o].id, "skill");
t = a.getText(619).replace(/\[1\]/, a.getText(c.Name)).replace(/\[2\]/, e[o].val);
break;

case 2:
t = a.getText(620).replace(/\[1\]/, e[o].val);
break;

case 3:
t = a.getText(621);
break;

case 4:
t = a.getText(622).replace(/\[1\]/, e[o].val);
break;

case 5:
t = a.getText(623).replace(/\[1\]/, e[o].val);
break;

case 6:
t = a.getText(624).replace(/\[1\]/, e[o].val);
break;

case 7:
t = a.getText(625).replace(/\[1\]/, e[o].val);
}
if (n) {
n.getComponent(cc.Label).string = t;
n.getComponent(cc.Label)._forceUpdateRenderData();
var p = n.height;
i.height = p + 10;
}
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.labelNode.destroy();
};
return n([ g ], e);
}(h.UIComponent);
o.MuzhuangEndUI = f;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/models/MuzhuangModel": void 0,
"../../../../scripts/utils/EvName": void 0
} ],