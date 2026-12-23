ItemQuickUseModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7efe0OF03hOdqaQ/8zspZNZ", "ItemQuickUseModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ItemQuickUseModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("./vos/RoleBaseInfo"), r = t("./TowerModel"), a = t("../core/events/MessageCenter"), s = t("../utils/EvName"), l = t("../mgrs/BattleMgr"), c = function() {
function t() {}
t.prototype.getQuickUseItem = function(t) {
var e = {
0: [ 2, 6 ],
1: [ 3 ],
2: [ 24 ],
3: [ 23, 25, 33 ]
}, o = [], a = n.RoleBaseInfo.type2Items[2];
this.getCurQuickUseItems();
for (var s in a) {
var c = i.getItem(s, "item");
if (e[t].indexOf(parseInt(c.Effect)) >= 0 && (0 == c.combat_type || c.combat_type == l.BattleMgr.mode + 1) && a[s] > 0) {
var p = {
id: parseInt(s),
num: a[s],
Effect: c.Effect,
cd: 0,
Data1: c.Data1
};
o.push(p);
}
}
var h = r.TowerModel.getTowerUseItems();
for (var u in h) {
c = i.getItem(u, "item");
if (e[t].indexOf(parseInt(c.Effect)) >= 0 && h[u].numbers > 0) {
p = {
id: parseInt(u),
num: h[u].numbers,
cd: 0,
Effect: c.Effect,
Data1: c.Data1
};
o.push(p);
}
}
0 == t ? o.sort(function(t, e) {
return t.Effect > e.Effect ? 1 : t.Effect < e.Effect ? -1 : t.id < e.id ? 1 : t.id > e.id ? -1 : 0;
}) : 1 == t ? o.sort(function(t, e) {
return parseInt(e.Data1) - parseInt(t.Data1);
}) : 3 == t && o.sort(function(t, e) {
return parseInt(t.Effect) - parseInt(e.Effect);
});
return o;
};
t.prototype.addQuickUseItem = function(t) {
var e = n.RoleBaseInfo.roleID, o = [];
if (cc.sys.localStorage.getItem(e + "$%#quickItem&*@")) {
var i = cc.sys.localStorage.getItem(e + "$%#quickItem&*@");
o = JSON.parse(i);
}
o.push(t);
var r = JSON.stringify(o);
cc.sys.localStorage.setItem(e + "$%#quickItem&*@", r);
a.MessageCenter.dispatch(s.EvName.REMOVE_QUICK_USE_ITEM_EVENT, {});
a.MessageCenter.dispatch(s.EvName.UPDATE_QUICK_USE_ITEM_EVENT, {});
};
t.prototype.removeQuickUseItem = function(t) {
var e = n.RoleBaseInfo.roleID, o = [];
if (cc.sys.localStorage.getItem(e + "$%#quickItem&*@")) {
var i = cc.sys.localStorage.getItem(e + "$%#quickItem&*@");
t < (o = JSON.parse(i)).length && o.splice(t, 1);
}
var r = JSON.stringify(o);
cc.sys.localStorage.setItem(e + "$%#quickItem&*@", r);
a.MessageCenter.dispatch(s.EvName.UPDATE_QUICK_USE_ITEM_EVENT, {});
};
t.prototype.getSetQuickItems = function() {
var t = [], e = n.RoleBaseInfo.roleID, o = [];
if (cc.sys.localStorage.getItem(e + "$%#quickItem&*@")) {
var i = cc.sys.localStorage.getItem(e + "$%#quickItem&*@");
o = JSON.parse(i);
for (var r = 0; r < o.length; r++) this.itemsGetAllNum(parseInt(o[r])) && t.push({
id: o[r],
rank: t.length + 1,
on: !1
});
}
return t;
};
t.prototype.getCurQuickUseItems = function() {
var t = [], e = n.RoleBaseInfo.roleID;
if (cc.sys.localStorage.getItem(e + "$%#quickItem&*@")) for (var o = cc.sys.localStorage.getItem(e + "$%#quickItem&*@"), i = JSON.parse(o), r = 0; r < i.length; r++) this.itemsGetAllNum(parseInt(i[r])) && t.push(i[r]);
return t;
};
t.prototype.fightUseItems = function(t) {
for (var e = [], o = n.RoleBaseInfo.type2Items[2], r = this.getCurQuickUseItems(), a = 0; a < r.length; a++) {
var s = i.getItem(r[a], "item");
if ((0 == s.combat_type || s.combat_type == l.BattleMgr.mode + 1) && o[r[a]] > 0) {
var c = {
id: parseInt(r[a]),
num: o[r[a]],
cd: t.getItemCD(r[a]),
avail: !0
};
e.push(c);
}
}
e.sort(function(t, e) {
return t.cd > 0 ? 1 : e.cd > 0 ? -1 : 0;
});
return e;
};
t.prototype.langHFightUseItems = function(t) {
for (var e = [], o = this.getCurQuickUseItems(), n = 0; n < o.length; n++) {
var r = i.getItem(o[n], "item");
if (0 == r.combat_type || r.combat_type == l.BattleMgr.mode + 1) {
var a = this.itemsGetAllNum(o[n]);
if (a > 0) {
var s = {
id: parseInt(o[n]),
num: a,
cd: t.getItemCD(o[n]),
avail: !0
};
e.push(s);
}
}
}
e.sort(function(t, e) {
return t.cd > 0 ? 1 : e.cd > 0 ? -1 : 0;
});
return e;
};
t.prototype.itemsGetAllNum = function(t) {
var e = n.RoleBaseInfo.getItemNum(t);
if (0 == e) {
var o = r.TowerModel.getTowerUseItems();
o.hasOwnProperty(t) && (e = o[t].numbers);
}
return e;
};
return t;
}();
o.ItemQuickUseModel = new c();
cc._RF.pop();
}, {
"../core/events/MessageCenter": "MessageCenter",
"../gameconfigs/CFMgr": "CFMgr",
"../mgrs/BattleMgr": "BattleMgr",
"../utils/EvName": "EvName",
"./TowerModel": "TowerModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],