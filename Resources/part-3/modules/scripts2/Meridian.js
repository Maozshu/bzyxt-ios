Meridian: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "73dfbPMkS5F2ItHwJEyuQFX", "Meridian");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.Meridian = void 0;
var i = t("../../../scripts/gameconfigs/CFMgr"), s = function() {
function t(t) {
this.id = 0;
this.acupoint2Lv = null;
this.numLayer = 0;
this.acupointArr = [];
this.id = t;
this.acupoint2Lv = null;
this.numLayer = 0;
this.acupointArr = [];
}
Object.defineProperty(t.prototype, "numLayers", {
get: function() {
for (var t = i.getItem(this.id, "meridians"), e = 1; ;++e) if (!t.hasOwnProperty("acupoint" + e)) return this.numLayer = e - 1;
},
enumerable: !1,
configurable: !0
});
t.prototype.getActiveAcupt = function() {
var t = i.getItem(this.id, "meridians");
return this.isclosed ? this.isMaxLv ? [] : [ this.acupointArr[this.activeLayer] ] : t["acupoint" + (this.activeLayer + 1)];
};
t.prototype.addAcptID = function(t) {
this.acupointArr.push(t);
};
t.prototype.getLayerLv = function(t) {
return t < this.acupointArr.length ? this.acupoint2Lv[this.acupointArr[t]] : 0;
};
t.prototype.reset = function() {
this.acupointArr = [];
};
Object.defineProperty(t.prototype, "isclosed", {
get: function() {
return this.acupointArr.length >= this.numLayers;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "isMaxLv", {
get: function() {
var t = i.getItem(this.id, "meridians");
return this.curLv >= t.maxlevel;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "curLv", {
get: function() {
if (this.acupointArr.length == this.numLayers) {
var t = this.acupointArr[this.numLayers - 1];
return this.acupoint2Lv[t];
}
return 0;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "activeLayer", {
get: function() {
if (this.isclosed) {
for (var t = this.acupoint2Lv[this.acupointArr[0]], e = 1; e < this.acupointArr.length; ++e) {
var o = this.acupointArr[e], i = this.acupoint2Lv[o];
if (i < t) return e;
t = i;
}
return 0;
}
return this.acupointArr.length;
},
enumerable: !1,
configurable: !0
});
return t;
}();
o.Meridian = s;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0
} ],