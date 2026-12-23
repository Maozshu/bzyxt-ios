MonolopTurntable: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6259dNekY5K24i0rkhT00uM", "MonolopTurntable");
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
o.MonolopTurntable = void 0;
var r = t("../specialUIBases/TurntableBase"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/net/HttpConst"), h = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/models/StoreModel"), u = t("../../../scripts/core/ui/mgrs/PopUpMgr"), g = cc._decorator, f = g.ccclass, m = (g.property, 
function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
this.turntable = a.getTable("turntable");
t.prototype.onLoad.call(this);
};
e.prototype.start = function() {
for (var t = 0; t < this.icons.length; t++) this.addButtonListen(this.icons[t], this, this.checkItem);
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(p.HttpConst.DICE_CHECKEXTRA_EVENT, this.onCheckLargetExtra, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(p.HttpConst.DICE_CHECKEXTRA_EVENT, this.onCheckLargetExtra, this);
};
e.prototype.onCheckLargetExtra = function(e, o) {
t.prototype.onCheckLargetExtra.call(this, e, o);
if (9 == o.eRet) {
this.isExtracting = !1;
h.default.show(c.getText(4764));
} else if (10 == o.eRet) {
this.isExtracting = !1;
h.default.show(c.getText(535), [ {
flag: 0,
name: c.getText(332)
}, {
flag: 1,
name: c.getText(333)
} ], function(t) {
0 == t && d.StoreModel.reqStoreList();
});
}
};
e.prototype.onGoldClickEvent = function() {
d.StoreModel.reqStoreList();
};
e.prototype.checkItem = function(t) {
var e = t.node.tag1;
for (var o in this.turntable) for (var i = 0; i < this.turntable[o].place.length; i++) if (e == this.turntable[o].place[i]) {
h.default.show(c.getText(this.turntable[o].text));
return;
}
};
e.prototype.onStartBtn = function(t) {
var e = t.node.tag1, o = this;
if (0 == e) h.default.show(c.getText(4761), [ {
flag: 0,
name: c.getText("332")
}, {
flag: 1,
name: c.getText("333")
} ], function(t) {
if (0 == t) {
o.startNode.setAnimation(0, "atk01", !1);
o.extractNum = 1;
o.isExtracting = !0;
}
}); else {
var i = c.getText(4826).replace(/\[1\]/, a.getConstByID(214));
h.default.show(i, [ {
flag: 0,
name: c.getText("332")
}, {
flag: 1,
name: c.getText("333")
} ], function(t) {
if (0 == t) {
o.plusNode.setAnimation(0, "atk01", !1);
o.extractNum = 2;
o.isExtracting = !0;
}
});
}
};
e.prototype.onBackBtn = function() {
if (!this.isExtracting) {
var t = this;
h.default.show(c.getText(4772), [ {
flag: 0,
name: c.getText("332")
}, {
flag: 1,
name: c.getText("333")
} ], function(e) {
0 == e && u.PopUpMgr.removePopUp(t.node);
});
}
};
return n([ f ], e);
}(r.TurntableBase));
o.MonolopTurntable = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/net/HttpConst": void 0,
"../specialUIBases/TurntableBase": "TurntableBase"
} ],