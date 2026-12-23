GIF: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "caf8eLKpaFKraQZC/x0tdG/", "GIF");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.GIFCache = o.GIF = o.FileHead = o.FileType = void 0;
var i, n = t("./omggif");
(function(t) {
t[t.UNKNOWN = 0] = "UNKNOWN";
t[t.PNG = 1] = "PNG";
t[t.JPG = 2] = "JPG";
t[t.GIF = 3] = "GIF";
t[t.WEBP = 4] = "WEBP";
})(i = o.FileType || (o.FileType = {}));
var r = function() {
function t() {}
t.IMAGE_PNG = "89504e47";
t.IMAGE_JPG = "ffd8ff";
t.IMAGE_GIF = "474946";
t.RIFF = "52494646";
t.WEBP_RIFF = t.RIFF;
t.WEBP_WEBP = "57454250";
return t;
}();
o.FileHead = r;
var a = function() {
function t() {
this._delays = [];
this._spriteFrames = [];
this.id = "GIF";
this.async = !0;
this._lastData = null;
}
t.prototype.newHandle = function(t, e) {
this.gifToSprite(t, e);
};
t.prototype.gifToSprite = function(t, e) {
var o = new n.GifReader();
o.decode(new Uint8Array(t));
for (var i = 0; i < o.numFrames(); i++) {
var r, a = o.frameInfo(i), s = new cc.RenderTexture(), l = new cc.SpriteFrame();
r = !this._lastData || 0 != a.disposal && 1 != a.disposal ? new Uint8Array(a.w * a.h * 4) : new Uint8Array(this._lastData);
o.decodeAndBlitFrameRGBA(i, r);
this._lastData = r;
s.initWithData(r, cc.Texture2D.PixelFormat.RGBA8888, a.w, a.h);
l.setTexture(s);
this._delays[i] = a.delay;
this._spriteFrames[i] = l;
}
0 == this._spriteFrames.length ? e(new Error("gif加载失败,帧长度为0")) : e(void 0, {
delays: this._delays,
spriteFrames: this._spriteFrames,
length: this._spriteFrames.length
});
};
t.detectFormat = function(t) {
return -1 != t.indexOf(r.IMAGE_GIF) ? i.GIF : -1 != t.indexOf(r.IMAGE_PNG) ? i.PNG : -1 != t.indexOf(r.IMAGE_JPG) ? i.JPG : -1 != t.indexOf(r.WEBP_RIFF) && -1 != t.indexOf(r.WEBP_WEBP) ? i.WEBP : i.UNKNOWN;
};
t.bytes2HexString = function(t) {
for (var e = "", o = 0; o < t.length; o++) {
var i, n = t[o];
1 == (i = n < 0 ? (255 + n + 1).toString(16) : n.toString(16)).length && (i = "0" + i);
e += i;
}
return e;
};
t.prototype.clear = function() {
this._lastData = null;
this._delays = [];
this._spriteFrames = [];
};
return t;
}();
o.GIF = a;
var s = function() {
function t() {
this.gifFrameMap = {};
this.idx = 0;
this.loadMap = {};
}
t.getInstance = function() {
if (!t.instance) {
t.instance = new t();
t.instance;
cc.assetManager.parser.register(".gif", function(t, e, o) {
var i = new a(), n = jsb.fileUtils.getDataFromFile(t);
i.newHandle(n, o);
});
}
return t.instance;
};
t.prototype.addItemFrame = function(t, e, o) {
void 0 === o && (o = !0);
if (1 == this.has(t)) {
var n = this.get(t);
o && n.refCount++;
n.frameData = e;
} else {
var r = {
refCount: 0,
type: i.GIF,
frameData: e
};
this.gifFrameMap[t] = r;
}
};
t.prototype.addItemType = function(t, e) {
if (this.has(t)) this.get(t).type = e; else {
var o = {
refCount: 0,
type: e,
frameData: null
};
this.gifFrameMap[t] = o;
}
};
t.prototype.add = function(t, e) {
this.has(t) || (this.gifFrameMap[t] = e);
};
t.prototype.get = function(t) {
return this.gifFrameMap[t];
};
t.prototype.has = function(t) {
return !!this.gifFrameMap[t];
};
t.prototype.hasFrame = function(t) {
var e = this.get(t);
return !(!e || null == e.frameData);
};
t.prototype.load = function(t, e, o) {
var i = this, n = t.getInfoWithPath(e).uuid, r = !1, a = this.loadMap[n];
a ? a.cbs.length > 0 && (r = !0) : a = this.loadMap[n] = {
bundle: t,
path: e,
cbs: []
};
a.cbs.push(o);
r || t.load(e, function(o, r) {
var s = a.cbs;
o ? cc.log(o) : t.release(e);
s.forEach(function(t) {
t(o, r);
});
delete i.loadMap[n];
});
};
t.prototype.decRef = function(t) {
var e = this, o = this.gifFrameMap[t];
if (o) {
o.refCount--;
o.refCount <= 0 && cc.director.once(cc.Director.EVENT_AFTER_DRAW, function() {
o.refCount <= 0 && delete e.gifFrameMap[t];
});
}
};
t.prototype.clear = function() {
for (var t in this.gifFrameMap) {
delete this.gifFrameMap[t];
cc.loader.release(t);
}
};
t.prototype.release = function(t) {
if (this.has(t)) {
delete this.gifFrameMap[t];
cc.loader.release(t);
}
};
t.prototype.releaseAll = function() {
for (var t in this.gifFrameMap) cc.loader.release(t);
this.gifFrameMap = {};
};
t.instance = null;
return t;
}();
o.GIFCache = s;
cc._RF.pop();
}, {
"./omggif": "omggif"
} ],