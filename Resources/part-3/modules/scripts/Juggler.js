Juggler: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ee673u+f/FIqoIRjG1xRCLk", "Juggler");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.Juggler = void 0;
var i = function() {
function t() {
this.anims = [];
this.moveActions = [];
this.destActions = [];
this.callbacks = [];
this._speed = 1;
this._speedScale = 1;
this.juggleTimeout = 0;
this.juggleTimer = 0;
this.pt = cc.v3();
this.objects = [];
this._tempSpeed = 1;
this._isDance = !1;
}
t.prototype.update = function(t) {
if (this.juggleTimeout) {
var e = this._speed * t;
this.juggleTimer += e;
if (this.juggleTimer >= this.juggleTimeout) {
this.juggleTimeout = 0;
this.speedScale = 1;
}
}
t *= this.finalSpeed;
for (var o = 0; o < this.objects.length; ++o) this.objects[o].step(t);
for (o = 0; o < this.callbacks.length; ++o) {
var i = this.callbacks[o];
i.counter += t;
if (i.counter >= i.timeout) {
this.callbacks.splice(o, 1);
i.cb();
--o;
}
}
for (o = this.moveActions.length - 1; o >= 0; --o) if ((s = this.moveActions[o]).timer >= s.duration) {
var n = s.resolve;
this.moveActions.splice(o, 1);
n();
} else {
var r = s.duration - s.timer, a = r < t ? r : t;
s.timer += t;
s.node.getPosition(this.pt);
s.node.setPosition(this.pt.x + s.v.x * a, this.pt.y + s.v.y * a);
}
for (o = this.destActions.length - 1; o >= 0; --o) {
var s;
(s = this.destActions[o]).timer += t;
if (s.timer >= s.duration) {
s.node.setPosition(s.dest.x, s.dest.y);
n = s.resolve;
this.destActions.splice(o, 1);
n();
} else {
var l = s.timer / s.duration, c = s.start, p = s.dest, h = c.x + (p.x - c.x) * l, u = c.y + (p.y - c.y) * l;
s.node.setPosition(h, u);
}
}
};
t.prototype.addObjectToStep = function(t) {
this.objects.push(t);
};
t.prototype.add = function(t) {
t.hasOwnProperty("effectType") || (t.timeScale = this._speed);
this.anims.push(t);
};
t.prototype.remove = function(t) {
var e = this.anims.indexOf(t);
this.anims.splice(e, 1);
};
t.prototype.removeByNode = function(t) {
for (var e = 0; e < this.anims.length; ++e) if (this.anims[e].node === t) {
this.anims.splice(e, 1);
break;
}
};
t.prototype.delayCall = function(t) {
var e = this;
return new Promise(function(o) {
var i = {
cb: o,
timeout: t,
counter: 0
};
e.callbacks.push(i);
});
};
Object.defineProperty(t.prototype, "tempSpeed", {
get: function() {
return this._tempSpeed;
},
set: function(t) {
this._tempSpeed = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "speed", {
get: function() {
return this._speed;
},
set: function(t) {
this.isDance && (t = 1);
this._speed = t;
this.updateAnimTimeScale();
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "speedScale", {
get: function() {
return this._speedScale;
},
set: function(t) {
if (t !== this._speedScale) {
this._speedScale = t <= 0 ? 1 : t;
this.updateAnimTimeScale();
}
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "finalSpeed", {
get: function() {
return this._speed * this._speedScale;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "isDance", {
get: function() {
return this._isDance;
},
set: function(t) {
this._isDance = t;
},
enumerable: !1,
configurable: !0
});
t.prototype.updateAnimTimeScale = function() {
for (var t = 0; t < this.anims.length; ++t) this.anims[t].hasOwnProperty("effectType") || (this.anims[t].timeScale = this.finalSpeed);
};
t.prototype.slowDownForDuration = function(t, e) {
this.juggleTimer = 0;
this.juggleTimeout = e;
this.speedScale = t;
};
t.prototype.moveNode4Duration = function(t, e, o) {
var i = this;
return new Promise(function(n) {
var r = {
node: t,
v: e,
duration: o,
timer: 0,
resolve: n
};
i.moveActions.push(r);
});
};
t.prototype.moveNode2Pos = function(t, e, o) {
var i = this, n = t.getPosition();
return new Promise(function(r) {
var a = {
node: t,
start: n,
dest: e,
duration: o,
timer: 0,
resolve: r
};
i.destActions.push(a);
});
};
t.prototype.dispose = function() {
this.anims = null;
this.moveActions = null;
this.callbacks = null;
this._speed = 1;
this.juggleTimeout = 0;
this.juggleTimer = 0;
};
return t;
}();
o.Juggler = i;
cc._RF.pop();
}, {} ],