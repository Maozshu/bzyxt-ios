PopUpMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a98cfCPnbZN8JhQ637vMpXO", "PopUpMgr");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.PopUpMgr = o.Modal = void 0;
var i, n = t("../../../mgrs/LayerMgr"), r = t("./Overlay");
(function(t) {
t[t.None = 0] = "None";
t[t.Translucent = 1] = "Translucent";
t[t.Transparent = 2] = "Transparent";
})(i = o.Modal || (o.Modal = {}));
var a = function() {
function t() {
this.popUps = [];
this.dontCleanUps = [];
}
t.prototype.addPopUp = function(t, e, o, r, a, s, l) {
var c, p = this;
void 0 === o && (o = i.Translucent);
void 0 === r && (r = !1);
var h = null;
if (t) {
null == e && (e = n.LayerMgr.popUpLayer);
if (o > 0) {
(h = this.createOverlay(e.width, e.height, o === i.Translucent ? 70 : 0)).parent = e;
null === (c = h.getComponent(cc.Widget)) || void 0 === c || c.updateAlignment();
h.on(cc.Node.EventType.TOUCH_END, function(t) {
t.stopPropagationImmediate();
if (r) {
var e = t.currentTarget;
p._removeByOverlay(e);
s && s();
}
}, this);
}
t.parent = e;
this.popUps.push([ t, h ]);
l && this.dontCleanUps.push(t);
}
};
t.prototype.createOverlay = function(t, e, o) {
void 0 === o && (o = 60);
var i = new cc.Node();
i.addComponent(r.Overlay);
i.name = "OverLay";
var n = i.addComponent(cc.Widget);
n.isAlignTop = !0;
n.isAlignBottom = !0;
n.isAlignLeft = !0;
n.isAlignRight = !0;
n.top = 0;
n.bottom = 0;
n.left = 0;
n.right = 0;
var a = i.addComponent(cc.Graphics);
a.lineWidth = 0;
a.fillColor = cc.color(0, 0, 0, o);
a.rect(.5 * -t, .5 * -e, t, e);
a.fill();
return i;
};
t.prototype._removeByOverlay = function(t, e) {
void 0 === e && (e = !0);
if (t) for (var o = this.popUps.length; o--; ) {
var i = this.popUps[o];
if (i[1] === t) {
var n = i[0], r = this.dontCleanUps.indexOf(n);
r >= 0 && this.dontCleanUps.splice(r, 1);
n.removeFromParent(!e);
e && n.destroy();
t.targetOff(this);
t.destroy();
this.popUps.splice(o, 1);
break;
}
}
};
t.prototype.removePopUp = function(t, e) {
void 0 === e && (e = !0);
if (cc.isValid(t, !0)) {
var o = this.dontCleanUps.indexOf(t);
o >= 0 && this.dontCleanUps.splice(o, 1);
for (var i = this.popUps.length; i--; ) {
var n = this.popUps[i];
if (n[0] == t) {
t.removeFromParent(!e);
e && t.destroy();
var r = n[1];
if (r && cc.isValid(r)) {
r.targetOff(this);
r.removeFromParent();
r.destroy();
}
this.popUps.splice(i, 1);
break;
}
}
}
};
t.prototype.cleanup = function(t) {
void 0 === t && (t = !1);
for (var e = this.popUps.length; e--; ) {
var o = this.popUps[e], i = !0;
if (this.dontCleanUps.indexOf(o[0]) < 0) {
for (var n = 0; n < o.length; ++n) {
var r = o[n];
if (r) {
if (!t && r.hasOwnProperty("flag") && 1 == r.flag) {
i = !1;
break;
}
if (cc.isValid(r, !0)) {
r.removeFromParent();
r.destroy();
}
}
}
i && this.popUps.splice(e, 1);
}
}
};
t.prototype.cleanupAll = function(t) {
void 0 === t && (t = !1);
for (var e = this.popUps.length; e--; ) {
var o = this.popUps[e];
if (this.dontCleanUps.indexOf(o[0]) < 0) {
for (var i = 0; i < o.length; ++i) {
var n = o[i];
if (n && cc.isValid(n, !0)) {
n.removeFromParent();
n.destroy();
}
}
this.popUps.splice(e, 1);
}
}
};
t.prototype.getPopUps = function() {
return this.popUps;
};
return t;
}();
o.PopUpMgr = new a();
cc._RF.pop();
}, {
"../../../mgrs/LayerMgr": "LayerMgr",
"./Overlay": "Overlay"
} ],