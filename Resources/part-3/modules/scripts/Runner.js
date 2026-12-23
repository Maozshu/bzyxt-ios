Runner: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "17911F1mR5M1riW9cY3zBUv", "Runner");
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
o.Runner = o.Direction = void 0;
var a, s = t("../../../core/events/MessageCenter"), l = t("../../../utils/EvName"), c = cc._decorator.ccclass;
(function(t) {
t[t.DOWN = 0] = "DOWN";
t[t.UP = 1] = "UP";
t[t.RIGHT = 2] = "RIGHT";
t[t.LEFT = 3] = "LEFT";
t[t.UP_LEFT = 4] = "UP_LEFT";
t[t.UP_RIGHT = 5] = "UP_RIGHT";
t[t.DOWN_LEFT = 6] = "DOWN_LEFT";
t[t.DOWN_RIGHT = 7] = "DOWN_RIGHT";
})(a = o.Direction || (o.Direction = {}));
var p = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nxtPx = 0;
e.nxtPy = 0;
e._path = null;
e._vx = 0;
e._vy = 0;
e._speed = 200;
e._running = 0;
e._direction = a.DOWN;
e._isMoving = !1;
e._moveResolve = null;
e.lastTrigger = [];
e._runState = !1;
e._acc = 1;
e.totalTime = 0;
e.lastAvg = 0;
e.maxNumSamples = 30;
e.isJump = !1;
e._moveEndListeners = [];
return e;
}
e.prototype.onEnable = function() {
this.addEventListeners();
};
e.prototype.onDisable = function() {
this.removeEventListeners();
this.totalTime = .02 * this.maxNumSamples;
this.lastAvg = .02;
};
e.prototype.registerMoveEndListener = function(t, e) {
void 0 === e && (e = null);
for (var o = this._moveEndListeners, i = 0, n = o.length; i < n; i++) if (o[i][0] == t && o[i][1] == e) return;
o.push([ t, e ]);
};
e.prototype.removeMoveEndListener = function(t, e) {
void 0 === e && (e = null);
for (var o = this._moveEndListeners, i = o.length, n = 0; n < i; n++) if (o[n][0] == t && o[n][1] == e) {
o.splice(n, 1);
break;
}
};
e.prototype._emitMoveEndListeners = function() {
for (var t = this._moveEndListeners, e = 0, o = t.length; e < o; e++) {
var i = t[e];
i[0].call(i[1]);
}
};
e.prototype.addEventListeners = function() {
s.MessageCenter.on(l.EvName.CHANGE_PLAYER_ACTION, this.onChangeRunning, this);
};
e.prototype.removeEventListeners = function() {
s.MessageCenter.off(l.EvName.CHANGE_PLAYER_ACTION, this.onChangeRunning, this);
};
e.prototype.onChangeRunning = function(t, e) {
this.running = e;
};
e.prototype.stop = function() {
this._vx = 0;
this._vy = 0;
this.isMoving = !1;
this._path = [];
};
e.prototype.getEndPos = function() {
return 0 == this._path.length ? null : this._path.length > 0 ? this._path[this._path.length - 1] : void 0;
};
e.prototype.pause = function() {
this.isMoving = !1;
};
e.prototype.resume = function() {
this.isMoving = !0;
};
e.prototype.headTo = function(t, e, o) {
var i = this;
this._moveResolve = null;
if (t === this.node.position.x && e === this.node.position.y) return Promise.resolve();
if (o.length > 0) {
this.isMoving = !0;
this._path = o;
this.gotoPos(this._path[0]);
return new Promise(function(t) {
i._moveResolve = t;
});
}
return Promise.resolve();
};
e.prototype.ezHeadTo = function(t, e) {
var o = this;
this._moveResolve = null;
if (t === this.node.position.x && e === this.node.position.y) return Promise.resolve();
this.isMoving = !0;
this._path = [ cc.v2(t, e) ];
this.gotoPos(this._path[0]);
return new Promise(function(t) {
o._moveResolve = t;
});
};
e.prototype.orientTo = function(t, e) {
var o = Math.atan2(e - this.node.position.y, t - this.node.position.x);
this.changeDirectionByRadians(o);
};
e.prototype.changeDirectionByRadians = function(t) {
t >= .25 * -Math.PI && t <= .25 * Math.PI ? this.direction = a.RIGHT : t > .25 * Math.PI && t <= .5 * Math.PI ? this.direction = a.UP_RIGHT : t > .5 * Math.PI && t <= .75 * Math.PI ? this.direction = a.UP_LEFT : t > .75 * -Math.PI && t <= .5 * -Math.PI ? this.direction = a.DOWN_LEFT : t > .5 * -Math.PI && t < .25 * -Math.PI ? this.direction = a.DOWN_RIGHT : this.direction = a.LEFT;
};
e.prototype.gotoPos = function(t, e) {
var o, i;
if ("object" == typeof t) {
o = t.x;
i = t.y;
} else {
o = t;
i = e;
}
this.nxtPx = o;
this.nxtPy = i;
var n = Math.atan2(i - this.node.position.y, o - this.node.position.x);
this._vx = Math.cos(n) * this._speed;
this._vy = Math.sin(n) * this._speed;
this.changeDirectionByRadians(n);
};
Object.defineProperty(e.prototype, "direction", {
get: function() {
return this._direction;
},
set: function(t) {
if (t != this._direction) {
this._direction = t;
this.node.emit(l.EvName.DIRECTION_CHANGED);
}
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "isMoving", {
get: function() {
return this._isMoving;
},
set: function(t) {
if (t != this._isMoving) {
this._isMoving = t;
this.node.emit(l.EvName.MOVE_STATE_CHANGED);
}
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "speed", {
get: function() {
return this._speed;
},
set: function(t) {
this._speed = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "running", {
get: function() {
return this._running;
},
set: function(t) {
this._running = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "runState", {
get: function() {
return this._runState;
},
set: function(t) {
this._runState = t;
this._runState && this.node.emit(l.EvName.DIRECTION_CHANGED);
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "coe", {
get: function() {
return this._acc;
},
set: function(t) {
this._acc = t;
},
enumerable: !1,
configurable: !0
});
e.prototype.update = function(t) {
this.totalTime -= this.lastAvg;
this.totalTime += t;
this.lastAvg = this.totalTime / this.maxNumSamples;
t = this.lastAvg;
if (this.isMoving) {
var e = this.node.position.x, o = this.node.position.y;
this.node.setPosition(this.node.position.x + this._vx * t * this.coe, this.node.position.y + this._vy * t * this.coe);
if ((e - this.nxtPx) * (this.node.position.x - this.nxtPx) + (o - this.nxtPy) * (this.node.position.y - this.nxtPy) <= 0) {
this.node.setPosition(cc.v3(this.nxtPx, this.nxtPy));
this._path.shift();
if (0 == this._path.length) {
this.stop();
this.node.emit(l.EvName.DART_MOVE_STATE_CHANGED);
if (this._moveResolve) {
this._moveResolve();
this._moveResolve = null;
}
this._emitMoveEndListeners();
} else this.gotoPos(this._path[0]);
}
}
};
e.prototype.onDestroy = function() {
this._vx = 0;
this._vy = 0;
this._isMoving = !1;
this.maxNumSamples = 0;
s.MessageCenter.removeAll(this);
};
return r([ c ], e);
}(cc.Component);
o.Runner = p;
cc._RF.pop();
}, {
"../../../core/events/MessageCenter": "MessageCenter",
"../../../utils/EvName": "EvName"
} ],