DanceMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c45b9LUdtxLy4It9ICGZY9F", "DanceMgr");
var i = this && this.__awaiter || function(t, e, o, i) {
return new (o || (o = Promise))(function(n, r) {
function a(t) {
try {
l(i.next(t));
} catch (t) {
r(t);
}
}
function s(t) {
try {
l(i.throw(t));
} catch (t) {
r(t);
}
}
function l(t) {
t.done ? n(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(a, s);
var e;
}
l((i = i.apply(t, e || [])).next());
});
}, n = this && this.__generator || function(t, e) {
var o, i, n, r, a = {
label: 0,
sent: function() {
if (1 & n[0]) throw n[1];
return n[1];
},
trys: [],
ops: []
};
return r = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
return this;
}), r;
function s(t) {
return function(e) {
return l([ t, e ]);
};
}
function l(r) {
if (o) throw new TypeError("Generator is already executing.");
for (;a; ) try {
if (o = 1, i && (n = 2 & r[0] ? i.return : r[0] ? i.throw || ((n = i.return) && n.call(i), 
0) : i.next) && !(n = n.call(i, r[1])).done) return n;
(i = 0, n) && (r = [ 2 & r[0], n.value ]);
switch (r[0]) {
case 0:
case 1:
n = r;
break;

case 4:
a.label++;
return {
value: r[1],
done: !1
};

case 5:
a.label++;
i = r[1];
r = [ 0 ];
continue;

case 7:
r = a.ops.pop();
a.trys.pop();
continue;

default:
if (!(n = a.trys, n = n.length > 0 && n[n.length - 1]) && (6 === r[0] || 2 === r[0])) {
a = 0;
continue;
}
if (3 === r[0] && (!n || r[1] > n[0] && r[1] < n[3])) {
a.label = r[1];
break;
}
if (6 === r[0] && a.label < n[1]) {
a.label = n[1];
n = r;
break;
}
if (n && a.label < n[2]) {
a.label = n[2];
a.ops.push(r);
break;
}
n[2] && a.ops.pop();
a.trys.pop();
continue;
}
r = e.call(t, a);
} catch (t) {
r = [ 6, t ];
i = 0;
} finally {
o = n = 0;
}
if (5 & r[0]) throw r[1];
return {
value: r[0] ? r[1] : void 0,
done: !0
};
}
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.DanceMgr = void 0;
var r = t("../../../mgrs/BattlePlayMgr"), a = t("../../../mgrs/SoundMgr"), s = function() {
function t() {
this.ba1 = null;
this.ba2 = null;
this.audioSource = null;
this.enabled = !0;
this._delays = [];
this._audioID = 0;
this.fSCamera = null;
}
t.prototype.update = function(t) {
for (var e = this._delays.length - 1; e >= 0; --e) {
var o = this._delays[e];
o.timer += t;
if (o.timer >= o.period) {
o.resolve();
this._delays.splice(e, 1);
}
}
};
t.prototype.start = function() {
return i(this, void 0, void 0, function() {
var t, e, o, i;
return n(this, function(n) {
switch (n.label) {
case 0:
return this.enabled ? [ 4, this.delay(20) ] : [ 2 ];

case 1:
n.sent();
if (r.BattlePlayMgr.juggler) {
r.BattlePlayMgr.juggler.isDance = !0;
r.BattlePlayMgr.juggler.speed = 1;
}
this.fSCamera.isMoveCamera = 1;
t = this.ba1.skeleton;
e = this.ba2.skeleton;
this.dance(this.ba1, t, "A");
this.dance(this.ba2, e, "B");
this.audioSource.pause();
o = this;
return [ 4, a.SoundMgr.playEffect("jinzhang1", !0) ];

case 2:
o._audioID = n.sent();
return [ 4, this.delay(10) ];

case 3:
n.sent();
cc.audioEngine.stopEffect(this._audioID);
this._audioID = 0;
i = this;
return [ 4, a.SoundMgr.playEffect("dance", !0) ];

case 4:
i._audioID = n.sent();
return [ 2 ];
}
});
});
};
t.prototype.dance = function(t, e, o) {
return i(this, void 0, void 0, function() {
return n(this, function(i) {
switch (i.label) {
case 0:
if (!t.ableToDance) return [ 3, 2 ];
t.prepareToDance();
e.setAnimation(0, "dance" + o, !0);
return [ 4, this.delay(10) ];

case 1:
i.sent();
e.addAnimation(0, "dance2" + o, !1);
e.setEndListener(function() {
e.addAnimation(0, "dance2" + o, !1);
});
i.label = 2;

case 2:
return [ 2 ];
}
});
});
};
t.prototype.stop = function() {
this._delays.length = 0;
if (r.BattlePlayMgr.juggler) {
r.BattlePlayMgr.juggler.isDance = !1;
r.BattlePlayMgr.juggler.speed = r.BattlePlayMgr.juggler.tempSpeed;
}
this.ba1.updateIdleAnim();
this.ba2.updateIdleAnim();
this.ba1.skeleton.setEndListener(null);
this.ba2.skeleton.setEndListener(null);
this.audioSource.resume();
this._audioID && cc.audioEngine.stopEffect(this._audioID);
};
t.prototype.dispose = function() {
this._delays.length = 0;
this._audioID && cc.audioEngine.stopEffect(this._audioID);
};
t.prototype.delay = function(t) {
var e = this;
return new Promise(function(o) {
e._delays.push({
timer: 0,
period: t,
resolve: o
});
});
};
return t;
}();
o.DanceMgr = s;
cc._RF.pop();
}, {
"../../../mgrs/BattlePlayMgr": "BattlePlayMgr",
"../../../mgrs/SoundMgr": "SoundMgr"
} ],