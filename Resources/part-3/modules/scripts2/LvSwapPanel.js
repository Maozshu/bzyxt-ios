LvSwapPanel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "32995xi2idHS6FuF7sXDkmb", "LvSwapPanel");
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
o.LvSwapPanel = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/battlesystem/SkillTypes"), p = t("../../../../scripts/models/SkillTable"), h = t("../../../../scripts/gui/uicomponents/Alert"), d = t("../../../../scripts/models/InventoryDB"), u = t("../../../../scripts/models/SkillModel"), g = t("../../../../scripts/models/RebirthModel"), f = t("../../../../scripts/mgrs/TimeMgr"), m = t("../../../../scripts/core/events/MessageCenter"), v = t("../../../../scripts/utils/EvName"), y = t("../../../../scripts/net/HttpConst"), I = t("../../../../scripts/net/NetMgr"), b = t("../../../../scripts/models/vos/RoleBaseInfo"), C = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), _ = cc._decorator, M = _.ccclass, B = _.property, N = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemTemplate = null;
e.content1 = null;
e.content2 = null;
e.skill1 = null;
e.skill2 = null;
e.toLv1 = null;
e.toLv2 = null;
e.Lv1Txt = null;
e.Lv2Txt = null;
e.itemNum = null;
e.checkTime = null;
e.list1 = [];
e.list2 = [];
e.sList1 = [];
e.sList2 = [];
e.skillID1 = 0;
e.skillID2 = 0;
e.lv1 = 0;
e.lv2 = 0;
e.lv1F = 0;
e.lv2F = 0;
e.lightCD = 0;
e.skill1Lv = 0;
e.skill2Lv = 0;
e.baseCD = 0;
e.externalCD = 0;
e.skillType = -1;
e.arrUnionL = [];
e.arrUnionR = [];
e.overLevel = !0;
e.itemID = 0;
e.freeToSwap = !1;
e._curIndex1 = -1;
e._curIndex2 = -1;
e.idx_1 = 0;
e.idx_2 = 0;
e.arr_1 = [];
e.arr_2 = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemTemplate.removeFromParent(!1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
};
e.prototype.start = function() {
var t = this.skillHelper.getAllConvertableSkills();
t.sort(function(t, e) {
return t.lv < e.lv ? 1 : t.lv > e.lv ? -1 : 0;
});
this.arrUnionL = this.sortItems(t);
var e = this.skillHelper.getAllSwapableSkills();
e.sort(function(t, e) {
return t.lv < e.lv ? -1 : t.lv > e.lv ? 1 : 0;
});
this.arrUnionR = this.sortItems(e);
this.skill1.string = "";
this.Lv1Txt.string = "";
this.toLv1.string = "";
this.skill2.string = "";
this.Lv2Txt.string = "";
this.toLv2.string = "";
this.itemID = c.getConstByID("176");
this.itemNum.string = "1/" + d.InventoryDB.getItemQuantity(this.itemID);
this.onChangeType(null, "0");
I.NetMgr.http.sendRequest(y.HttpConst.GET_SKILL_CHANGE, {
roleID: b.RoleBaseInfo.roleID
});
m.MessageCenter.dispatch(v.EvName.HIDE_MAIN_MENU, !0);
};
e.prototype.onConvertBtn = function() {
var t = [ this.externalCD, this.baseCD, this.lightCD ][this.skillType] - f.TimeMgr.getSTimestamp();
if (t > 0) {
var e = Math.floor(t / 864e5), o = Math.floor((t - 864e5 * e) / 36e5), i = Math.floor((t - 864e5 * e - 36e5 * o) / 6e4), s = Math.floor((t - 864e5 * e - 36e5 * o - 6e4 * i) / 1e3);
h.default.show(a.getText([ 6155, 6154, 6156 ][this.skillType]).replace(/\[1\]/, e).replace(/\[2\]/, o).replace(/\[3\]/, i).replace(/\[4\]/, s));
} else if (0 != this.skillID1 && 0 != this.skillID2) if (this.overLevel) h.default.show(a.getText(6046)); else {
var n = p.SkillTable.getSkillLevel(this.skillID1), r = c.getItem(this.skillID1, "skill"), l = c.getItem(this.skillID2, "skill"), d = g.RebirthModel.calculatePowerValue(this.skillID1, this.lv1F) + g.RebirthModel.calculatePowerValue(this.skillID2, this.lv2F), m = g.RebirthModel.calculatePowerValue(this.skillID1, this.lv1) + g.RebirthModel.calculatePowerValue(this.skillID2, this.lv2), v = a.getText(this.freeToSwap ? 5978 : 4421).replace(/\[1\]/, "Lv" + n).replace(/\[2\]/, a.getText(r.Name)).replace(/\[3\]/, a.getText(l.Name)).replace(/\[4\]/, this.toLv2.string);
1 == this.skillType ? v += a.getText(6149) : m < d && (v += a.getText(6150));
var y = this;
h.default.show(v, [ {
flag: 0,
name: a.getText("332")
}, {
flag: 1,
name: a.getText("333")
} ], function(t) {
0 == t && u.SkillModel.reqSwapSkills(y.skillID1, y.skillID2, y.skillType);
});
} else h.default.show(a.getText(5977));
};
e.prototype.addEventListeners = function() {
m.MessageCenter.on(v.EvName.ON_SWAP_SKILLS, this.onSwapSkills, this);
m.MessageCenter.on(y.HttpConst.GET_SKILL_CHANGE, this.onGetSkillChange, this);
m.MessageCenter.on(v.EvName.REFRESH_SWAP_CD, this.onRefreshSwapCD, this);
};
e.prototype.removeEventListeners = function() {
m.MessageCenter.off(v.EvName.ON_SWAP_SKILLS, this.onSwapSkills, this);
m.MessageCenter.off(y.HttpConst.GET_SKILL_CHANGE, this.onGetSkillChange, this);
m.MessageCenter.off(v.EvName.REFRESH_SWAP_CD, this.onRefreshSwapCD, this);
};
e.prototype.onSwapSkills = function(t, e) {
if (e.changeFreeCD) {
var o = c.getConstByID(239), i = e.changeFreeCD + 864e5 * o - e.serverTime;
this.checkTime.string = a.getText(5956).replace(/\[1\]/, Math.ceil(i / 864e5));
this.freeToSwap = !1;
}
h.default.show(a.getText(4422));
for (var s = this.list1, n = 0, r = s.length - 1; r >= 0; --r) if ((l = s[r]).id == this.skillID1 || l.id == this.skillID2) {
++n;
l.lv = p.SkillTable.getSkillLevel(l.id);
l.on = !1;
l.disabled = l.lv <= 1;
this.changeItem(r, l, this.sList1);
if (n >= 2) break;
}
n = 0;
for (r = (s = this.list2).length - 1; r >= 0; --r) {
var l;
if ((l = s[r]).id == this.skillID2 || l.id == this.skillID1) {
l.lv = p.SkillTable.getSkillLevel(l.id);
l.on = !1;
l.disabled = !1;
this.changeItem(r, l, this.sList2);
if (n >= 2) break;
}
}
this.skillID2 = 0;
this.skillID1 = 0;
this.skill1.string = "";
this.Lv1Txt.string = "";
this.toLv1.string = "";
this.skill2.string = "";
this.Lv2Txt.string = "";
this.toLv2.string = "";
this.itemNum.string = "1/" + d.InventoryDB.getItemQuantity(this.itemID);
var u = e.changeCD;
switch (this.skillType) {
case 1:
this.baseCD = u + 864e5 * c.getConstByID(240);
break;

case 0:
this.externalCD = u + 864e5 * c.getConstByID(252);
break;

case 2:
this.lightCD = u + 864e5 * c.getConstByID(253);
}
};
e.prototype.onGetSkillChange = function(t, e) {
if (1 == e.eRet) {
if (0 == e.changeFreeCD) {
this.checkTime.string = a.getText(5957);
this.freeToSwap = !0;
} else {
var o = c.getConstByID(239), i = Math.ceil((e.changeFreeCD + 864e5 * o - e.serverTime) / 864e5);
this.checkTime.string = i <= 0 ? a.getText(5957) : a.getText(5956).replace(/\[1\]/, i);
}
this.baseCD = e.changeBaseCD + 864e5 * c.getConstByID(240);
this.lightCD = e.changeLightCD + 864e5 * c.getConstByID(253);
this.externalCD = e.changeCD + 864e5 * c.getConstByID(252);
}
};
e.prototype.onRefreshSwapCD = function(t, e) {
switch (this.skillType) {
case 1:
this.baseCD = e + 864e5 * c.getConstByID(240);
break;

case 0:
this.externalCD = e + 864e5 * c.getConstByID(252);
break;

case 2:
this.lightCD = e + 864e5 * c.getConstByID(253);
}
};
e.prototype.sortItems = function(t) {
for (var e = [], o = [], i = [], s = [], n = 0; n < t.length; n++) {
var r = c.getItem(t[n].id, "skill");
1113 == r.ID || (1 == r.Type1 ? e.push(t[n]) : r.Type == l.QINGONG ? i.push(t[n]) : r.Type == l.NEIGONG ? s.push(t[n]) : r.Type >= l.FIST && r.Type <= l.HIDDEN_WEAPON && o.push(t[n]));
}
return [ e, o, i, s ];
};
e.prototype.onUpperSelected = function(t, e) {
var o = parseInt(e), i = t.target.getParent();
this.onSelectionChanged1(i, o);
this._curIndex1 = o;
};
e.prototype.onNetherSelected = function(t, e) {
var o = parseInt(e), i = t.target.getParent();
this.onSelectionChanged2(i, o);
this._curIndex2 = o;
};
e.prototype.onChangeType = function(t, e) {
var o = parseInt(e);
this.skillType = [ 1, 0, 2, 3 ][o];
for (var i = 0; i < this.arrUnionL[o].length; i++) {
(s = this.arrUnionL[o][i]).on = !1;
s.lv > 1 && (s.disabled = !1);
}
for (i = 0; i < this.arrUnionR[o].length; i++) {
var s;
(s = this.arrUnionR[o][i]).on = !1;
s.lv > 1 && (s.disabled = !1);
}
this.list1 = this.arrUnionL[o];
this.list2 = this.arrUnionR[o];
this.sList1 = [];
this.sList2 = [];
this.arr_1 = this.arrUnionL[o];
this.arr_2 = this.arrUnionR[o];
this.idx_1 = 0;
this.idx_2 = 0;
this.content1.removeAllChildren();
this.content2.removeAllChildren();
this.skill1.string = "";
this.Lv1Txt.string = "";
this.toLv1.string = "";
this.skill2.string = "";
this.Lv2Txt.string = "";
this.toLv2.string = "";
this.skillID1 = 0;
this.skillID2 = 0;
};
e.prototype.onSelectionChanged1 = function(t, e) {
var o = this.list1[e];
if (!o.disabled) {
this.itemSelected(this.sList1, this.list1, e);
var i = c.getItem(o.id, "skill");
this.skill1.string = a.getText(i.Name);
this.Lv1Txt.string = "Lv" + o.lv;
this.lv1F = o.lv;
this.skillID1 = o.id;
this.skill1Lv = o.lv;
this.updateLv();
for (var s = this.list2, n = 0; n < s.length; ++n) if ((r = s[n]).disabled) {
r.disabled = !1;
this.changeItem(n, r, this.sList2);
}
for (n = 0; n < s.length; ++n) {
var r;
if ((r = s[n]).id == o.id) {
r.disabled = !0;
this.changeItem(n, r, this.sList2);
break;
}
}
}
};
e.prototype.onSelectionChanged2 = function(t, e) {
var o = this.list2[e];
if (!o.disabled) {
this.itemSelected(this.sList2, this.list2, e);
var i = c.getItem(o.id, "skill");
this.skill2.string = a.getText(i.Name);
this.Lv2Txt.string = "Lv" + o.lv;
this.lv2F = o.lv;
this.skillID2 = o.id;
this.skill2Lv = o.lv;
this.updateLv();
for (var s = this.list1, n = 0; n < s.length; ++n) if ((r = s[n]).disabled && r.lv > 1) {
r.disabled = !1;
this.changeItem(n, r, this.sList1);
}
for (n = 0; n < s.length; ++n) {
var r;
if ((r = s[n]).id == o.id) {
r.disabled = !0;
this.changeItem(n, r, this.sList1);
break;
}
}
}
};
e.prototype.updateLv = function() {
if (this.skillID1 > 0 && this.skillID2 > 0) {
var t = this.getTotalPgr(this.skillID1), e = this.getTotalPgr(this.skillID2);
this.lv1 = this.getNewLv4Skill(this.skillID1, e);
this.lv2 = this.getNewLv4Skill(this.skillID2, t);
if (this.lv1 < 999 && this.lv2 < 999) {
this.toLv1.string = "Lv" + this.lv1;
this.toLv2.string = "Lv" + this.lv2;
this.overLevel = !1;
} else {
this.overLevel = !0;
h.default.show(a.getText(6046));
}
}
};
e.prototype.getTotalPgr = function(t) {
for (var e = p.SkillTable.getSkillItem(t), o = e.lv, i = 0, s = c.getItem(t, "skill"), n = p.SkillTable.getQualitySkillCoefficient(s, t), r = 1; r < o; ++r) {
var a = c.getSkillLvData(r);
a && (i += Math.floor(a.SkillPotential * n));
}
return i + e.pgr;
};
e.prototype.getNewLv4Skill = function(t, e) {
for (var o = 1, i = c.getItem(t, "skill"), s = p.SkillTable.getQualitySkillCoefficient(i, t); e > 0; ) {
var n = c.getSkillLvData(o);
if (!n) break;
var r = Math.floor(n.SkillPotential * s);
if (e < r) break;
++o;
e -= r;
}
return o;
};
e.prototype.itemSelected = function(t, e, o) {
for (var i = e.length - 1; i >= 0; --i) {
var s = e[i];
if (1 == s.on) {
s.on = !1;
this.changeItem(i, s, t);
break;
}
}
var n = e[o];
n.on = !0;
this.changeItem(o, n, t);
};
e.prototype.update = function() {
if (this.idx_1 < this.arr_1.length) {
(e = (t = cc.instantiate(this.itemTemplate)).getComponent("SwapSkIR")).setData(this.arr_1[this.idx_1]);
e.setTag(this.idx_1, 0);
this.sList1.push(e);
this.content1.addChild(t);
this.idx_1++;
}
if (this.idx_2 < this.arr_2.length) {
var t, e;
(e = (t = cc.instantiate(this.itemTemplate)).getComponent("SwapSkIR")).setData(this.arr_2[this.idx_2]);
e.setTag(this.idx_2, 1);
this.sList2.push(e);
this.content2.addChild(t);
this.idx_2++;
}
};
e.prototype.changeItem = function(t, e, o) {
o[t] && o[t].setData(e);
};
e.prototype.onBackBtn = function() {
m.MessageCenter.dispatch(v.EvName.HIDE_MAIN_MENU, !1);
C.PopUpMgr.removePopUp(this.node);
};
e.prototype.onTipBtn = function() {
h.default.show(a.getText(4688));
};
n([ B(cc.Node) ], e.prototype, "itemTemplate", void 0);
n([ B(cc.Node) ], e.prototype, "content1", void 0);
n([ B(cc.Node) ], e.prototype, "content2", void 0);
n([ B(cc.Label) ], e.prototype, "skill1", void 0);
n([ B(cc.Label) ], e.prototype, "skill2", void 0);
n([ B(cc.Label) ], e.prototype, "toLv1", void 0);
n([ B(cc.Label) ], e.prototype, "toLv2", void 0);
n([ B(cc.Label) ], e.prototype, "Lv1Txt", void 0);
n([ B(cc.Label) ], e.prototype, "Lv2Txt", void 0);
n([ B(cc.Label) ], e.prototype, "itemNum", void 0);
n([ B(cc.Label) ], e.prototype, "checkTime", void 0);
return n([ M ], e);
}(r.UIComponent);
o.LvSwapPanel = N;
cc._RF.pop();
}, {
"../../../../scripts/battlesystem/SkillTypes": void 0,
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/InventoryDB": void 0,
"../../../../scripts/models/RebirthModel": void 0,
"../../../../scripts/models/SkillModel": void 0,
"../../../../scripts/models/SkillTable": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/net/HttpConst": void 0,
"../../../../scripts/net/NetMgr": void 0,
"../../../../scripts/utils/EvName": void 0
} ],