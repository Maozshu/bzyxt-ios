ViewPage: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3631cZNtphAz4tUHEFkv0lZ", "ViewPage");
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
var r = t("../../../scripts/gui/uicomponents/Alert"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/mgrs/LayerMgr"), u = t("../../../scripts/core/events/MessageCenter"), d = t("../../../scripts/utils/EvName"), g = t("../../../scripts/gameconfigs/CFMgr"), m = t("../../../scripts/models/InventoryModel"), f = t("../../../scripts/models/PackageModel"), y = t("../../../scripts/utils/EqUtils"), v = t("../../../scripts/battlesystem/SkillTypes"), _ = t("../../../scripts/battlesystem/utils/WeaponTypes"), M = t("../../../scripts2/ui/teamSystem/CheckOtherDressUI"), C = t("../../../scripts/models/RoleOtherInfo"), I = t("../../mgrs3/WuLinAssemblyMgr"), b = t("../../../scripts/mgrs/TimeMgr"), N = cc._decorator, T = N.ccclass, R = (N.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.timeTip = null;
e.roleDress = null;
e.adjustBtn = null;
e.nameLabel = null;
e.countDown = null;
e.strsLayout = null;
e.itemTemplate = null;
e.tipNode = null;
e.dressSc = null;
e.curStateData = null;
e.temp = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.timeTip = this.getPathByNode("title/timeTip").getComponent(cc.Label);
this.roleDress = this.getPathByNode("RoleDressUI");
this.adjustBtn = this.getPathByNode("adjustBtn");
this.nameLabel = this.getPathByNode("strsLayout/name");
this.countDown = this.getPathByNode("adjustBtn/countDown").getComponent(cc.Label);
this.itemTemplate = this.getPathByNode("des");
this.strsLayout = this.getPathByNode("strsLayout");
this.tipNode = this.getPathByNode("tipLabel");
this.curStateData = I.WuLinAssemblyMgr.getCurStateData();
var e = this.canAdjust();
this.adjustBtn.active = e;
this.addButtonListen(this.adjustBtn, this, this.onAdjustBtn);
var o = I.WuLinAssemblyMgr.getSTimestamp();
this.tipNode.active = !e && o < 1e3 * this.curStateData.OpMatchttime - 1e3 * g.getConstByID(379);
this.onJoinWulinPkServer();
var i = new Date(1e3 * this.curStateData.OpMatchttime), s = i.getHours(), n = i.getMinutes(), r = (s > 9 ? "" : "0") + s, a = (n > 9 ? "" : "0") + n;
this.timeTip.string = c.getText(8974) + (i.getMonth() + 1) + c.getText(3610) + i.getDate() + c.getText(3611) + "  " + r + ":" + a;
};
e.prototype.addEventListeners = function() {
u.MessageCenter.on(d.EvName.GET_ADJUST_DATA_EVENT, this.onGetAdjustData, this);
u.MessageCenter.on(d.EvName.ASSEMBLY_ADJUST_SUCCESS, this.onAdjustSuccess, this);
u.MessageCenter.on(d.EvName.JOIN_WULIN_PK_EVENT, this.onJoinWulinPkServer, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(d.EvName.GET_ADJUST_DATA_EVENT, this.onGetAdjustData, this);
u.MessageCenter.off(d.EvName.ASSEMBLY_ADJUST_SUCCESS, this.onAdjustSuccess, this);
u.MessageCenter.off(d.EvName.JOIN_WULIN_PK_EVENT, this.onJoinWulinPkServer, this);
};
e.prototype.start = function() {
I.WuLinAssemblyMgr.reqGetAdjustData();
};
e.prototype.update = function() {
var t = I.WuLinAssemblyMgr.getSTimestamp();
if (this.curStateData && this.canAdjust()) {
var e = Math.floor((1e3 * this.curStateData.OpMatchttime - t) / 1e3);
if (e == this.temp) return;
this.temp = e;
var o = c.getText(3523), i = Math.floor(e / 3600), s = Math.floor(e % 3600 / 60), n = e % 60;
o += (i > 9 ? "" : "0") + i + ":" + (s > 9 ? "" : "0") + s + ":" + (n > 9 ? "" : "0") + n;
this.countDown.string = o;
} else this.countDown.node.active && (this.countDown.node.active = !1);
};
e.prototype.onTipBtn = function() {
r.default.show(c.getText("淘汰赛提示文本来一个"));
};
e.prototype.onAdjustBtn = function() {
var t = this.canAdjust();
this.adjustBtn.active = t;
this.tipNode.active = !t;
t ? p.default.wulinBundle.load("arenaMatchUI/AdjustBgUI", cc.Prefab, function(t, e) {
if (t) cc.log(t); else {
var o = cc.instantiate(e);
o.addComponent("AdjustBgUI");
l.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer);
}
}) : r.default.show(c.getText(9130));
};
e.prototype.canAdjust = function() {
var t = I.WuLinAssemblyMgr.getSTimestamp(), e = 1e3 * this.curStateData.OpMatchttime, o = b.TimeMgr.getSTByDate(), i = new Date(e + (o - t)), s = e - 1e3 * (3600 * i.getHours() + 60 * i.getMinutes() + i.getSeconds());
return 1 != I.WuLinAssemblyMgr.matchType || this.curStateData.MatchType > 2 && t > s && t < e - 1e3 * g.getConstByID(379);
};
e.prototype.onGetAdjustData = function() {
this.updateDesLabel();
};
e.prototype.updateDesLabel = function() {
var t = this, e = "", o = [], i = I.WuLinAssemblyMgr.curSkills, s = I.WuLinAssemblyMgr.curEquips;
this.dressSc = this.roleDress.addComponent(M.CheckOtherDressUI);
var n, r = JSON.parse(I.WuLinAssemblyMgr.getLookFaceStr(!1));
s[1] && (n = m.InventoryModel.getEquipmentInfo(s[1]));
r.roleEquipId = n ? n.itemID : 0;
this.dressSc.setDressData(r);
var a = [ 68, 63, 62, 64, 65, 66, 67 ], p = v.FIST;
for (var l in s) if (!(parseInt(l) - 1 >= a.length)) {
var h = c.getText(a[parseInt(l) - 1]) + ": ";
if (s[l]) {
var u = m.InventoryModel.getEquipmentInfo(s[l]), d = g.getItem(u.itemID, "item");
u && d.EquipType == l && (h += f.PackageModel.getEquipOrItemName(y.EqUtils.equipChangeNormalEq(s[l], u)));
if (1 == parseInt(l)) switch (d.WeaponType) {
case _.SWORD:
p = v.SWORD;
break;

case _.BLADE:
p = v.BLADE;
break;

case _.STICK:
p = v.STICK;
break;

case _.WHIP:
p = v.WHIP;
break;

case _.HIDDEN_WEAPON:
p = v.HIDDEN_WEAPON;
break;

default:
p = v.FIST;
}
} else h += c.getText(363);
o.push(h);
}
var C = g.getItem(i[v.FIST], "skill");
e = c.getText(16) + ": " + c.getText(C.Name) + "\r\n\r\n" + e;
o.unshift(c.getText(16) + ": " + c.getText(C.Name));
var b = {
5: 396,
6: 398,
7: 397,
8: 399,
9: 400
};
if (p != v.FIST && b.hasOwnProperty(p)) {
C = g.getItem(i[p], "skill");
e = c.getText(b[p]) + ": " + c.getText(C.Name) + "\r\n\r\n" + e;
o.unshift(c.getText(b[p]) + ": " + c.getText(C.Name));
}
C = g.getItem(i[v.NEIGONG], "skill");
e = c.getText(19) + ": " + c.getText(C.Name) + "\r\n\r\n" + e;
o.unshift(c.getText(19) + ": " + c.getText(C.Name));
C = g.getItem(i[v.QINGONG], "skill");
e = c.getText(18) + ": " + c.getText(C.Name) + "\r\n\r\n" + e;
o.unshift(c.getText(18) + ": " + c.getText(C.Name));
this.nameLabel.removeFromParent(!1);
this.strsLayout.destroyAllChildren();
this.strsLayout.addChild(this.nameLabel);
o.forEach(function(e) {
var o = cc.instantiate(t.itemTemplate);
o.x = 0;
var i = o.getChildByName("strItem");
i.active = !0;
i.getComponent(cc.Label).string = e;
t.strsLayout.addChild(o);
});
this.strsLayout.getComponent(cc.Layout).updateLayout();
this.adjustBtn.y = this.strsLayout.y - this.strsLayout.height / 2 - this.adjustBtn.height / 2 - 10;
};
e.prototype.onAdjustSuccess = function() {
this.updateDesLabel();
};
e.prototype.onJoinWulinPkServer = function() {
var t = I.WuLinAssemblyMgr.getSignData();
t.roleName && (this.nameLabel.getComponent(cc.Label).string = C.RoleOtherInfo.changeInputWordStr(t.roleName));
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
p.default.wulinBundle.release("arenaMatchUI/ViewPage", cc.Prefab);
};
return n([ T ], e);
}(a.UIComponent));
o.default = R;
cc._RF.pop();
}, {
"../../../scripts/battlesystem/SkillTypes": void 0,
"../../../scripts/battlesystem/utils/WeaponTypes": void 0,
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts2/ui/teamSystem/CheckOtherDressUI": void 0,
"../../mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr"
} ],