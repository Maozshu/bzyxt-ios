MonolopCamera: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1be498pouxEIZ7YKjmxq5QJ", "MonolopCamera");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MonolopCamera = void 0;
var i = function() {
function t() {
this._rootContainer = null;
this.sceneWidth = 0;
this.sceneHeight = 0;
this.screenWidth = 0;
this.screenHeight = 0;
this.desPos = {};
this._disposed = !1;
this.originPostion = {};
this.mapCamera = null;
this.leftScreenX = 0;
this.rightScreenX = 0;
this.topScreenY = 0;
this.downScreenY = 0;
}
t.prototype.setInit = function(t, e) {
var o = cc.view.getVisibleSize();
this._rootContainer = t;
this.sceneWidth = 1440;
this.sceneHeight = 2400;
this.screenWidth = o.width;
this.screenHeight = o.height;
this.desPos = {};
this._disposed = !1;
this.mapCamera = e;
this.mapCamera.width = Math.round(o.width);
this.mapCamera.height = Math.round(o.height);
this.leftScreenX = .5 * -o.width;
this.rightScreenX = .5 * o.width;
this.topScreenY = .5 * o.height;
this.downScreenY = .5 * -o.height;
};
t.prototype.jumpToPlayer = function(t, e) {
void 0 === e && (e = !0);
var o = .5 * this.screenWidth, i = .5 * this.screenHeight, s = .5 * this.sceneWidth, n = .5 * this.sceneHeight, r = cc.v3();
this.mapCamera.getComponent(cc.Camera).getWorldToScreenPoint(t, r);
if (r.x >= this.rightScreenX) {
var a = r.x + o;
this._rootContainer.x = a >= s ? o - s : -r.x;
} else if (r.x <= this.leftScreenX) {
var c = r.x - o;
this._rootContainer.x = c <= -s ? s - o : r.x;
} else this._rootContainer.x = -r.x;
if (r.y >= this.topScreenY) {
var p = r.y + i;
this._rootContainer.y = p >= n ? i - n : -r.y;
} else if (r.y <= this.downScreenY) {
var l = r.y - i;
this._rootContainer.y = l <= -n ? n - i : r.y;
} else {
var h = n - i;
r.y <= -h ? this._rootContainer.y = h : r.y >= h ? this._rootContainer.y = -h : this._rootContainer.y = -r.y;
}
e && (this.desPos = {
x: this._rootContainer.x,
y: this._rootContainer.y
});
};
t.prototype.update = function(t, e, o) {
if (!this._disposed) {
var i = .5 * this.screenWidth, s = .5 * this.screenHeight, n = .5 * this.sceneWidth, r = .5 * this.sceneHeight;
if (1 == t) {
var a = cc.v3(), c = (e.x, e.y);
c = o < 0 ? {
x: e.x + i,
y: e.y
} : {
x: e.x - i,
y: e.y
};
this.mapCamera.getComponent(cc.Camera).getWorldToScreenPoint(c, a);
a.x >= this.screenWidth && o < 0 ? a.x >= n ? this._rootContainer.x = i - n : a.x + o >= n ? this._rootContainer.x = i - n : this._rootContainer.x -= o : a.x <= 0 && o > 0 ? a.x <= -n ? cc.log("==err=--") : a.x + o <= -n ? this._rootContainer.x = n - i : this._rootContainer.x += o : o < 0 && a.x < this.screenWidth && (this._rootContainer.x += o);
} else if (2 == t) {
var p = cc.v3(), l = (e.x, e.y);
l = o < 0 ? {
x: e.x,
y: e.y + s
} : {
x: e.x,
y: e.y - s
};
this.mapCamera.getComponent(cc.Camera).getWorldToScreenPoint(l, p);
if (p.y >= this.screenHeight && o < 0) p.y >= r ? this._rootContainer.y = s - r : p.y + o >= r ? this._rootContainer.y = s - r : this._rootContainer.y += o; else if (p.y <= 0 && o > 0) p.y <= -r ? this._rootContainer.y = r - s : p.y - o <= -r ? this._rootContainer.y = r - s : this._rootContainer.y += o; else if (o < 0 && p.y < this.screenHeight) {
var h = r - s;
this._rootContainer.y + o < -h ? this._rootContainer.y = -h : this._rootContainer.y += o;
}
}
var u = r - s, d = n - i;
this._rootContainer.x <= -d ? this._rootContainer.x = -d : this._rootContainer.x >= d && (this._rootContainer.x = d);
this._rootContainer.y <= -u ? this._rootContainer.y = -u : this._rootContainer.y >= u && (this._rootContainer.y = u);
this.desPos = {
x: this._rootContainer.x,
y: this._rootContainer.y
};
}
};
t.prototype.resetPox = function() {
this._rootContainer.x = this.desPos.x;
this._rootContainer.y = this.desPos.y;
};
return t;
}();
o.MonolopCamera = new i();
cc._RF.pop();
}, {} ],