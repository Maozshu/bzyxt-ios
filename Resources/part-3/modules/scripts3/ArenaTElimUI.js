ArenaTElimUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "af5c1wJ7UdJkri0P1xx/aeK", "ArenaTElimUI");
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
var r = t("../arenaMatchUI/ArenaPage_3"), a = t("../../model3/ArenaTeamModel"), c = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/mgrs/LayerMgr"), h = cc._decorator, u = h.ccclass, d = (h.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.doubleNames = [];
e.names = [];
e.strs = [ "battle_id", "TeamARoles", "TeamBRoles", "rank_a", "rank_b", "team_name_a", "team_name_b", "room_id", "round_count", "status", "team_id_a", "team_id_b", "winner_team_id" ];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = [], o = [], i = 1; i < 4; i++) {
this.names.push(this.getPathByNode("finalMatch/winner/p" + i + "/name").getComponent(cc.Label));
e.push(this.getPathByNode("finalMatch/left/p" + i + "/name").getComponent(cc.Label));
o.push(this.getPathByNode("finalMatch/right/p" + i + "/name").getComponent(cc.Label));
}
this.doubleNames = [ e, o ];
};
e.prototype.reqEliminateData = function(t) {
a.ArenaTeamModel.reqEliminate(t);
};
e.prototype.updateDoubleShow = function(t) {
for (var e = 0; e < 2; e++) {
for (var o = "", i = t[this.strs[1 + e]], s = this.doubleNames[e], n = 0; n < 3; n++) {
var r = "";
if (i) {
o += i[n].LookFace + (2 != n ? "|" : "");
r = i[n].FullName;
}
s[n].string = r;
}
var a = 0 == e ? this.role_0 : this.role_1;
this.refreshPlayerFace(a, o);
(0 == e ? this.name_0 : this.name_1).string = i ? t[this.strs[5 + e]] : "居然无人晋级";
}
};
e.prototype.updateWinnerShow = function(t) {
var e = "", o = "", i = null;
if (t[this.strs[10]] == t[this.strs[12]]) {
i = t[this.strs[1]];
o += t[this.strs[5]];
} else if (t[this.strs[11]] == t[this.strs[12]]) {
i = t[this.strs[2]];
o += t[this.strs[6]];
}
if (i) for (var s = 0; s < 3; s++) e += i[s].LookFace + (2 != s ? "|" : "");
this.refreshPlayerFace(this.winner, e);
this.nameWin.string = o;
};
e.prototype.refreshPlayerFace = function(t, e) {
for (var o = t.getChildByName("emptySpr"), i = [], s = 1; s < 4; s++) i.push(t.getChildByName("p" + s));
var n = !0;
if (e && e.length > 0) {
var r = e.split("|");
for (s = 0; s < 3; s++) {
var a = JSON.parse(r[s]), c = i[s].getComponent("CheckOtherDressUI");
c || (c = i[s].addComponent("CheckOtherDressUI"));
c.setDressData(a);
n = !1;
}
}
o.active = n;
};
e.prototype.setTitle = function(e, o, i, s, n) {
void 0 === s && (s = 0);
t.prototype.setTitle.call(this, e, o, i, s);
var r = e.getComponent(cc.Button);
r && r.enabled && n > 0 && this.addButtonListen(e, this, this.onSearchTeam, n);
};
e.prototype.onSearchTeam = function(t) {
var e = this, o = t.node.tag1, i = new Promise(function(t) {
a.ArenaTeamModel.reqTeamInfoWithPop(o, t);
}), s = new Promise(function(t) {
e.scheduleOnce(function() {
a.ArenaTeamModel.canclePopTeamInfo();
t();
}, 3);
});
Promise.race([ i, s ]).then(function(t) {
t && c.default.wulinBundle.load("arenaTeam/ArenaTInfoUI", cc.Prefab, function(e, o) {
if (e) cc.log(e); else {
var i = cc.instantiate(o);
i.addComponent("ArenaTInfoUI").setData(t);
p.PopUpMgr.addPopUp(i, l.LayerMgr.popUpLayer);
}
});
});
};
return n([ u ], e);
}(r.default));
o.default = d;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../model3/ArenaTeamModel": "ArenaTeamModel",
"../arenaMatchUI/ArenaPage_3": "ArenaPage_3"
} ],