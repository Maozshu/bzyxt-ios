BreakEndUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6061dkoLM1EF4ze79x8mefp", "BreakEndUI");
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
o.BreakEndUI = void 0;
var r = t("../../../../scripts/gameconfigs/CFMgr"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/core/events/MessageCenter"), l = t("../../../../scripts/mgrs/GSceneMgr"), p = t("../../../../scripts/models/FishingModel"), h = t("../../../../scripts/utils/EvName"), d = t("../../../../scripts/models/UserModel"), u = t("../../../../scripts/models/HangUpModel"), g = t("../../../../scripts/mgrs/TimeMgr"), f = t("../../../../scripts/models/RumorModel"), m = t("../../../../scripts/mgrs/BundleMgr"), v = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), y = t("../../../../scripts/mgrs/LayerMgr"), I = t("../../../../scripts/gui/uicomponents/UIComponent"), b = cc._decorator.ccclass, C = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "comUI/BreakEndUI";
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
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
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
this.datas = null;
this.btn2.active = !0;
this.btn3.active = !0;
this.labeldes.active = !0;
this.richTextInfo.active = !0;
this.labelLevel.active = !0;
this.labelSucce.active = !0;
this.labelTitle.active = !1;
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(h.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
c.MessageCenter.on(h.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
c.MessageCenter.on(h.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
c.MessageCenter.on(h.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(h.EvName.ON_HOOK_BG_UI_CALL_BACK, this.onHookBgUICallBack, this);
c.MessageCenter.off(h.EvName.ON_HOOK_BG_BACK_BUTTON, this.setBackButtonState, this);
c.MessageCenter.off(h.EvName.ON_HOOK_BG_CLOSE, this.onClose, this);
c.MessageCenter.off(h.EvName.SHOW_SWORN_UI, this.showSwornUI, this);
};
e.prototype.start = function() {
this.btn.getComponentInChildren(cc.Label).string = a.getText(631);
var t, e = this.data, o = e[0];
t = e.length > 1 || o.success ? a.getText(446) : a.getText(447);
this.labeldes.getComponent(cc.Label).string = t;
this.labelSucce.getComponent(cc.Label).string = a.getText(403) + f.RumorModel.showSecondTime(o.timeElapsed);
var i = "", s = "", n = d.UserModel.entity.sex, r = u.HangUpModel.friendSex;
if (u.HangUpModel.isDouble) if (this.datas.wife) {
s = "shuangxiu_chuang";
this.setSkeletonData(this.spineNode, "ui/uiSpine/xiulian/" + s, "shuangxiu_chuang");
} else if (0 == n && 0 == r || 0 == n && 2 == r || 2 == n && 0 == r || 2 == n && 2 == r) {
s = "shuangxiu_cao";
this.setSkeletonData(this.spineNode, "ui/uiSpine/xiulian/" + s, "shuangxiu2_cao");
} else if (1 == n && 1 == r || 1 == n && 1 == r) {
s = "shuangxiu_cao";
this.setSkeletonData(this.spineNode, "ui/uiSpine/xiulian/" + s, "shuangxiu3_cao");
} else {
s = "shuangxiu_cao";
this.setSkeletonData(this.spineNode, "ui/uiSpine/xiulian/" + s, "shuangxiu_cao");
} else {
i = "ui/onhook/xiulian_endboy";
s = "dazuo_boy";
if (1 == n) {
i = "ui/onhook/xiulian_endgirl";
s = "dazuo_girl";
}
if (this.datas.wife) {
s = "shuangxiu_chuang";
this.setSkeletonData(this.spineNode, "ui/uiSpine/xiulian/" + s, "shuangxiu_chuang");
} else {
this.data[0].success || (i += "_l");
this.onChangeSitSp(i);
}
}
var c = "";
if (e.length > 1) {
for (var l = 0; l < e.length; l++) this.datas.wife ? c += this.setDoubleEvents(e[l]) + "\n\n" : c += this.setEvents(e[l]) + "\n\n";
this.scrollView.active = !0;
this.scrollTextInfo.getComponent(cc.Label).string = c;
} else {
c = this.datas.wife ? this.setDoubleEvents(o) : this.setEvents(o);
this.richTextInfo.active = !0;
this.richTextInfo.getComponent(cc.Label).string = c;
this.richTextInfo.setPosition(cc.v3(this.richTextInfo.position.x, this.richTextInfo.position.y + 80, 0));
}
};
e.prototype.setData = function(t) {
this.datas = t;
this.data = t.data;
};
e.prototype.onClick = function(t) {
var e = this;
switch (t.node.tag1) {
case 1:
c.MessageCenter.dispatch(h.EvName.ON_HOOK_BG_CLOSE);
p.FishingModel.getAutoHungData();
break;

case 2:
m.default.prefabs.load("skillsUI/BreakListShowUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.addComponent("BreakListShowUI").setData(e.data);
v.PopUpMgr.addPopUp(i, y.LayerMgr.popUpLayer, 1, !0);
});
break;

case 3:
var o = this.data[0].events;
c.MessageCenter.dispatch(h.EvName.ON_HOOK_BG_CLOSE);
if (o.hasOwnProperty("9")) {
p.FishingModel.getAutoHungData();
var i = r.getItem(o[9], "adventure_martial");
i && i.hasOwnProperty("parameter") && parseInt(i.parameter) > 0 && l.GSceneMgr.go2Scene(i.parameter, cc.v3(i.pox[0], i.pox[1]));
} else this.datas.wife ? p.FishingModel.getAutoHungData() : p.FishingModel.getAutoHungData() || m.default.prefabs.load("home/MainMenuUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("MainMenuUI").setData({
tag: 2,
tag1: 1
});
v.PopUpMgr.addPopUp(o, y.LayerMgr.popUpLayer);
});
}
};
e.prototype.setEvents = function(t) {
var e = t.events, o = "", i = 0;
if (e.hasOwnProperty("1")) {
o += "\n";
o += a.getText(586).replace(/\[1\]/, e[1]);
++i;
}
for (var s in e) if ("1" != s) {
0 != i && (o += "\n\n" + a.getText(626));
switch (s) {
case "2":
o += a.getText(587).replace(/\[1\]/, e[s]);
break;

case "3":
o += a.getText(588).replace(/\[1\]/, e[s]);
break;

case "4":
var n = r.getItem(e[s].id, "skill");
o += a.getText(589).replace(/\[1\]/, a.getText(n.Name)).replace(/\[2\]/, e[s].numLvs);
break;

case "5":
n = r.getItem(e[s].id, "skill");
o += a.getText(685).replace(/\[1\]/, a.getText(n.Name)).replace(/\[2\]/, e[s].numLvs);
break;

case "6":
o += a.getText(686).replace(/\[1\]/, e[s]);
break;

case "7":
var c = r.getItem(e[s], "npc");
o += a.getText(687).replace(/\[1\]/g, a.getText(c.NpcName));
break;

case "8":
var l = 2 == e[s].flag ? 688 : 689, p = "";
for (i = 0; i < e[s].items.length; ++i) {
var h = e[s].items[i], d = r.getItem(h.id, "item");
0 != i && (p += ",");
p += a.getText(d.Name) + "x" + h.num;
}
o += a.getText(l).replace(/\[1\]/, p);
break;

case "9":
var u = r.getItem(e[s], "adventure_martial");
u && u.hasOwnProperty("text") && (o += "\n" + a.getText(u.text));
break;

case "10":
var f = null;
switch (e[s].flag) {
case 0:
f = 5788;
break;

case 1:
f = 5790;
break;

case 2:
f = 5791;
break;

case 3:
f = 5792;
}
p = "", h = e[s].item, d = r.getItem(h.id, "item");
p = a.getText(d.Name);
o += a.getText(f).replace(/\[1\]/, p).replace(/\[2\]/, h.num);
break;

case "11":
h = e[s].item, d = r.getItem(h.id, "item"), p = a.getText(d.Name);
o += a.getText(5789).replace(/\[1\]/, p).replace(/\[2\]/, h.num);
}
++i;
}
if (e.hasOwnProperty("9")) {
this.btn.active = !1;
this.btn2.active = !0;
this.btn2.getComponentInChildren(cc.Label).string = a.getText("7481");
this.btn3.active = !0;
this.btn3.getComponentInChildren(cc.Label).string = a.getText("3079");
}
if (t.hasOwnProperty("cdSkill")) {
var m = 0;
for (var s in t.cdSkill) m = t.cdSkill[s] - g.TimeMgr.getSTimestamp();
var v = Math.floor(m / 864e5), y = Math.floor((m - 864e5 * v) / 36e5), I = Math.floor((m - 864e5 * v - 36e5 * y) / 6e4), b = a.getText(6045);
v > 0 && (b += v + a.getText(3784));
b += y + a.getText(3785);
o += "\n\n" + (b += I + a.getText(1414));
}
return "" === o ? o : a.getText(626) + o;
};
e.prototype.setDoubleEvents = function(t) {
var e = t.events, o = "", i = 0;
if (e.hasOwnProperty("1")) {
o += "\n";
o += a.getText(1230).replace(/\[1\]/, e[1]);
++i;
}
for (var s in e) if ("1" != s) {
0 != i && (o += "\n\n" + a.getText(626));
switch (s) {
case "2":
o += a.getText(1231).replace(/\[1\]/, e[s]);
break;

case "3":
o += a.getText(1232).replace(/\[1\]/, e[s]);
break;

case "4":
var n = r.getItem(e[s].id, "skill");
o += a.getText(1233).replace(/\[1\]/, a.getText(n.Name)).replace(/\[2\]/, e[s].numLvs);
break;

case "5":
n = r.getItem(e[s].id, "skill");
o += a.getText(1234).replace(/\[1\]/, a.getText(n.Name)).replace(/\[2\]/, e[s].numLvs);
break;

case "6":
o += a.getText(1235).replace(/\[1\]/, e[s]);
break;

case "7":
var c = r.getItem(e[s], "npc");
o += a.getText(1236).replace(/\[1\]/g, a.getText(c.NpcName));
break;

case "8":
var l = 2 == e[s].flag ? 1237 : 1238, p = "";
for (i = 0; i < e[s].items.length; ++i) {
var h = e[s].items[i], d = r.getItem(h.id, "item");
0 != i && (p += ",");
p += a.getText(d.Name) + "x" + h.num;
}
o += a.getText(l).replace(/\[1\]/, p);
break;

case "9":
var u = r.getItem(e[s], "adventure_martial");
u && u.hasOwnProperty("text") && (o += "\n" + a.getText(u.text));
break;

case "10":
var f = null;
switch (e[s].flag) {
case 0:
f = 5793;
break;

case 1:
f = 5795;
break;

case 2:
f = 5796;
break;

case 3:
f = 5797;
}
p = "", h = e[s].item, d = r.getItem(h.id, "item");
p = a.getText(d.Name);
o += a.getText(f).replace(/\[1\]/, p).replace(/\[2\]/, h.num);
break;

case "11":
h = e[s].item, d = r.getItem(h.id, "item"), p = a.getText(d.Name);
o += a.getText(5794).replace(/\[1\]/, p).replace(/\[2\]/, h.num);
}
++i;
}
if (e.hasOwnProperty("9")) {
this.btn.active = !1;
this.btn2.active = !0;
this.btn2.getComponentInChildren(cc.Label).string = a.getText("631");
this.changButtonTag(this.btn2, 1);
this.btn3.active = !0;
this.btn3.getComponentInChildren(cc.Label).string = a.getText("3079");
}
if (t.hasOwnProperty("cdSkill")) {
var m = 0;
for (var s in t.cdSkill) m = t.cdSkill[s] - g.TimeMgr.getSTimestamp();
var v = Math.floor(m / 864e5), y = Math.floor((m - 864e5 * v) / 36e5), I = Math.floor((m - 864e5 * v - 36e5 * y) / 6e4), b = a.getText(6045);
v > 0 && (b += v + a.getText(3784));
b += y + a.getText(3785);
o += "\n\n" + (b += I + a.getText(1414));
}
return "" === o ? o : a.getText(626) + o;
};
e.prototype.onHookBgUICallBack = function() {
c.MessageCenter.dispatch(h.EvName.ON_HOOK_BG_CLOSE);
p.FishingModel.getAutoHungData();
};
e.prototype.onBack = function() {
c.MessageCenter.dispatch(h.EvName.ON_HOOK_BG_UI_CALL_BACK, 1);
};
e.prototype.onClose = function() {
c.MessageCenter.dispatch(h.EvName.CHANGE_BGM);
v.PopUpMgr.removePopUp(this.node);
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
return n([ b ], e);
}(I.UIComponent);
o.BreakEndUI = C;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/GSceneMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/FishingModel": void 0,
"../../../../scripts/models/HangUpModel": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/UserModel": void 0,
"../../../../scripts/utils/EvName": void 0
} ],