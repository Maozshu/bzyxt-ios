HotRank: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "abc61pjpZJGeq/gD3XPi52h", "HotRank");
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
}, r = this && this.__generator || function(t, e) {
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
o.HotRank = void 0;
var a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/gameconfigs/LangMgr"), h = cc._decorator, d = h.ccclass, u = (h.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.itemTemplate = null;
e.isloading = !1;
e.prefabName = "homeSim/InnManage/HotRank";
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.content = this.getPathByNode("sprite/ScrollView/view/content");
this.itemTemplate = this.getPathByNode("sprite/itemcell");
var o = this.getPathByNode("sprite/close");
this.addButtonListen(o, this, this.onBackBtn);
this.isloading = !0;
var i = c.RoleBaseInfo.userName;
this.showRankList().then(function() {
var t = -1, o = "";
if (e.data.length > 0) {
t = 0;
for (;t < e.data.length; t++) if (e.data[t][0] == i) {
o = p.getText(202201179).replace(/\[1\]/, t + 1);
break;
}
}
t < 0 && t >= e.data.length && (o = p.getText(202201180));
e.getPathByNode("sprite/myrank_in").getComponent(cc.Label).string = o;
e.isloading = !1;
});
};
e.prototype.showRankList = function() {
var t = this;
return new Promise(function(e) {
var o = t.loadItems(t.data), i = function() {
for (var s = Date.now(), n = o.next(); ;n = o.next()) {
if (null == n || n.done) {
e();
return;
}
if (Date.now() - s > 2) {
t.scheduleOnce(function() {
i();
});
return;
}
}
};
i();
});
};
e.prototype.loadItems = function(t) {
var e;
return r(this, function(o) {
switch (o.label) {
case 0:
e = 0;
o.label = 1;

case 1:
return e < t.length ? [ 4, this.loadItem(t[e], e + 1) ] : [ 3, 4 ];

case 2:
o.sent();
o.label = 3;

case 3:
e++;
return [ 3, 1 ];

case 4:
return [ 2 ];
}
});
};
e.prototype.loadItem = function(t, e) {
var o = cc.instantiate(this.itemTemplate);
o.active = !0;
o.getChildByName("rank").getComponent(cc.Label).string = String(e);
o.getChildByName("name").getComponent(cc.Label).string = t[0];
o.getChildByName("num").getComponent(cc.Label).string = t[1] + "/25";
o.getChildByName("pop").getComponent(cc.Label).string = t[2];
this.content.addChild(o);
};
e.prototype.onBackBtn = function() {
a.PopUpMgr.removePopUp(this.node);
};
return n([ d ], e);
}(l.UIComponent));
o.HotRank = u;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],