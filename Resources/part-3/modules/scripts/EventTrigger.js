EventTrigger: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "770c5EIx1pK9bbcAU8Nm4xx", "EventTrigger");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.EventTrigger = void 0;
var i = function() {
function t(t, e, o, i, n, r, a) {
this._rect = null;
this._name = "";
this.subtype = 0;
this.eventFired = !1;
this.triggered = !1;
this.p = cc.v2();
this.enabled = !1;
this.id = 0;
this._rect = cc.rect(e, o, i, n);
this._name = r;
this.subtype = a;
this.id = t;
}
t.prototype.getPos = function(t) {
var e = this._rect.x + this._rect.width / 2, o = this._rect.y + this._rect.height / 2;
if (t) {
t.x = e;
t.y = o;
return t;
}
return cc.v3(e, o);
};
t.prototype.renew = function() {
this.eventFired = !1;
};
t.prototype.trigger = function() {
if (this.enabled && !this.eventFired) {
this.markFired();
this.execute();
}
};
t.prototype.markFired = function() {
this.eventFired = !0;
};
t.prototype.execute = function() {};
t.prototype.hitTestPoint = function(t, e) {
this.p.x = t;
this.p.y = e;
this._rect.contains(this.p);
};
t.prototype.getBoundingBox = function() {
return this._rect;
};
return t;
}();
o.EventTrigger = i;
cc._RF.pop();
}, {} ],