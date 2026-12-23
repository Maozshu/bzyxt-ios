PathUtils: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1930cYUF8FLzoxhmrMC/NP6", "PathUtils");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.PathUtils = void 0;
o.PathUtils = {
beautifyPath: function(t, e, o) {
void 0 === o && (o = !1);
var i = [];
if (o) {
i.push(t[0]);
t.length > 0 && i.push(t[t.length - 1]);
return i;
}
for (var n = t.length, r = 0, a = 0; a < n; ++a) {
var s = t[a];
if (0 == a) i.push(s); else {
var l = i[r];
if (s.parent == l) i.push(s); else if (this.lineOfSight(l, s, e)) i[r + 1] = s; else {
++r;
i.push(s);
}
}
}
return i;
},
lineOfSight: function(t, e, o) {
var i, n, r = t.x, a = e.x, s = t.y, l = e.y, c = a - r, p = l - s, h = 0;
if (c < 0) {
c = -c;
i = -1;
} else i = 1;
if (p < 0) {
p = -p;
n = -1;
} else n = 1;
if (c >= p) for (;r != a; ) {
r += i;
if ((h += p) << 1 > c) {
if ((h << 1) - p < c) {
if (!o.getNode(r, s).walkable) return !1;
} else if ((h << 1) - p > c && !o.getNode(r - i, s + n).walkable) return !1;
s += n;
h -= c;
}
if (!o.getNode(r, s).walkable) return !1;
} else for (;s != l; ) {
s += n;
if ((h += c) << 1 > p) {
if ((h << 1) - c < p) {
if (!o.getNode(r, s).walkable) return !1;
} else if ((h << 1) - c > p && !o.getNode(r + i, s - n).walkable) return !1;
r += i;
h -= p;
}
if (!o.getNode(r, s).walkable) return !1;
}
return !0;
},
findFirstWalkableNode: function(t, e, o) {
var i, n, r = t.x, a = e.x, s = t.y, l = e.y, c = a - r, p = l - s, h = 0;
if (c < 0) {
c = -c;
i = -1;
} else i = 1;
if (p < 0) {
p = -p;
n = -1;
} else n = 1;
if (c >= p) for (;r != a; ) {
r += i;
if ((h += p) << 1 > c) {
s += n;
h -= c;
}
if ((u = o.getNode(r, s)).walkable) return u;
} else for (;s != l; ) {
s += n;
var u;
if ((h += c) << 1 > p) {
r += i;
h -= p;
}
if ((u = o.getNode(r, s)).walkable) return u;
}
return null;
}
};
cc._RF.pop();
}, {} ],