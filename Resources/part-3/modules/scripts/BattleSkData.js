BattleSkData: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2a504kdFktPPZiJ/dJVjEKl", "BattleSkData");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.BattleSkData = void 0;
var i = function() {
function t(t, e, o) {
void 0 === o && (o = 0);
this.skeletonJson = null;
this.atlases = null;
this.textures = null;
this.textureNames = null;
this.skinDir = "2700_0";
this.face = "";
this.shouldHideWeapon = !1;
this.numWeapons = -1;
this._skeletonState = null;
this.bundle = null;
this._skeletonData = null;
this._curBody = "";
this._curHead = "";
this._curFace = "";
this.sex = 0;
this._skeletonState = t;
this.bundle = e;
this.sex = o;
}
t.prototype.init = function() {
var t = new sp.SkeletonData();
t.skeletonJson = this.skeletonJson;
for (var e = "", o = 0; o < this.atlases.length; ++o) e += this.bundle.get(this.atlases[o], cc.TextAsset).text;
t.atlasText = e;
t.textures = this.textures;
t.textureNames = this.textureNames;
this._skeletonData = t;
};
t.prototype.updateSkeletonData = function() {
var t = null, e = null, o = null;
if (this._curBody !== this._skeletonState.customBody) {
t = [];
e = [];
o = [];
this._curBody = this._skeletonState.customBody;
if ("" !== this._curBody) {
var i = this.getSkinPath(this._curBody);
t.push(this.bundle.get(i + "_atlas").text);
e.push(this.bundle.get(i));
o.push(this.getSkinPng(this._curBody));
} else {
t.push(this.bundle.get("bodies/" + this.skinDir + "/battleactor_common_atlas").text);
e.push(this.bundle.get("bodies/" + this.skinDir + "/battleactor_common"));
o.push("battleactor_common.png");
}
}
if (this._curHead !== this._skeletonState.customHead) {
if (!t) {
t = [];
e = [];
o = [];
}
this._curHead = this._skeletonState.customHead;
if ("" !== this._curHead) {
t.push(this.bundle.get("touxing/" + this._curHead + "_atlas").text, this.bundle.get("hair_empty_atlas").text);
e.push(this.bundle.get("touxing/" + this._curHead), this.bundle.get("empty"));
o.push(this._curHead + ".png", "empty.png");
} else for (var n = 0; n < this.textureNames.length && "hands.png" !== o[n]; ++n) {
t.push(this.bundle.get(this.atlases[n], cc.TextAsset).text);
e.push(this.textures[n]);
o.push(this.textureNames[n]);
}
}
if (this._curFace !== this._skeletonState.customFace) {
if (!t) {
t = [];
e = [];
o = [];
}
this._curFace = this._skeletonState.customFace;
if ("" !== this._curFace) {
t.push(this.bundle.get("faces/" + this._curFace + "_atlas").text);
e.push(this.bundle.get("faces/" + this._curFace));
o.push(this._curFace + ".png");
} else if ("expressions" == this.face) {
t.push(this.bundle.get("expressions/expression_" + this.sex + "_atlas").text);
e.push(this.bundle.get("expressions/expression_" + this.sex));
o.push("expressions/expression_" + this.sex + ".png");
} else {
t.push(this.bundle.get("faces/" + this.face + "_atlas").text);
e.push(this.bundle.get("faces/" + this.face));
o.push(this.face + ".png");
}
}
this._skeletonData.getRuntimeData();
t && this.changeSpineAttachments(t, e, o);
};
t.prototype.feedSkeletonData = function(t) {
this.updateSkeletonData();
this.shouldHideWeapon && this.hideWeapons(this.numWeapons);
if (this._skeletonData !== t.skeletonData) {
this.setSkeletonScale(this._skeletonState.scaleX, this._skeletonState.scaleY, this._skeletonData.getRuntimeData());
t.skeletonData = this._skeletonData;
}
};
Object.defineProperty(t.prototype, "skeletonData", {
get: function() {
return this._skeletonData;
},
enumerable: !1,
configurable: !0
});
t.prototype.hideWeapons = function(t) {
var e, o, i, n, r;
e = o = i = n = r = 1;
t < 3 && (e = 0);
1 === t ? o = i = 0 : 0 === t && (o = i = n = r = 0);
this.changeAttAlpha("wuqi/wuqi_tongyong3", "wuqi/wuqi3_tongyong", e);
this.changeAttAlpha("wuqi/wuqi_tongyong2", "wuqi/wuqi2_tongyong", o);
this.changeAttAlpha("wuqi/wuqi_tongyong", "wuqi/wuqi2_tongyong", i);
this.changeAttAlpha("wuqi/wuqi_tongyong2", "wuqi/wuqi_tongyong", n);
this.changeAttAlpha("wuqi/wuqi_tongyong", "wuqi/wuqi_tongyong", r);
};
t.prototype.changeAttAlpha = function(t, e, o) {
var i = this.skeletonData.getRuntimeData(), n = i.findSkin("default"), r = i.findSlotIndex(t), a = n.getAttachment(r, e);
if (a) {
var s = a.color;
s && (s.a = o);
}
};
t.prototype.getSkinPath = function(t) {
var e = "bodies/common/" + t;
if (this.bundle.getInfoWithPath(e)) return e;
e += "_" + (2 == this.sex ? 0 : this.sex);
return this.bundle.getInfoWithPath(e) ? e : "bodies/" + this.skinDir + "/" + t;
};
t.prototype.getSkinPng = function(t) {
var e = "bodies/common/" + t;
if (this.bundle.getInfoWithPath(e)) return t + ".png";
e += "_" + (2 == this.sex ? 0 : this.sex);
return this.bundle.getInfoWithPath(e) ? t + "_" + this.sex + ".png" : t + ".png";
};
t.prototype.changeSpineAttachments = function(t, e, o) {
for (var i = [], n = 0; n < o.length; ++n) {
var r = o[n];
if (!this._skeletonData._jsbTextures[r]) {
var a = e[n], s = this._skeletonData.recordTexture(a), l = new middleware.Texture2D();
l.setRealTextureIndex(s);
l.setPixelsWide(a.width);
l.setPixelsHigh(a.height);
l.setTexParamCallback(function(t, e, o, i, n) {
var r = this._skeletonData.getTextureByIndex(t);
r.setFilters(e, o);
r.setWrapMode(i, n);
}.bind(this));
l.setNativeTexture(a.getImpl());
this._skeletonData._jsbTextures[r] = l;
}
i.push(this._skeletonData._jsbTextures[r]);
}
spine.changeSpineAttachments(this._skeletonData.skeletonJson.skeleton.hash, t, i);
};
t.prototype.changeSingleAtlas = function(t, e, o) {
for (var i = new sp.spine.TextureAtlas(t, function() {
var t = new sp.SkeletonTexture({
width: e.width,
height: e.height
});
t.setRealTexture(e);
return t;
}), n = t.split(/\r\n|\r|\n/), r = 6, a = {}; r < n.length; ) {
var s = n[r];
(s = s.trim()).length > 0 && (a[s] = 1);
r += 7;
}
var l = o.findSkin("default"), c = this.skeletonJson.skins[0].attachments;
for (var p in c) {
var h = c[p], u = -1;
for (var f in h) if (a[f]) {
-1 === u && (u = o.findSlotIndex(p));
var d = l.getAttachment(u, f);
d && this.reassembleAttachment(d, i);
}
}
i.dispose();
};
t.prototype.reassembleAttachment = function(t, e) {
var o = e.findRegion(t.path);
if (o) {
o.renderObject = o;
if (t instanceof sp.spine.RegionAttachment) {
t.setRegion(o);
t.updateOffset();
} else if (t instanceof sp.spine.MeshAttachment) {
t.region = o;
t.updateUVs();
}
}
};
t.prototype.setSkeletonScale = function(t, e, o) {
var i = o.findBone("zhongxin"), n = o.findBone("tou1_2");
if (i) {
i.scaleX = (i.scaleX > 0 ? 1 : -1) * t;
i.scaleY = t;
}
if (n) {
n.scaleX = (n.scaleX > 0 ? 1 : -1) / t * e;
n.scaleY = 1 / t * e;
}
};
t.prototype.destroy = function() {
this._skeletonData && this._skeletonData.destroy();
};
return t;
}();
o.BattleSkData = i;
cc._RF.pop();
}, {} ],