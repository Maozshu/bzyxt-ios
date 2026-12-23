BrothelUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f4689ZK6h5Fy42QaXHG48BE", "BrothelUI");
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
o.BrothelUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/utils/EvName"), h = t("../../../scripts/models/AdModel"), d = t("../../../scripts/gui/uicomponents/Screenshot"), u = t("../../../scripts/gui/uicomponents/UIComponent"), g = t("../../../scripts/core/ui/mgrs/PopUpMgr"), f = t("../../../scripts/models/RoleOtherInfo"), m = cc._decorator.ccclass, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "comUI/BrothelUI";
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
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.node.flag = 1;
this.backBtn = this.getPathByNode("UINode/CButton");
this.backBtn.active = !1;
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
this.btn.active = f.RoleOtherInfo.getShareBtnState();
this.labelLevel.active = !0;
this.labelSucce.active = !0;
this.richTextInfo.active = !0;
this.setBtnLabel(r.getText("553"));
this.node.on(cc.Node.EventType.TOUCH_END, function(t) {
t.stopPropagation();
e.onClose(null, null);
}, this);
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(p.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
l.MessageCenter.on(p.EvName.SHARE_REWRAD_EVENT, this.onShareCallBack, this);
l.MessageCenter.on(p.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
l.MessageCenter.on(p.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
l.MessageCenter.on(p.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(p.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
l.MessageCenter.off(p.EvName.SHARE_REWRAD_EVENT, this.onShareCallBack, this);
l.MessageCenter.off(p.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
l.MessageCenter.off(p.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
l.MessageCenter.off(p.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
};
e.prototype.onHookBgUICallBack = function() {
l.MessageCenter.dispatch(p.EvName.ON_HOOK_BG_CLOSE);
};
e.prototype.setData = function(t) {
var e = a.getItem(t.data.makeId, "make"), o = e.picture;
1 == t.data.type && (o = e.picture_lover);
this.onChangeSitSp("ui/piaoji/wenchpic/" + o);
var i = "", s = "", n = "";
if (0 == t.data.type) {
i = i + r.getText(e.describe) + "\n";
s = s + r.getText(e.experience) + "\n";
n += r.getText(e.judge);
} else {
var l = c.RoleBaseInfo.sexId;
i = i + r.getText(l > 0 ? e.describe_lover[1] : e.describe_lover[0]) + "\n";
s = s + r.getText(l > 0 ? e.experience_lover[1] : e.experience_lover[0]) + "\n";
n += r.getText(l > 0 ? e.judge_lover[1] : e.judge_lover[0]);
}
this.richTextInfo.getComponent(cc.Label).horizontalAlign = cc.Label.HorizontalAlign.CENTER;
this.richTextInfo.getComponent(cc.Label).string = i;
this.labelLevel.getComponent(cc.Label).string = s;
this.labelLevel.getComponent(cc.Label).fontSize = 30;
this.labelLevel.getComponent(cc.Label).horizontalAlign = cc.Label.HorizontalAlign.CENTER;
this.labelLevel.setPosition(cc.v3(this.labelLevel.position.x, this.labelLevel.position.y + 180));
this.labelSucce.getComponent(cc.Label).string = n;
this.labelSucce.setPosition(cc.v3(this.labelSucce.position.x, this.labelSucce.position.y + 165));
this.labelSucce.getComponent(cc.Label).horizontalAlign = cc.Label.HorizontalAlign.CENTER;
};
e.prototype.onShareCallBack = function(t, e) {
if (!h.AdModel.yybShareAutoReward()) {
cc.sys.isNative && d.Screenshot.createrScreenShots(function(t) {
h.AdModel.share(t, e);
});
h.AdModel.iosShareRewardTW();
}
};
e.prototype.onClick = function(t) {
1 == t.node.tag1 && h.AdModel.shareRewardFunc();
};
e.prototype.onBack = function() {
l.MessageCenter.dispatch(p.EvName.ON_HOOK_BG_UI_CALL_BACK, 1);
};
e.prototype.onClose = function() {
l.MessageCenter.dispatch(p.EvName.CHANGE_BGM);
g.PopUpMgr.removePopUp(this.node);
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
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
return n([ m ], e);
}(u.UIComponent);
o.BrothelUI = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Screenshot": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/AdModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],