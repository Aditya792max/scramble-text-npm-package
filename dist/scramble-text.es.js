import re, { useState as te, useEffect as ae } from "react";
var k = { exports: {} }, E = {};
var F;
function ne() {
  if (F) return E;
  F = 1;
  var u = Symbol.for("react.transitional.element"), d = Symbol.for("react.fragment");
  function m(c, a, l) {
    var s = null;
    if (l !== void 0 && (s = "" + l), a.key !== void 0 && (s = "" + a.key), "key" in a) {
      l = {};
      for (var i in a)
        i !== "key" && (l[i] = a[i]);
    } else l = a;
    return a = l.ref, {
      $$typeof: u,
      type: c,
      key: s,
      ref: a !== void 0 ? a : null,
      props: l
    };
  }
  return E.Fragment = d, E.jsx = m, E.jsxs = m, E;
}
var p = {};
var I;
function oe() {
  return I || (I = 1, process.env.NODE_ENV !== "production" && (function() {
    function u(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === Q ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case A:
          return "Fragment";
        case J:
          return "Profiler";
        case U:
          return "StrictMode";
        case X:
          return "Suspense";
        case B:
          return "SuspenseList";
        case Z:
          return "Activity";
      }
      if (typeof e == "object")
        switch (typeof e.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), e.$$typeof) {
          case q:
            return "Portal";
          case z:
            return e.displayName || "Context";
          case V:
            return (e._context.displayName || "Context") + ".Consumer";
          case G:
            var r = e.render;
            return e = e.displayName, e || (e = r.displayName || r.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
          case H:
            return r = e.displayName || null, r !== null ? r : u(e.type) || "Memo";
          case S:
            r = e._payload, e = e._init;
            try {
              return u(e(r));
            } catch {
            }
        }
      return null;
    }
    function d(e) {
      return "" + e;
    }
    function m(e) {
      try {
        d(e);
        var r = !1;
      } catch {
        r = !0;
      }
      if (r) {
        r = console;
        var t = r.error, n = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
        return t.call(
          r,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          n
        ), d(e);
      }
    }
    function c(e) {
      if (e === A) return "<>";
      if (typeof e == "object" && e !== null && e.$$typeof === S)
        return "<...>";
      try {
        var r = u(e);
        return r ? "<" + r + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function a() {
      var e = P.A;
      return e === null ? null : e.getOwner();
    }
    function l() {
      return Error("react-stack-top-frame");
    }
    function s(e) {
      if (x.call(e, "key")) {
        var r = Object.getOwnPropertyDescriptor(e, "key").get;
        if (r && r.isReactWarning) return !1;
      }
      return e.key !== void 0;
    }
    function i(e, r) {
      function t() {
        N || (N = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          r
        ));
      }
      t.isReactWarning = !0, Object.defineProperty(e, "key", {
        get: t,
        configurable: !0
      });
    }
    function f() {
      var e = u(this.type);
      return C[e] || (C[e] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), e = this.props.ref, e !== void 0 ? e : null;
    }
    function O(e, r, t, n, h, j) {
      var o = t.ref;
      return e = {
        $$typeof: y,
        type: e,
        key: r,
        props: t,
        _owner: n
      }, (o !== void 0 ? o : null) !== null ? Object.defineProperty(e, "ref", {
        enumerable: !1,
        get: f
      }) : Object.defineProperty(e, "ref", { enumerable: !1, value: null }), e._store = {}, Object.defineProperty(e._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(e, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(e, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: h
      }), Object.defineProperty(e, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: j
      }), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
    }
    function R(e, r, t, n, h, j) {
      var o = r.children;
      if (o !== void 0)
        if (n)
          if (K(o)) {
            for (n = 0; n < o.length; n++)
              b(o[n]);
            Object.freeze && Object.freeze(o);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else b(o);
      if (x.call(r, "key")) {
        o = u(e);
        var _ = Object.keys(r).filter(function(ee) {
          return ee !== "key";
        });
        n = 0 < _.length ? "{key: someKey, " + _.join(": ..., ") + ": ...}" : "{key: someKey}", $[o + n] || (_ = 0 < _.length ? "{" + _.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          n,
          o,
          _,
          o
        ), $[o + n] = !0);
      }
      if (o = null, t !== void 0 && (m(t), o = "" + t), s(r) && (m(r.key), o = "" + r.key), "key" in r) {
        t = {};
        for (var w in r)
          w !== "key" && (t[w] = r[w]);
      } else t = r;
      return o && i(
        t,
        typeof e == "function" ? e.displayName || e.name || "Unknown" : e
      ), O(
        e,
        o,
        t,
        a(),
        h,
        j
      );
    }
    function b(e) {
      v(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e !== null && e.$$typeof === S && (e._payload.status === "fulfilled" ? v(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
    }
    function v(e) {
      return typeof e == "object" && e !== null && e.$$typeof === y;
    }
    var T = re, y = Symbol.for("react.transitional.element"), q = Symbol.for("react.portal"), A = Symbol.for("react.fragment"), U = Symbol.for("react.strict_mode"), J = Symbol.for("react.profiler"), V = Symbol.for("react.consumer"), z = Symbol.for("react.context"), G = Symbol.for("react.forward_ref"), X = Symbol.for("react.suspense"), B = Symbol.for("react.suspense_list"), H = Symbol.for("react.memo"), S = Symbol.for("react.lazy"), Z = Symbol.for("react.activity"), Q = Symbol.for("react.client.reference"), P = T.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, x = Object.prototype.hasOwnProperty, K = Array.isArray, g = console.createTask ? console.createTask : function() {
      return null;
    };
    T = {
      react_stack_bottom_frame: function(e) {
        return e();
      }
    };
    var N, C = {}, Y = T.react_stack_bottom_frame.bind(
      T,
      l
    )(), M = g(c(l)), $ = {};
    p.Fragment = A, p.jsx = function(e, r, t) {
      var n = 1e4 > P.recentlyCreatedOwnerStacks++;
      return R(
        e,
        r,
        t,
        !1,
        n ? Error("react-stack-top-frame") : Y,
        n ? g(c(e)) : M
      );
    }, p.jsxs = function(e, r, t) {
      var n = 1e4 > P.recentlyCreatedOwnerStacks++;
      return R(
        e,
        r,
        t,
        !0,
        n ? Error("react-stack-top-frame") : Y,
        n ? g(c(e)) : M
      );
    };
  })()), p;
}
var D;
function se() {
  return D || (D = 1, process.env.NODE_ENV === "production" ? k.exports = ne() : k.exports = oe()), k.exports;
}
var L = se();
const W = "!<>-_\\/[]{}—=+*^?#________", ue = ({ text: u }) => {
  const [d, m] = te([]);
  return ae(() => {
    let c = 0;
    const a = [];
    for (let s = 0; s < u.length; s++)
      a.push({
        from: u[s] === " " ? " " : "",
        to: u[s],
        start: Math.floor(Math.random() * 100),
        end: Math.floor(Math.random() * 100) + 100,
        char: null
      });
    const l = () => {
      const s = [];
      let i = 0;
      for (let f = 0; f < a.length; f++) {
        const { from: O, to: R, start: b, end: v } = a[f];
        c >= v ? (i++, s.push(R)) : c >= b ? ((!a[f].char || Math.random() < 0.7) && (a[f].char = W[Math.floor(Math.random() * W.length)]), s.push(a[f].char)) : s.push(O);
      }
      m(s), i !== a.length && (c++, requestAnimationFrame(l));
    };
    l();
  }, [u]), /* @__PURE__ */ L.jsx("span", { className: "scrambled-output", children: d.map((c, a) => /* @__PURE__ */ L.jsx(
    "span",
    {
      className: "scramble-char",
      children: c === " " ? " " : c
    },
    a
  )) });
};
export {
  ue as default
};
