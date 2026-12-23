PartnerScene: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c2ea4fMNqdFkJGUr7jEXQDZ", "PartnerScene");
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
}, r = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(s, n) {
function r(t) {
try {
c(i.next(t));
} catch (t) {
n(t);
}
}
function a(t) {
try {
c(i.throw(t));
} catch (t) {
n(t);
}
}
function c(t) {
t.done ? s(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(r, a);
var e;
}
c((i = i.apply(t, e || [])).next());
});
}, a = this && this.__generator || function(t, e) {
var o, i, s, n, r = {
label: 0,
sent: function() {
if (1 & s[0]) throw s[1];
return s[1];
},
trys: [],
ops: []
};
return n = {
next: a(0),
throw: a(1),
return: a(2)
}, "function" == typeof Symbol && (n[Symbol.iterator] = function() {
return this;
}), n;
function a(t) {
return function(e) {
return c([ t, e ]);
};
}
function c(n) {
if (o) throw new TypeError("Generator is already executing.");
for (;r; ) try {
if (o = 1, i && (s = 2 & n[0] ? i.return : n[0] ? i.throw || ((s = i.return) && s.call(i), 
0) : i.next) && !(s = s.call(i, n[1])).done) return s;
(i = 0, s) && (n = [ 2 & n[0], s.value ]);
switch (n[0]) {
case 0:
case 1:
s = n;
break;

case 4:
r.label++;
return {
value: n[1],
done: !1
};

case 5:
r.label++;
i = n[1];
n = [ 0 ];
continue;

case 7:
n = r.ops.pop();
r.trys.pop();
continue;

default:
if (!(s = r.trys, s = s.length > 0 && s[s.length - 1]) && (6 === n[0] || 2 === n[0])) {
r = 0;
continue;
}
if (3 === n[0] && (!s || n[1] > s[0] && n[1] < s[3])) {
r.label = n[1];
break;
}
if (6 === n[0] && r.label < s[1]) {
r.label = s[1];
s = n;
break;
}
if (s && r.label < s[2]) {
r.label = s[2];
r.ops.push(n);
break;
}
s[2] && r.ops.pop();
r.trys.pop();
continue;
}
n = e.call(t, r);
} catch (t) {
n = [ 6, t ];
i = 0;
} finally {
o = s = 0;
}
if (5 & n[0]) throw n[1];
return {
value: n[0] ? n[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
var c = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/core/pathfinding/PathUtils"), l = t("../../../scripts/gamescenes/maputils/MapUtils"), h = t("../../../scripts/gamescenes/objects/components/Runner"), u = t("../../../scripts/models/DriverModel"), d = t("../../../scripts/models/PartnerModel"), g = t("../../../scripts/models/UserModel"), m = t("../../../scripts/utils/EvName"), f = t("../../../scripts/gameconfigs/CFMgr"), y = t("../../../scripts/gameconfigs/LangMgr"), v = t("../../utils3/EvName3"), _ = t("../../../scripts/utils/LayerMask"), M = t("../../../scripts/utils/MadUtilsTS"), C = t("../objects3/WifePartnerAvatar"), I = t("../../../scripts/models/RoleOtherInfo"), b = t("../../../scripts/mgrs/GSceneMgr"), N = cc._decorator.ccclass, T = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.partners = {};
e.multiPartners = {};
e.allGpArr = [];
e.scene = null;
e.touchHelper = null;
e._astar = null;
e._grid = null;
e._out = cc.v2();
return e;
}
e.prototype.onLoad = function() {
this.scene = this.getComponent("GSceneMap");
this.touchHelper = this.getComponent("TouchHelper");
if (this.scene) {
this._grid = this.scene.grid;
this._astar = this.touchHelper._astar;
}
this.getAllGrids();
this.addEventListener();
};
e.prototype.start = function() {
this.addPartnerNpcs(!1, !0);
};
e.prototype.addEventListener = function() {
c.MessageCenter.on(m.EvName.FIGHT_OVER_BACK_EVENT, this.onFightEnd, this);
c.MessageCenter.on(m.EvName.UPDATE_PLAYER_EVENT, this.onChangeRole, this);
c.MessageCenter.on(v.EvName3.MOUNT_CHANGED, this.onMountCh, this);
c.MessageCenter.on(v.EvName3.UPDATE_PARTNER_FOLLOW, this.onPartnerCh, this);
c.MessageCenter.on(v.EvName3.SET_PARTNER_STATE, this.onSetPartnerCh, this);
c.MessageCenter.on(m.EvName.CHANGE_PLAYER_EVENT, this.onPlayerCh, this);
};
e.prototype.onPlayerCh = function() {
for (var t in this.partners) {
var e = 200;
if (u.DriverModel.getLocationMountState(b.GSceneMgr.curSceneID)) {
var o = 1, i = f.getItem(I.RoleOtherInfo.mountObj.e, "mount");
i && (o = i.speed);
g.UserModel.entity && (e = g.UserModel.entity.speed.finalValue * o);
}
this.partners[t].runner.speed = e;
}
};
e.prototype.onSetPartnerCh = function(t, e) {
for (var o in this.partners) this.partners[o].node.active = e;
};
e.prototype.onPartnerCh = function() {
this.addPartnerNpcs();
};
e.prototype.onFightEnd = function(t, e) {
if (!cc.js.isEmptyObject(this.partners)) {
var o = f.getItem(e.npcID, "npc");
if (o) {
var i = y.getText(o.NpcName);
for (var s in this.partners) this.partners[s].onFightEnd(e.win, i);
}
}
};
e.prototype.onChangeRole = function(t, e) {
if (!cc.js.isEmptyObject(this.partners) && e && (8 == e.type || 9 == e.type)) for (var o in this.partners) this.partners[o].onFashionCh(e.itemId);
};
e.prototype.onMountCh = function(t, e) {
if (!cc.js.isEmptyObject(this.partners) && e) for (var o in this.partners) this.partners[o].onMountCh();
};
e.prototype.checkMarryScene = function() {
return r(this, void 0, void 0, function() {
var t, e, o, i;
return a(this, function(s) {
switch (s.label) {
case 0:
t = this.scene.id;
if (!(e = d.PartnerModel.getSpousePos(t))) return [ 3, 5 ];
o = d.PartnerModel.getPartnerIds();
i = 0;
s.label = 1;

case 1:
return i < o.length ? 1 != f.getItem(o[i], "Friend").type ? [ 3, 3 ] : [ 4, this.addPartnerNpc(o[i], e.x, e.y) ] : [ 3, 4 ];

case 2:
s.sent();
s.label = 3;

case 3:
i++;
return [ 3, 1 ];

case 4:
return [ 2, !0 ];

case 5:
return [ 2, !1 ];
}
});
});
};
e.prototype.addPartnerNpcs = function(t, e) {
var o;
void 0 === t && (t = !1);
void 0 === e && (e = !1);
return r(this, void 0, void 0, function() {
var i, s, n, c, p, h, u, m, f, y, v, C, I;
return a(this, function(b) {
switch (b.label) {
case 0:
if ((i = null === (o = this.scene) || void 0 === o ? void 0 : o.player) && !i.active) return [ 2 ];
s = [];
n = d.PartnerModel.getPartnerIds();
if (t) this.removeSelfPartners(); else {
for (c in this.partners) if (n.indexOf(parseInt(c)) < 0) {
this.scene.removeFromScene(this.partners[c].node);
delete this.partners[c];
}
for (I = 0; I < n.length; I++) this.partners[n[I]] || s.push(n[I]);
}
return [ 4, this.checkMarryScene() ];

case 1:
if (b.sent()) return [ 2 ];
p = g.UserModel.getPlayerPos();
if (s.length > 0) {
h = this;
u = l.MapUtils.gameCoor2Grid(p.x, p.y, this._out);
m = function(t, e) {
return r(this, void 0, void 0, function() {
var o, i, s;
return a(this, function(n) {
switch (n.label) {
case 0:
return [ 4, g.UserModel.getPartnerNode(t) ];

case 1:
o = n.sent();
M.MadUtilsTS.changeLayerFor(o, _.LayerMask.map);
h.scene.add2Scene(o);
i = o.getComponent("PartnerAvatar");
h.partners[t] = i;
s = l.MapUtils.grid2GCenterCoor(e.x, e.y, h._out);
o.setPosition(s);
i.setToPos(e);
i.checkLogin();
return [ 2 ];
}
});
});
};
if (e) {
f = this.scene.grid;
if (y = f.getNode(u.x, u.y)) for (I = 0; I < s.length; I++) m(s[I], y);
} else {
v = this.getGrids(u);
C = this.getRandomEndNodes(v, s.length);
for (I = 0; I < s.length; ++I) this.partners[s[I]] || m(s[I], C[I]);
}
}
return [ 2 ];
}
});
});
};
e.prototype.addPartnerNpc = function(t, e, o) {
return r(this, void 0, void 0, function() {
var i, s, n, r;
return a(this, function(a) {
switch (a.label) {
case 0:
if (this.partners[t]) {
this.scene.removeFromScene(this.partners[t].node);
delete this.partners[t];
}
return [ 4, g.UserModel.getPartnerNode(t) ];

case 1:
i = a.sent();
M.MadUtilsTS.changeLayerFor(i, _.LayerMask.map);
this.scene.add2Scene(i);
s = i.getComponent("PartnerAvatar");
this.partners[t] = s;
i.setPosition(e, o);
n = l.MapUtils.gameCoor2Grid(e, o, this._out);
r = this._grid.getNode(n.x, n.y);
s.setToPos(r);
return [ 2 ];
}
});
});
};
e.prototype.addMultiPartner = function(t, e, o, i) {
return r(this, void 0, void 0, function() {
var s, n, r, c, p, h, u, d, m, f, y, v;
return a(this, function(a) {
switch (a.label) {
case 0:
s = [];
n = t.FriendPartners;
r = t.roleID;
if (c = this.multiPartners[r]) {
for (p in c) if (n.indexOf(parseInt(p)) < 0) {
this.scene.removeFromScene(c[p].node);
delete c[p];
}
for (m = 0; m < n.length; m++) c[n[m]] || s.push(n[m]);
} else {
c = this.multiPartners[r] = {};
s = s.concat(n);
}
if (!(s.length > 0)) return [ 3, 4 ];
h = l.MapUtils.gameCoor2Grid(o, i, this._out);
u = this.getGrids(h);
d = this.getRandomEndNodes(u, s.length);
m = 0;
a.label = 1;

case 1:
return m < s.length ? [ 4, g.UserModel.getPartnerNode(s[m]) ] : [ 3, 4 ];

case 2:
f = a.sent();
M.MadUtilsTS.changeLayerFor(f, _.LayerMask.map);
(y = f.getComponent("PartnerAvatar")).setRoleData(r, t.roleName, e);
c[s[m]] = y;
this.scene.add2Scene(f);
v = l.MapUtils.grid2GCenterCoor(d[m].x, d[m].y, this._out);
f.setPosition(v);
y.setToPos(d[m]);
a.label = 3;

case 3:
m++;
return [ 3, 1 ];

case 4:
return [ 2 ];
}
});
});
};
e.prototype.removeSelfPartners = function() {
for (var t in this.partners) {
var e = this.partners[t].node;
this.scene.removeFromScene(e);
}
this.partners = {};
};
e.prototype.removeMultiPartners = function(t) {
if (this.multiPartners.hasOwnProperty(t)) {
for (var e in this.multiPartners[t]) this.scene.removeFromScene(this.multiPartners[t][e].node);
delete this.multiPartners[t];
}
};
e.prototype.setPartnerEndPos = function(t, e) {
var o = e > 0 ? this.multiPartners[e] : this.partners;
if (o) for (var i in o) o[i].setEndPos(t);
};
e.prototype.partnerRandomMove = function(t, e, o, i, s) {
void 0 === s && (s = !1);
var n = this.scene.grid, r = i > 0 ? this.multiPartners[i] : this.partners;
if (r) {
var a = r[o], c = l.MapUtils.gameCoor2Grid(t, e, this._out), u = s ? this.allGpArr.concat() : this.getGrids(c), d = this.getRandomEndNode(u, o, r);
if (d) {
n.setEndNode(d.x, d.y);
var g = a.node.getPosition(this._out), m = l.MapUtils.gameCoor2Grid(g.x, g.y, this._out);
n.setStartNode(m.x, m.y);
if (this._astar.findPath(n, !1) && this._astar.path) {
a.getComponent(h.Runner).runState = this._astar.path.length > 4;
var f = p.PathUtils.beautifyPath(this._astar.path, n, !1), y = l.MapUtils.grid2GCenterCoor(d.x, d.y, this._out), v = this.touchHelper.getPathPoints(f, y.x, y.y);
if (v && v.length > 0) {
a.getComponent(h.Runner).headTo(y.x, y.y, v);
a.setToPos(d);
}
}
}
}
};
e.prototype.getPartners = function(t) {
return t > 0 ? this.multiPartners.hasOwnProperty(t) ? this.multiPartners[t] : {} : this.partners;
};
e.prototype.getRandomEndNodes = function(t, e) {
var o = this.scene.grid, i = [];
if (e < t.length) for (var s = 0; s < e; s++) {
var n = Math.floor(Math.random() * t.length), r = t.splice(n, 1)[0];
i.push(o.getNode(r[0], r[1]));
} else for (s = 0; s < e; s++) {
r = t[n = Math.floor(Math.random() * t.length)];
i.push(o.getNode(r[0], r[1]));
}
return i;
};
e.prototype.getRandomEndNode = function(t, e, o) {
var i = this.scene.grid;
if (Object.keys(o).length < t.length) for (var s in o) if (o[s].partnerId != e) for (var n = t.length - 1; n >= 0; n--) o[s].checkToPos(t[n]) && t.splice(n, 1);
var r = t[Math.floor(Math.random() * t.length)];
return i.getNode(r[0], r[1]);
};
e.prototype.getGrids = function(t, e) {
void 0 === e && (e = 2);
for (var o = [], i = this.scene.grid, s = this.touchHelper.getTriggerAllDotArr(), n = 2 * e + 1, r = 0; r < n; r++) for (var a = 0; a < n; a++) if (2 != r || 2 != a) {
var c = t.x + r - e, p = t.y + a - e, l = i.getNode(c, p);
if (l && l.walkable) {
for (var h = !1, u = 0; u < s.length; u++) if (l.x == s[u][0] && l.y == s[u][1]) {
h = !0;
break;
}
h || o.push([ c, p ]);
}
}
0 == o.length && o.push([ t.x, t.y ]);
return o;
};
e.prototype.getAllGrids = function() {
this.allGpArr.length = 0;
for (var t = this.scene.grid, e = this.touchHelper.getTriggerAllDotArr(), o = 0; o < t.numCols; o++) for (var i = 0; i < t.numRows; i++) {
var s = t.getNode(o, i);
if (s && s.walkable) {
for (var n = !1, r = 0; r < e.length; r++) if (s.x == e[r][0] && s.y == e[r][1]) {
n = !0;
break;
}
n || this.allGpArr.push([ o, i ]);
}
}
return this.allGpArr;
};
e.prototype.wifeActCtrl = function(t) {
for (var e in this.partners) {
var o = this.partners[e];
o instanceof C.default && o.doAct(t);
}
};
e.prototype.onDestroy = function() {
c.MessageCenter.removeAll(this);
};
return n([ N ], e);
}(cc.Component);
o.default = T;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/pathfinding/PathUtils": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gamescenes/maputils/MapUtils": void 0,
"../../../scripts/gamescenes/objects/components/Runner": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/models/DriverModel": void 0,
"../../../scripts/models/PartnerModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/LayerMask": void 0,
"../../../scripts/utils/MadUtilsTS": void 0,
"../../utils3/EvName3": "EvName3",
"../objects3/WifePartnerAvatar": "WifePartnerAvatar"
} ],