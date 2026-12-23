WifeRoleUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5d24aLrxptIiZnBHkWVTSWL", "WifeRoleUI");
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
o.WifeRoleUI = void 0;
var c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/models/ColorVerModel"), h = t("../../../scripts/models/MarryModel"), d = t("../../../scripts/gui/uicomponents/UIComponent"), u = t("../../../scripts/models/UserModel"), g = cc._decorator.ccclass, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.hair = null;
e.head = null;
e.body = null;
e.person = null;
e.isCallBackState = !1;
e.spriteCall = null;
e.spriteAtlas = null;
e.fashionEId = -1;
e.wifeIdNumber = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.isCallBackState = !1;
this.spriteCall = null;
this.hair = this.getPathByNode("hair");
this.head = this.getPathByNode("head");
this.body = this.getPathByNode("body");
this.person = this.getPathByNode("person");
this.addButtonListen(this.hair, this, this.selectCallBack, 1);
this.addButtonListen(this.head, this, this.selectCallBack, 2);
this.addButtonListen(this.body, this, this.selectCallBack, 3);
this.addButtonListen(this.person, this, this.selectCallBack, 4);
};
e.prototype.start = function() {
var t = h.MarryModel.wifeUpdateData.eid;
this.fashionEId > -1 ? t = this.fashionEId : this.wifeIdNumber = h.MarryModel.getMarryNpcId();
this.showWifeCoat(t);
};
e.prototype.setFashionData = function(t, e) {
this.fashionEId = t;
this.wifeIdNumber = e;
};
e.prototype.setTapCallBack = function(t) {
this.spriteCall = t;
};
e.prototype.showWifeCoat = function(t) {
t > 0 ? this.showWifeComposeImage(t) : this.showWifeImageModel();
};
e.prototype.showWifeImageModel = function() {
var t = this.wifeIdNumber, e = c.getItem(t, "propose");
if (e && e.hasOwnProperty("married_model")) {
var o = "npcs/" + e.married_model;
this.fashionEId > -1 ? this.setSpriteFrame(this.person, o, !0, null, cc.assetManager.getBundle("colorRes")) : this.setColorSpriteFrame(this.person, o);
this.hair.active = this.head.active = this.body.active = !1;
this.person.active = !0;
this.spriteCall && this.spriteCall(this.person);
}
};
e.prototype.showWifeComposeImage = function(t) {
var e = p.ColorVerModel.getCurrentRes();
this.fashionEId > -1 && (e = cc.assetManager.getBundle("colorRes"));
var o = this, i = "partnerfashion/partnerfashion_" + t;
e.load(i, cc.SpriteAtlas, function(e, i) {
if (e) console.log(e); else {
i.addRef();
if (o.spriteAtlas) {
o.spriteAtlas.decRef();
o.spriteAtlas = null;
}
try {
var s = i, n = o.wifeIdNumber, r = c.getItem(n, "propose"), a = "h_" + t.toString() + "_" + n + "_1", l = "p_" + t.toString() + "_" + r.physique, p = "h_" + t.toString() + "_" + n;
if (r.hair > 0) {
o.hair.getComponent(cc.Sprite).spriteFrame = s.getSpriteFrame(a);
o.head.getComponent(cc.Sprite).spriteFrame = s.getSpriteFrame(p);
o.body.getComponent(cc.Sprite).spriteFrame = s.getSpriteFrame(l);
o.hair.active = !0;
} else {
o.head.getComponent(cc.Sprite).spriteFrame = s.getSpriteFrame(p);
o.body.getComponent(cc.Sprite).spriteFrame = s.getSpriteFrame(l);
o.hair.active = !1;
}
o.spriteCall && o.spriteCall(o.hair);
} catch (t) {
console.log(t.stack);
}
}
});
o.spriteCall && o.spriteCall(o.hair);
this.body.active = this.head.active = !0;
this.person.active = !1;
};
e.prototype.showWifeSpine = function(t) {
return r(this, void 0, void 0, function() {
var e;
return a(this, function(o) {
switch (o.label) {
case 0:
return [ 4, u.UserModel.getPartnerBaseNode(t) ];

case 1:
e = o.sent();
this.person.active = !0;
this.person.addChild(e);
return [ 2 ];
}
});
});
};
e.prototype.selectCallBack = function() {};
e.prototype.onDestroy = function() {
if (this.spriteAtlas) {
this.spriteAtlas.decRef();
this.spriteAtlas = null;
}
var t = l.default.prefabs.get("home/WifeRoleUI", cc.Prefab);
null == t || t.decRef();
};
return n([ g ], e);
}(d.UIComponent);
o.WifeRoleUI = f;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/ColorVerModel": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/UserModel": void 0
} ],