RectUtils: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "43af2sCE75IIoWZnCQWY5zQ", "RectUtils");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RectUtils = void 0;
o.RectUtils = {
rectContainsRect: function(t, e) {
var o = e.x + e.width, i = e.y + e.height, n = t.x + t.width, r = t.y + t.height;
return e.x >= t.x && e.x < n && e.y >= t.y && e.y < r && o > t.x && o <= n && i > t.y && i <= r;
},
rectIntersectsRect: function(t, e) {
return Math.max(t.x, e.x) <= Math.min(t.x + t.width, e.x + e.width) && Math.max(t.y, e.y) <= Math.min(t.y + t.height, e.y + e.height);
}
};
cc._RF.pop();
}, {} ],