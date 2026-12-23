ResolvePlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b63b85jbhlKta3pDWzz82Hc", "ResolvePlayer");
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
}), r = this && this.__awaiter || function(t, e, o, i) {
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
}, a = this && this.__generator || function(t, e) {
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
o.ResolvePlayer = void 0;
var s = t("../../../../utils/EvName"), l = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.huajiePromise = null;
e.hitPromise = null;
e._resolve = null;
return e;
}
e.prototype.action = function() {
var t = this;
this.sc1.atk(this.skillID, this.featID);
this.attacker.on(s.EvName.SINGLE_ANIM_EVT, function(e) {
return r(t, void 0, void 0, function() {
return a(this, function(t) {
switch (t.label) {
case 0:
if (!(e.indexOf("hit") >= 0)) return [ 3, 2 ];
this.attacker.targetOff(this);
this.sc1.adjustPosition();
this.sc1.idle();
return [ 4, this.move2AtkPos(this.defender, this.attacker, 3) ];

case 1:
t.sent();
this.huajiePromise = this.sc2.resolveAction();
t.label = 2;

case 2:
return [ 2 ];
}
});
});
}, this);
this.defender.on(s.EvName.SINGLE_ANIM_EVT, function(e) {
var o = e;
if (o.indexOf("hit") >= 0) {
t.defender.targetOff(t);
t.sc1.hit(o).then(function() {
return t.huajiePromise;
}).then(function() {
t._resolve();
});
}
});
return new Promise(function(e) {
t._resolve = e;
});
};
return e;
}(t("./SkillPlayerBase").SkillPlayerBase);
o.ResolvePlayer = l;
cc._RF.pop();
}, {
"../../../../utils/EvName": "EvName",
"./SkillPlayerBase": "SkillPlayerBase"
} ],