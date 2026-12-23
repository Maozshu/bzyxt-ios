ShowTalentUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "61199OO8gJMhI2DLItal7Ux", "ShowTalentUI");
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
o.ShowTalentUI = void 0;
var r = t("../../../../scripts/utils/EvName"), a = t("../../../../scripts/net/HttpConst"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../../scripts/models/LoginModel"), p = t("../../../../scripts/core/events/MessageCenter"), h = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../../scripts/models/RoleOtherInfo"), g = t("../../../../scripts/mgrs/TimeMgr"), f = t("../../../../scripts/gui/uicomponents/Alert"), m = t("../../../../scripts/mgrs/BundleMgr"), v = t("../../../../scripts/gameconfigs/LangMgr"), y = t("../../../../scripts/gameconfigs/CFMgr"), I = t("../../../../scripts/utils/MadUtils"), b = t("../../../../scripts/models/TalkDataModel"), C = t("../../../../scripts/mgrs/LayerMgr"), _ = t("../../../../scripts/models/ChangeBirthModel"), M = t("../../../../scripts/models/WeiXinQQModel"), B = cc._decorator, N = B.ccclass, S = B.property, T = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.attrArray = [];
e.nameInput = null;
e.freeNode = null;
e.imageNode = null;
e.freeBtnLabel = null;
e.quickSprite = null;
e.sImg = null;
e.qImg = null;
e.isClosed = !1;
e.dressScript = null;
e._attributeValue = [ 40, 10, 10, 10, 10 ];
e._baseData = [ 0, 0, 0, 0, 0 ];
e.selectTag = null;
e.tweenCtr = null;
e.prefabName = "Login/ShowTalentUI";
return e;
}
e.prototype.addEventListeners = function() {
p.MessageCenter.on(a.HttpConst.USER_CHECK_NAME, this.onCheckName, this);
p.MessageCenter.on(r.EvName.CLOSE_TALENT_UI, this.onCloseTalent, this);
p.MessageCenter.on(r.EvName.STRING_CHANGE_EVENT, this.onChangeStringEvent, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(a.HttpConst.USER_CHECK_NAME, this.onCheckName, this);
p.MessageCenter.off(r.EvName.CLOSE_TALENT_UI, this.onCloseTalent, this);
p.MessageCenter.off(r.EvName.STRING_CHANGE_EVENT, this.onChangeStringEvent, this);
};
e.prototype.onChangeStringEvent = function(t, e) {
this.nameInput.string = e;
};
e.prototype.onCheckName = function(t, e) {
var o = e;
C.LayerMgr.popUpLayer = C.LayerMgr.popUpLayer1 = this.node.parent;
if (1 == o.eRet) {
0 == d.RoleBaseInfo.talentId && (d.RoleBaseInfo.talentId = 318);
l.loginModel.roleAttributeInit();
} else 3 == o.eRet ? f.default.show(v.getText("480")) : 99 == o.eRet ? f.default.show(v.getText("480")) : f.default.show(v.getText("427"));
};
e.prototype.onCloseTalent = function() {
h.PopUpMgr.removePopUp(this.node);
cc.log("关闭ShowTalentUI");
};
e.prototype.start = function() {
this.showUserPreview();
d.RoleBaseInfo.talentId = _.ChangeBirthModel.talentId;
this.freeNode.active = !1;
b.talkDataModel.reqTalkData(b.TalkDataEnum.Additional_Choice);
for (var t = 1; t < 5; t++) {
var e = this.freeNode.getChildByName("Add_" + t);
this.onTouchVaryBtn(e, t);
var o = this.freeNode.getChildByName("Sub_" + t);
this.onTouchVaryBtn(o, t + 4);
this.attrArray[t].string = String(this._attributeValue[t]);
}
this.attrArray[0].string = v.getText("325") + ":" + String(this._attributeValue[0]);
this.freeBtnLabel.string = v.getText(4568).replace(/\[1\]/, String(this._attributeValue[0]));
this.onQuickBtn(null, "0");
};
e.prototype.showUserPreview = function(t) {
void 0 === t && (t = 0);
var e = this;
if (this.isClosed) {
this.quickSprite.node.active = !0;
this.quickSprite.spriteFrame = 1 == t ? this.sImg : this.qImg;
} else {
this.quickSprite.node.active = !1;
var o = y.getCreateRole(d.RoleBaseInfo.appearId).Award[1];
this.dressScript ? this.dressScript.changePreviewFace(o, this._attributeValue[3]) : m.default.prefabs.load("home/RoleDressUI", cc.Prefab, function(t, i) {
var s = cc.instantiate(i);
s.active = !1;
e.dressScript = s.addComponent("RoleDressUI");
s.setPosition(-128, -108);
s.setScale(.8, .8);
e.imageNode.addChild(s);
var n = I.calAppearance(10, 0, o), r = {
bValue: I.calBody(0),
fValue: n,
equipments: {
1: 0,
2: 0,
3: 0,
4: 0,
5: 0,
6: 0,
7: 0
},
equips: {}
};
e.dressScript.setDressData(r, -1, 0);
s.active = !0;
});
}
};
e.prototype.onTouchVaryBtn = function(t, e) {
var o = this;
t.flag = e;
t.on(cc.Node.EventType.TOUCH_START, function(t) {
o.selectTag = t.currentTarget.flag;
u.RoleOtherInfo.curGameT = g.TimeMgr.getSTimestamp();
o.tweenCtr = cc.tween(o.node).delay(.1).call(function() {
o.selectTag < 5 ? o.onAddBtn(o.selectTag) : o.selectTag >= 5 && o.onSubBtn(o.selectTag - 4);
o.showUserPreview();
}).union().repeatForever().start();
}, this);
t.on(cc.Node.EventType.TOUCH_CANCEL, function() {
o.tweenCtr.stop();
});
t.on(cc.Node.EventType.TOUCH_END, function(t) {
o.tweenCtr.stop();
var e = g.TimeMgr.getSTimestamp(), i = u.RoleOtherInfo.curGameT + 210;
o.selectTag = t.currentTarget.flag;
e < i ? o.selectTag < 5 ? o.onAddBtn(o.selectTag) : o.selectTag >= 5 && o.onSubBtn(o.selectTag - 4) : cc.log("select paramdata wrong");
o.showUserPreview();
}, this);
};
e.prototype.onAddBtn = function(t) {
var e = t;
if (this._attributeValue[0] > 0) {
this._attributeValue[0] -= 1;
this._attributeValue[e] += 1;
this.attrArray[0].string = "自由属性点:" + String(this._attributeValue[0]);
this.attrArray[e].string = String(this._attributeValue[e]);
}
};
e.prototype.onSubBtn = function(t) {
var e = t;
if (this._attributeValue[e] > this._baseData[e]) {
this._attributeValue[0] += 1;
this._attributeValue[e] -= 1;
this.attrArray[0].string = "自由属性点:" + String(this._attributeValue[0]);
this.attrArray[e].string = String(this._attributeValue[e]);
}
};
e.prototype.onBackBtn = function() {
h.PopUpMgr.removePopUp(this.node);
m.default.prefabs.load("Login/SelectAppearanceUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
h.PopUpMgr.addPopUp(o, C.LayerMgr.topLayer, 0);
});
};
e.prototype.onQuickBtn = function(t, e) {
this.freeNode.active = !1;
this._attributeValue[0] = 0;
var o = [ 40, 20, 10, 10 ];
this.isClosed = !0;
if ("2" == e) o = [ 10, 50, 10, 10 ]; else if ("0" == e) {
this.isClosed = !1;
this._attributeValue[0] = 40;
o = [ 10, 10, 10, 10 ];
this.freeNode.active = !0;
}
this._attributeValue[1] = o[0];
this._attributeValue[2] = o[1];
this._attributeValue[3] = o[2];
this._attributeValue[4] = o[3];
this.addOtherBaseNum();
for (var i = 0; i < this._attributeValue.length; i++) this._baseData[i] = this._attributeValue[i];
this.showUserPreview(parseInt(e));
this.attrArray[0].string = "自由属性点:" + String(this._attributeValue[0]);
for (i = 1; i <= 4; i++) this.attrArray[i].string = String(this._attributeValue[i]);
};
e.prototype.addOtherBaseNum = function() {
switch (_.ChangeBirthModel.talentId) {
case 314:
this._attributeValue[1] += 10;
break;

case 315:
this._attributeValue[2] += 10;
break;

case 316:
this._attributeValue[3] += 10;
break;

case 317:
this._attributeValue[4] += 10;
}
};
e.prototype.enterClickBtn = function() {
var t = this.nameInput.string;
if (t.length > 6) {
t = t.slice(0, 6);
this.nameInput.string = t;
f.default.show(v.getText(752));
} else if (this._attributeValue[0] > 0) f.default.show(v.getText(4571)); else {
C.LayerMgr.popUpLayer = C.LayerMgr.popUpLayer1 = this.node.parent;
!/^[\u4E00-\u9FA50-9a-zA-Z]+$/.test(t) || t.length > 6 ? f.default.show(v.getText("752")) : u.RoleOtherInfo.hasAllBadWords(t) ? f.default.show(v.getText("480")) : 0 == t.length ? f.default.show(v.getText("426")) : (M.WeiXinQQModel.isWeiXinGame() && M.WeiXinQQModel.checkContent(t), 
l.loginModel.checkName(a.HttpConst.USER_CHECK_NAME, {
userName: t
}, this._attributeValue));
}
};
e.prototype.onTipBtn = function() {
C.LayerMgr.popUpLayer = C.LayerMgr.popUpLayer1 = this.node.parent;
f.default.show(v.getText(7152));
};
e.prototype.onRandomNameBtn = function() {
var t = y.getTable("RandomName"), e = [], o = [], i = [];
for (var s in t) {
var n = t[s];
e.push(n.surname);
o.push(n.man);
i.push(n.woman);
}
var r = Math.floor(Math.random() * e.length), a = 0;
a = 0 == d.RoleBaseInfo.sexId ? o[Math.floor(Math.random() * o.length)] : i[Math.floor(Math.random() * i.length)];
var c = v.getText(e[r]) + v.getText(a);
this.nameInput.string = c;
};
e.prototype.editBoxEditingDidEnd = function() {};
e.prototype.editBoxTextChanged = function() {};
e.prototype.onMaskTouch = function(t) {
t.stopPropagation();
};
n([ S([ cc.Label ]) ], e.prototype, "attrArray", void 0);
n([ S(cc.EditBox) ], e.prototype, "nameInput", void 0);
n([ S(cc.Node) ], e.prototype, "freeNode", void 0);
n([ S(cc.Node) ], e.prototype, "imageNode", void 0);
n([ S(cc.Label) ], e.prototype, "freeBtnLabel", void 0);
n([ S(cc.Sprite) ], e.prototype, "quickSprite", void 0);
n([ S(cc.SpriteFrame) ], e.prototype, "sImg", void 0);
n([ S(cc.SpriteFrame) ], e.prototype, "qImg", void 0);
return n([ N ], e);
}(c.UIComponent);
o.ShowTalentUI = T;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/ChangeBirthModel": void 0,
"../../../../scripts/models/LoginModel": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/TalkDataModel": void 0,
"../../../../scripts/models/WeiXinQQModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/net/HttpConst": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../../scripts/utils/MadUtils": void 0
} ],