BrothelScene: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "58c61QrD01IW5sjBT9F1OBd", "BrothelScene");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.BrothelScene = void 0;
var a = t("../../core/events/MessageCenter"), s = t("../../utils/EvName"), l = t("../helpers/NpcFactory"), c = t("../../models/FindGirlModel"), p = t("../maputils/MapUtils"), h = cc._decorator.ccclass, u = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.curNpcMap = {};
e._girlMap = {};
e.scene = null;
e._grid = null;
return e;
}
e.prototype.onLoad = function() {
this.scene = this.getComponent("GSceneMap");
this.scene && (this._grid = this.scene._grid);
this.addEventListeners();
this.cleanUpNpc();
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(s.EvName.BROTHEL_EVENT, this.onProduceNpcCallabck, this);
a.MessageCenter.on(s.EvName.MOVE_GIRL_POX_EVENT, this.moveNpcToPosition, this);
a.MessageCenter.on(s.EvName.CLEAR_UP_GIRL_EVENT, this.deleteNpc, this);
a.MessageCenter.on(s.EvName.ADD_FING_GIRL_EVENT, this.onAddGirlCallabck, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(s.EvName.BROTHEL_EVENT, this.onProduceNpcCallabck, this);
a.MessageCenter.off(s.EvName.MOVE_GIRL_POX_EVENT, this.moveNpcToPosition, this);
a.MessageCenter.off(s.EvName.CLEAR_UP_GIRL_EVENT, this.deleteNpc, this);
a.MessageCenter.off(s.EvName.ADD_FING_GIRL_EVENT, this.onAddGirlCallabck, this);
};
e.prototype.cleanUpNpc = function() {
for (var t in this.curNpcMap) this.scene.removeFromScene(this.curNpcMap[t]);
c.FindGirlModel.setCurrentState(0);
this.curNpcMap = {};
var e = c.FindGirlModel.randomGirl;
for (var o in e) this.scene._currentSceneNpc.hasOwnProperty(e[o].reality) && (this.scene._currentSceneNpc[e[o].reality].active = !0);
};
e.prototype.onProduceNpcCallabck = function() {
c.FindGirlModel.randomProduceGirl();
var t = c.FindGirlModel.randomGirl, e = [ {
x: 725,
y: 913
}, {
x: 875,
y: 913
}, {
x: 1025,
y: 913
}, {
x: 1175,
y: 913
} ], o = 0;
for (var i in t) {
var n = l.NpcFactory.createSceneObj({
id: i
}), r = p.MapUtils.mapGameCoorConvert(e[o].x, e[o].y);
n.setPosition(cc.v3(r.x, r.y));
this.scene.add2Scene(n);
this.curNpcMap[i] = n;
this.scene._currentSceneNpc.hasOwnProperty(t[i].reality) && (this.scene._currentSceneNpc[t[i].reality].active = !1);
o++;
}
};
e.prototype.moveNpcToPosition = function(t, e) {
var o = e.x, i = e.y;
for (var n in this._girlMap) this._girlMap[n].setPosition(cc.v3(o, i, 0));
};
e.prototype.deleteNpc = function() {
for (var t in this._girlMap) this.scene.removeFromScene(this._girlMap[t]);
};
e.prototype.onAddGirlCallabck = function(t, e) {
this._girlMap = {};
for (var o in e) {
var i = l.NpcFactory.createSceneObj({
id: o
});
i.setPosition(cc.v3(e[o].x, e[o].y));
this.scene.add2Scene(i);
this._girlMap[o] = i;
}
};
e.prototype.onDestroy = function() {
this.removeEventListeners();
};
return r([ h ], e);
}(cc.Component);
o.BrothelScene = u;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../models/FindGirlModel": "FindGirlModel",
"../../utils/EvName": "EvName",
"../helpers/NpcFactory": "NpcFactory",
"../maputils/MapUtils": "MapUtils"
} ],