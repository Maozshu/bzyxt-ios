ActionBase: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "41454+7NHdCeapdR8fgbRNa", "ActionBase");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ActionBase = void 0;
var i = t("../../../mgrs/BattlePlayMgr"), n = function() {
function t(t, e, o) {
this.actorDic = null;
this.btPanel = null;
this.performer = null;
this.item = t;
this.actorDic = e;
this.btPanel = o;
t.length >= 2 && (this.performer = this.actorDic[t[3]]);
}
t.prototype.play = function() {
var t = this;
return this.takeActions().then(function() {
return t.actionComplete();
}).then(function() {
t.dispose();
});
};
t.prototype.takeActions = function() {
return Promise.resolve();
};
t.prototype.actionComplete = function() {
for (var t = this.item, e = t[2], o = 0; o < e.length; ++o) {
var i = e[o], n = this.actorDic[i[3]];
n && (1 == i[0] ? n.addEffect(i[1], i[2]) : n.removeEffect(i[1], i[2]));
}
var r = null;
switch (t[0]) {
case 0:
case 6:
break;

case 3:
r = t[8];
break;

case 4:
r = t[4];
break;

case 7:
break;

case 10:
r = t[5];
break;

default:
r = t[6];
}
if (r) for (var a = 0; a < r.length; ++a) {
var s = r[a], l = this.actorDic[s[0]];
l && l.updateStatus(s[1], s[2], s[3], s[4]);
}
var c = this;
return this.delay(.2).then(function() {
var e = t[1].scene;
for (a = 0; a < e.length; ++a) {
var o = e[a], i = o[0];
if (0 == i) {
var n = c.actorDic[o[1]];
c.btPanel.removeDisplay(n.node);
delete c.actorDic[o[1]];
} else if (1 == i) {
var r, s, l = o[4];
switch (c.btPanel.sqrType) {
case 2:
if (1 == l) {
r = function(t) {
return t;
};
s = function(t) {
return 7 + t;
};
} else {
r = function(t) {
return 5 - t;
};
s = function(t) {
return 3 - t;
};
}
break;

case 3:
if (1 == l) {
r = function(t) {
return t;
};
s = function(t) {
return 0 == t ? 5 : 6 + t;
};
} else {
r = function(t) {
return 5 - t;
};
s = function(t) {
return 3 - t;
};
}
}
c.btPanel.addPawnByData(o[3], r, s, o[2]);
} else if (-1 == i) (p = c.actorDic[o[1]]) && (p.node.active = !1); else if (2 == i) {
var p;
(p = c.actorDic[o[1]]) && (p.node.active = !0);
}
}
});
};
t.prototype.delay = function(t) {
return i.BattlePlayMgr.juggler.delayCall(t);
};
t.prototype.dispose = function() {};
return t;
}();
o.ActionBase = n;
cc._RF.pop();
}, {
"../../../mgrs/BattlePlayMgr": "BattlePlayMgr"
} ],