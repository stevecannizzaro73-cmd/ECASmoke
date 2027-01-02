"use strict";
(() => {
  var fh = Object.create;
  var uf = Object.defineProperty;
  var dh = Object.getOwnPropertyDescriptor;
  var mh = Object.getOwnPropertyNames;
  var ph = Object.getPrototypeOf,
    hh = Object.prototype.hasOwnProperty;
  var Ye = (t, e) => () => {
    try {
      return (e || t((e = { exports: {} }).exports, e), e.exports);
    } catch (n) {
      throw ((e = 0), n);
    }
  };
  var gh = (t, e, n, l) => {
    if ((e && typeof e == "object") || typeof e == "function")
      for (let a of mh(e))
        !hh.call(t, a) &&
          a !== n &&
          uf(t, a, {
            get: () => e[a],
            enumerable: !(l = dh(e, a)) || l.enumerable,
          });
    return t;
  };
  var Pt = (t, e, n) => (
    (n = t != null ? fh(ph(t)) : {}),
    gh(
      e || !t || !t.__esModule
        ? uf(n, "default", { value: t, enumerable: !0 })
        : n,
      t,
    )
  );
  var yf = Ye((Y) => {
    "use strict";
    /**
     * @license React
     * react.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ var Xo = Symbol.for("react.transitional.element"),
      vh = Symbol.for("react.portal"),
      bh = Symbol.for("react.fragment"),
      yh = Symbol.for("react.strict_mode"),
      xh = Symbol.for("react.profiler"),
      Sh = Symbol.for("react.consumer"),
      zh = Symbol.for("react.context"),
      Th = Symbol.for("react.forward_ref"),
      Eh = Symbol.for("react.suspense"),
      Mh = Symbol.for("react.memo"),
      ff = Symbol.for("react.lazy"),
      Nh = Symbol.for("react.activity"),
      wh = Symbol.for("react.view_transition"),
      of = Symbol.iterator;
    function Ah(t) {
      return t === null || typeof t != "object"
        ? null
        : ((t = (of && t[of]) || t["@@iterator"]),
          typeof t == "function" ? t : null);
    }
    var df = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      mf = Object.assign,
      pf = {};
    function Ul(t, e, n) {
      ((this.props = t),
        (this.context = e),
        (this.refs = pf),
        (this.updater = n || df));
    }
    Ul.prototype.isReactComponent = {};
    Ul.prototype.setState = function (t, e) {
      if (typeof t != "object" && typeof t != "function" && t != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, t, e, "setState");
    };
    Ul.prototype.forceUpdate = function (t) {
      this.updater.enqueueForceUpdate(this, t, "forceUpdate");
    };
    function hf() {}
    hf.prototype = Ul.prototype;
    function Qo(t, e, n) {
      ((this.props = t),
        (this.context = e),
        (this.refs = pf),
        (this.updater = n || df));
    }
    var Zo = (Qo.prototype = new hf());
    Zo.constructor = Qo;
    mf(Zo, Ul.prototype);
    Zo.isPureReactComponent = !0;
    var cf = Array.isArray;
    function Vo() {}
    var ct = { H: null, A: null, T: null, S: null },
      gf = Object.prototype.hasOwnProperty;
    function ko(t, e, n) {
      var l = n.ref;
      return {
        $$typeof: Xo,
        type: t,
        key: e,
        ref: l !== void 0 ? l : null,
        props: n,
      };
    }
    function Oh(t, e) {
      return ko(t.type, e, t.props);
    }
    function Ko(t) {
      return typeof t == "object" && t !== null && t.$$typeof === Xo;
    }
    function Ch(t) {
      var e = { "=": "=0", ":": "=2" };
      return (
        "$" +
        t.replace(/[=:]/g, function (n) {
          return e[n];
        })
      );
    }
    var rf = /\/+/g;
    function Lo(t, e) {
      return typeof t == "object" && t !== null && t.key != null
        ? Ch("" + t.key)
        : e.toString(36);
    }
    function _h(t) {
      switch (t.status) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw t.reason;
        default:
          switch (
            (typeof t.status == "string"
              ? t.then(Vo, Vo)
              : ((t.status = "pending"),
                t.then(
                  function (e) {
                    t.status === "pending" &&
                      ((t.status = "fulfilled"), (t.value = e));
                  },
                  function (e) {
                    t.status === "pending" &&
                      ((t.status = "rejected"), (t.reason = e));
                  },
                )),
            t.status)
          ) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw t.reason;
          }
      }
      throw t;
    }
    function Rl(t, e, n, l, a) {
      var i = typeof t;
      (i === "undefined" || i === "boolean") && (t = null);
      var u = !1;
      if (t === null) u = !0;
      else
        switch (i) {
          case "bigint":
          case "string":
          case "number":
            u = !0;
            break;
          case "object":
            switch (t.$$typeof) {
              case Xo:
              case vh:
                u = !0;
                break;
              case ff:
                return ((u = t._init), Rl(u(t._payload), e, n, l, a));
            }
        }
      if (u)
        return (
          (a = a(t)),
          (u = l === "" ? "." + Lo(t, 0) : l),
          cf(a)
            ? ((n = ""),
              u != null && (n = u.replace(rf, "$&/") + "/"),
              Rl(a, e, n, "", function (h) {
                return h;
              }))
            : a != null &&
              (Ko(a) &&
                (a = Oh(
                  a,
                  n +
                    (a.key == null || (t && t.key === a.key)
                      ? ""
                      : ("" + a.key).replace(rf, "$&/") + "/") +
                    u,
                )),
              e.push(a)),
          1
        );
      u = 0;
      var o = l === "" ? "." : l + ":";
      if (cf(t))
        for (var f = 0; f < t.length; f++)
          ((l = t[f]), (i = o + Lo(l, f)), (u += Rl(l, e, n, i, a)));
      else if (((f = Ah(t)), typeof f == "function"))
        for (t = f.call(t), f = 0; !(l = t.next()).done; )
          ((l = l.value), (i = o + Lo(l, f++)), (u += Rl(l, e, n, i, a)));
      else if (i === "object") {
        if (typeof t.then == "function") return Rl(_h(t), e, n, l, a);
        throw (
          (e = String(t)),
          Error(
            "Objects are not valid as a React child (found: " +
              (e === "[object Object]"
                ? "object with keys {" + Object.keys(t).join(", ") + "}"
                : e) +
              "). If you meant to render a collection of children, use an array instead.",
          )
        );
      }
      return u;
    }
    function Ki(t, e, n) {
      if (t == null) return t;
      var l = [],
        a = 0;
      return (
        Rl(t, l, "", "", function (i) {
          return e.call(n, i, a++);
        }),
        l
      );
    }
    function Dh(t) {
      if (t._status === -1) {
        var e = t._result,
          n = e();
        (n.then(
          function (l) {
            (t._status === 0 || t._status === -1) &&
              ((t._status = 1),
              (t._result = l),
              n.status === void 0 && ((n.status = "fulfilled"), (n.value = l)));
          },
          function (l) {
            (t._status === 0 || t._status === -1) &&
              ((t._status = 2),
              (t._result = l),
              n.status === void 0 && ((n.status = "rejected"), (n.reason = l)));
          },
        ),
          t._status === -1 && ((t._status = 0), (t._result = n)));
      }
      if (t._status === 1) return t._result.default;
      throw t._result;
    }
    var sf =
      typeof reportError == "function"
        ? reportError
        : function (t) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var e = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof t == "object" &&
                  t !== null &&
                  typeof t.message == "string"
                    ? String(t.message)
                    : String(t),
                error: t,
              });
              if (!window.dispatchEvent(e)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", t);
              return;
            }
            console.error(t);
          };
    function vf(t) {
      var e = ct.T,
        n = {};
      ((n.types = e !== null ? e.types : null), (ct.T = n));
      try {
        var l = t(),
          a = ct.S;
        (a !== null && a(n, l),
          typeof l == "object" &&
            l !== null &&
            typeof l.then == "function" &&
            l.then(Vo, sf));
      } catch (i) {
        sf(i);
      } finally {
        (e !== null && n.types !== null && (e.types = n.types), (ct.T = e));
      }
    }
    function bf(t) {
      var e = ct.T;
      if (e !== null) {
        var n = e.types;
        n === null ? (e.types = [t]) : n.indexOf(t) === -1 && n.push(t);
      } else vf(bf.bind(null, t));
    }
    var Rh = {
      map: Ki,
      forEach: function (t, e, n) {
        Ki(
          t,
          function () {
            e.apply(this, arguments);
          },
          n,
        );
      },
      count: function (t) {
        var e = 0;
        return (
          Ki(t, function () {
            e++;
          }),
          e
        );
      },
      toArray: function (t) {
        return (
          Ki(t, function (e) {
            return e;
          }) || []
        );
      },
      only: function (t) {
        if (!Ko(t))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return t;
      },
    };
    Y.Activity = Nh;
    Y.Children = Rh;
    Y.Component = Ul;
    Y.Fragment = bh;
    Y.Profiler = xh;
    Y.PureComponent = Qo;
    Y.StrictMode = yh;
    Y.Suspense = Eh;
    Y.ViewTransition = wh;
    Y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ct;
    Y.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (t) {
        return ct.H.useMemoCache(t);
      },
    };
    Y.addTransitionType = bf;
    Y.cache = function (t) {
      return function () {
        return t.apply(null, arguments);
      };
    };
    Y.cacheSignal = function () {
      return null;
    };
    Y.cloneElement = function (t, e, n) {
      if (t == null)
        throw Error(
          "The argument must be a React element, but you passed " + t + ".",
        );
      var l = mf({}, t.props),
        a = t.key;
      if (e != null)
        for (i in (e.key !== void 0 && (a = "" + e.key), e))
          !gf.call(e, i) ||
            i === "key" ||
            i === "__self" ||
            i === "__source" ||
            (i === "ref" && e.ref === void 0) ||
            (l[i] = e[i]);
      var i = arguments.length - 2;
      if (i === 1) l.children = n;
      else if (1 < i) {
        for (var u = Array(i), o = 0; o < i; o++) u[o] = arguments[o + 2];
        l.children = u;
      }
      return ko(t.type, a, l);
    };
    Y.createContext = function (t) {
      return (
        (t = {
          $$typeof: zh,
          _currentValue: t,
          _currentValue2: t,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (t.Provider = t),
        (t.Consumer = { $$typeof: Sh, _context: t }),
        t
      );
    };
    Y.createElement = function (t, e, n) {
      var l,
        a = {},
        i = null;
      if (e != null)
        for (l in (e.key !== void 0 && (i = "" + e.key), e))
          gf.call(e, l) &&
            l !== "key" &&
            l !== "__self" &&
            l !== "__source" &&
            (a[l] = e[l]);
      var u = arguments.length - 2;
      if (u === 1) a.children = n;
      else if (1 < u) {
        for (var o = Array(u), f = 0; f < u; f++) o[f] = arguments[f + 2];
        a.children = o;
      }
      if (t && t.defaultProps)
        for (l in ((u = t.defaultProps), u)) a[l] === void 0 && (a[l] = u[l]);
      return ko(t, i, a);
    };
    Y.createRef = function () {
      return { current: null };
    };
    Y.forwardRef = function (t) {
      return { $$typeof: Th, render: t };
    };
    Y.isValidElement = Ko;
    Y.lazy = function (t) {
      return { $$typeof: ff, _payload: { _status: -1, _result: t }, _init: Dh };
    };
    Y.memo = function (t, e) {
      return { $$typeof: Mh, type: t, compare: e === void 0 ? null : e };
    };
    Y.startTransition = vf;
    Y.unstable_useCacheRefresh = function () {
      return ct.H.useCacheRefresh();
    };
    Y.use = function (t) {
      return ct.H.use(t);
    };
    Y.useActionState = function (t, e, n) {
      return ct.H.useActionState(t, e, n);
    };
    Y.useCallback = function (t, e) {
      return ct.H.useCallback(t, e);
    };
    Y.useContext = function (t) {
      return ct.H.useContext(t);
    };
    Y.useDebugValue = function () {};
    Y.useDeferredValue = function (t, e) {
      return ct.H.useDeferredValue(t, e);
    };
    Y.useEffect = function (t, e) {
      return ct.H.useEffect(t, e);
    };
    Y.useEffectEvent = function (t) {
      return ct.H.useEffectEvent(t);
    };
    Y.useId = function () {
      return ct.H.useId();
    };
    Y.useImperativeHandle = function (t, e, n) {
      return ct.H.useImperativeHandle(t, e, n);
    };
    Y.useInsertionEffect = function (t, e) {
      return ct.H.useInsertionEffect(t, e);
    };
    Y.useLayoutEffect = function (t, e) {
      return ct.H.useLayoutEffect(t, e);
    };
    Y.useMemo = function (t, e) {
      return ct.H.useMemo(t, e);
    };
    Y.useOptimistic = function (t, e) {
      return ct.H.useOptimistic(t, e);
    };
    Y.useReducer = function (t, e, n) {
      return ct.H.useReducer(t, e, n);
    };
    Y.useRef = function (t) {
      return ct.H.useRef(t);
    };
    Y.useState = function (t) {
      return ct.H.useState(t);
    };
    Y.useSyncExternalStore = function (t, e, n) {
      return ct.H.useSyncExternalStore(t, e, n);
    };
    Y.useTransition = function () {
      return ct.H.useTransition();
    };
    Y.version = "19.3.1";
  });
  var Hl = Ye((Pb, xf) => {
    "use strict";
    xf.exports = yf();
  });
  var Cf = Ye((dt) => {
    "use strict";
    /**
     * @license React
     * scheduler.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ function Wo(t, e) {
      var n = t.length;
      t.push(e);
      t: for (; 0 < n; ) {
        var l = (n - 1) >>> 1,
          a = t[l];
        if (0 < Ji(a, e)) ((t[l] = e), (t[n] = a), (n = l));
        else break t;
      }
    }
    function je(t) {
      return t.length === 0 ? null : t[0];
    }
    function Fi(t) {
      if (t.length === 0) return null;
      var e = t[0],
        n = t.pop();
      if (n !== e) {
        t[0] = n;
        t: for (var l = 0, a = t.length, i = a >>> 1; l < i; ) {
          var u = 2 * (l + 1) - 1,
            o = t[u],
            f = u + 1,
            h = t[f];
          if (0 > Ji(o, n))
            f < a && 0 > Ji(h, o)
              ? ((t[l] = h), (t[f] = n), (l = f))
              : ((t[l] = o), (t[u] = n), (l = u));
          else if (f < a && 0 > Ji(h, n)) ((t[l] = h), (t[f] = n), (l = f));
          else break t;
        }
      }
      return e;
    }
    function Ji(t, e) {
      var n = t.sortIndex - e.sortIndex;
      return n !== 0 ? n : t.id - e.id;
    }
    dt.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function"
      ? ((Sf = performance),
        (dt.unstable_now = function () {
          return Sf.now();
        }))
      : ((Jo = Date),
        (zf = Jo.now()),
        (dt.unstable_now = function () {
          return Jo.now() - zf;
        }));
    var Sf,
      Jo,
      zf,
      un = [],
      Mn = [],
      Uh = 1,
      be = null,
      Gt = 3,
      Io = !1,
      Ha = !1,
      qa = !1,
      Po = !1,
      Mf = typeof setTimeout == "function" ? setTimeout : null,
      Nf = typeof clearTimeout == "function" ? clearTimeout : null,
      Tf = typeof setImmediate < "u" ? setImmediate : null;
    function $i(t) {
      for (var e = je(Mn); e !== null; ) {
        if (e.callback === null) Fi(Mn);
        else if (e.startTime <= t)
          (Fi(Mn), (e.sortIndex = e.expirationTime), Wo(un, e));
        else break;
        e = je(Mn);
      }
    }
    function tc(t) {
      if (((qa = !1), $i(t), !Ha))
        if (je(un) !== null) ((Ha = !0), Bl || ((Bl = !0), ql()));
        else {
          var e = je(Mn);
          e !== null && ec(tc, e.startTime - t);
        }
    }
    var Bl = !1,
      Ba = -1,
      wf = 5,
      Af = -1;
    function Of() {
      return Po ? !0 : !(dt.unstable_now() - Af < wf);
    }
    function $o() {
      if (((Po = !1), Bl)) {
        var t = dt.unstable_now();
        Af = t;
        var e = !0;
        try {
          t: {
            ((Ha = !1), qa && ((qa = !1), Nf(Ba), (Ba = -1)), (Io = !0));
            var n = Gt;
            try {
              e: {
                for (
                  $i(t), be = je(un);
                  be !== null && !(be.expirationTime > t && Of());

                ) {
                  var l = be.callback;
                  if (typeof l == "function") {
                    ((be.callback = null), (Gt = be.priorityLevel));
                    var a = l(be.expirationTime <= t);
                    if (((t = dt.unstable_now()), typeof a == "function")) {
                      ((be.callback = a), $i(t), (e = !0));
                      break e;
                    }
                    (be === je(un) && Fi(un), $i(t));
                  } else Fi(un);
                  be = je(un);
                }
                if (be !== null) e = !0;
                else {
                  var i = je(Mn);
                  (i !== null && ec(tc, i.startTime - t), (e = !1));
                }
              }
              break t;
            } finally {
              ((be = null), (Gt = n), (Io = !1));
            }
            e = void 0;
          }
        } finally {
          e ? ql() : (Bl = !1);
        }
      }
    }
    var ql;
    typeof Tf == "function"
      ? (ql = function () {
          Tf($o);
        })
      : typeof MessageChannel < "u"
        ? ((Fo = new MessageChannel()),
          (Ef = Fo.port2),
          (Fo.port1.onmessage = $o),
          (ql = function () {
            Ef.postMessage(null);
          }))
        : (ql = function () {
            Mf($o, 0);
          });
    var Fo, Ef;
    function ec(t, e) {
      Ba = Mf(function () {
        t(dt.unstable_now());
      }, e);
    }
    dt.unstable_IdlePriority = 5;
    dt.unstable_ImmediatePriority = 1;
    dt.unstable_LowPriority = 4;
    dt.unstable_NormalPriority = 3;
    dt.unstable_Profiling = null;
    dt.unstable_UserBlockingPriority = 2;
    dt.unstable_cancelCallback = function (t) {
      t.callback = null;
    };
    dt.unstable_forceFrameRate = function (t) {
      0 > t || 125 < t
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (wf = 0 < t ? Math.floor(1e3 / t) : 5);
    };
    dt.unstable_getCurrentPriorityLevel = function () {
      return Gt;
    };
    dt.unstable_next = function (t) {
      switch (Gt) {
        case 1:
        case 2:
        case 3:
          var e = 3;
          break;
        default:
          e = Gt;
      }
      var n = Gt;
      Gt = e;
      try {
        return t();
      } finally {
        Gt = n;
      }
    };
    dt.unstable_requestPaint = function () {
      Po = !0;
    };
    dt.unstable_runWithPriority = function (t, e) {
      switch (t) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          t = 3;
      }
      var n = Gt;
      Gt = t;
      try {
        return e();
      } finally {
        Gt = n;
      }
    };
    dt.unstable_scheduleCallback = function (t, e, n) {
      var l = dt.unstable_now();
      switch (
        (typeof n == "object" && n !== null
          ? ((n = n.delay), (n = typeof n == "number" && 0 < n ? l + n : l))
          : (n = l),
        t)
      ) {
        case 1:
          var a = -1;
          break;
        case 2:
          a = 250;
          break;
        case 5:
          a = 1073741823;
          break;
        case 4:
          a = 1e4;
          break;
        default:
          a = 5e3;
      }
      return (
        (a = n + a),
        (t = {
          id: Uh++,
          callback: e,
          priorityLevel: t,
          startTime: n,
          expirationTime: a,
          sortIndex: -1,
        }),
        n > l
          ? ((t.sortIndex = n),
            Wo(Mn, t),
            je(un) === null &&
              t === je(Mn) &&
              (qa ? (Nf(Ba), (Ba = -1)) : (qa = !0), ec(tc, n - l)))
          : ((t.sortIndex = a),
            Wo(un, t),
            Ha || Io || ((Ha = !0), Bl || ((Bl = !0), ql()))),
        t
      );
    };
    dt.unstable_shouldYield = Of;
    dt.unstable_wrapCallback = function (t) {
      var e = Gt;
      return function () {
        var n = Gt;
        Gt = e;
        try {
          return t.apply(this, arguments);
        } finally {
          Gt = n;
        }
      };
    };
  });
  var Df = Ye((ey, _f) => {
    "use strict";
    _f.exports = Cf();
  });
  var Hf = Ye((Lt) => {
    "use strict";
    /**
     * @license React
     * react-dom.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ var Hh = Hl();
    function Uf(t) {
      var e = "https://react.dev/errors/" + t;
      if (1 < arguments.length) {
        e += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          e += "&args[]=" + encodeURIComponent(arguments[n]);
      }
      return (
        "Minified React error #" +
        t +
        "; visit " +
        e +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function Nn() {}
    var Zt = {
        d: {
          f: Nn,
          r: function () {
            throw Error(Uf(522));
          },
          D: Nn,
          C: Nn,
          L: Nn,
          m: Nn,
          X: Nn,
          S: Nn,
          M: Nn,
        },
        p: 0,
        findDOMNode: null,
      },
      qh = Symbol.for("react.portal"),
      Bh = Symbol.for("react.recoverable"),
      Rf = Symbol.for("react.optimistic_key");
    function Yh(t, e, n) {
      var l =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: qh,
        key: l == null ? null : l === Rf ? Rf : "" + l,
        children: t,
        containerInfo: e,
        implementation: n,
      };
    }
    var Ya = Hh.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function Wi(t, e) {
      if (t === "font") return "";
      if (typeof e == "string") return e === "use-credentials" ? e : "";
    }
    Lt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Zt;
    Lt.browser = function (t) {
      return { $$typeof: Bh, _reason: t };
    };
    Lt.createPortal = function (t, e) {
      var n =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11))
        throw Error(Uf(299));
      return Yh(t, e, null, n);
    };
    Lt.flushSync = function (t) {
      var e = Ya.T,
        n = Zt.p;
      try {
        if (((Ya.T = null), (Zt.p = 2), t)) return t();
      } finally {
        ((Ya.T = e), (Zt.p = n), Zt.d.f());
      }
    };
    Lt.preconnect = function (t, e) {
      typeof t == "string" &&
        (e
          ? ((e = e.crossOrigin),
            (e =
              typeof e == "string"
                ? e === "use-credentials"
                  ? e
                  : ""
                : void 0))
          : (e = null),
        Zt.d.C(t, e));
    };
    Lt.prefetchDNS = function (t) {
      typeof t == "string" && Zt.d.D(t);
    };
    Lt.preinit = function (t, e) {
      if (typeof t == "string" && e && typeof e.as == "string") {
        var n = e.as,
          l = Wi(n, e.crossOrigin),
          a = typeof e.integrity == "string" ? e.integrity : void 0,
          i = typeof e.fetchPriority == "string" ? e.fetchPriority : void 0;
        n === "style"
          ? Zt.d.S(t, typeof e.precedence == "string" ? e.precedence : void 0, {
              crossOrigin: l,
              integrity: a,
              fetchPriority: i,
            })
          : n === "script" &&
            Zt.d.X(t, {
              crossOrigin: l,
              integrity: a,
              fetchPriority: i,
              nonce: typeof e.nonce == "string" ? e.nonce : void 0,
            });
      }
    };
    Lt.preinitModule = function (t, e) {
      if (typeof t == "string")
        if (typeof e == "object" && e !== null) {
          if (e.as == null || e.as === "script") {
            var n = Wi(e.as, e.crossOrigin);
            Zt.d.M(t, {
              crossOrigin: n,
              integrity: typeof e.integrity == "string" ? e.integrity : void 0,
              nonce: typeof e.nonce == "string" ? e.nonce : void 0,
              fetchPriority:
                typeof e.fetchPriority == "string" ? e.fetchPriority : void 0,
            });
          }
        } else e == null && Zt.d.M(t);
    };
    Lt.preload = function (t, e) {
      if (
        typeof t == "string" &&
        typeof e == "object" &&
        e !== null &&
        typeof e.as == "string"
      ) {
        var n = e.as,
          l = Wi(n, e.crossOrigin);
        Zt.d.L(t, n, {
          crossOrigin: l,
          integrity: typeof e.integrity == "string" ? e.integrity : void 0,
          nonce: typeof e.nonce == "string" ? e.nonce : void 0,
          type: typeof e.type == "string" ? e.type : void 0,
          fetchPriority:
            typeof e.fetchPriority == "string" ? e.fetchPriority : void 0,
          referrerPolicy:
            typeof e.referrerPolicy == "string" ? e.referrerPolicy : void 0,
          imageSrcSet:
            typeof e.imageSrcSet == "string" ? e.imageSrcSet : void 0,
          imageSizes: typeof e.imageSizes == "string" ? e.imageSizes : void 0,
          media: typeof e.media == "string" ? e.media : void 0,
        });
      }
    };
    Lt.preloadModule = function (t, e) {
      if (typeof t == "string")
        if (e) {
          var n = Wi(e.as, e.crossOrigin);
          Zt.d.m(t, {
            as: typeof e.as == "string" && e.as !== "script" ? e.as : void 0,
            crossOrigin: n,
            integrity: typeof e.integrity == "string" ? e.integrity : void 0,
            nonce: typeof e.nonce == "string" ? e.nonce : void 0,
            fetchPriority:
              typeof e.fetchPriority == "string" ? e.fetchPriority : void 0,
          });
        } else Zt.d.m(t);
    };
    Lt.requestFormReset = function (t) {
      Zt.d.r(t);
    };
    Lt.unstable_batchedUpdates = function (t, e) {
      return t(e);
    };
    Lt.useFormState = function (t, e, n) {
      return Ya.H.useFormState(t, e, n);
    };
    Lt.useFormStatus = function () {
      return Ya.H.useHostTransitionStatus();
    };
    Lt.version = "19.3.1";
  });
  var Yf = Ye((ly, Bf) => {
    "use strict";
    function qf() {
      if (
        !(
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
        )
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(qf);
        } catch (t) {
          console.error(t);
        }
    }
    (qf(), (Bf.exports = Hf()));
  });
  var E1 = Ye((Ro) => {
    "use strict";
    /**
     * @license React
     * react-dom-client.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ var wt = Df(),
      Tm = Hl(),
      jh = Yf();
    function N(t) {
      var e = "https://react.dev/errors/" + t;
      if (1 < arguments.length) {
        e += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          e += "&args[]=" + encodeURIComponent(arguments[n]);
      }
      return (
        "Minified React error #" +
        t +
        "; visit " +
        e +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function Em(t) {
      return !(
        !t ||
        (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
      );
    }
    function Mi(t) {
      for (var e = t, n = e; n && !n.alternate; )
        ((e = n), (e.flags & 4098) !== 0 && (t = e.return), (n = e.return));
      for (; e.return; ) e = e.return;
      return e.tag === 3 ? t : null;
    }
    function Mm(t) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (
          (e === null &&
            ((t = t.alternate), t !== null && (e = t.memoizedState)),
          e !== null)
        )
          return e.dehydrated;
      }
      return null;
    }
    function Nm(t) {
      if (t.tag === 31) {
        var e = t.memoizedState;
        if (
          (e === null &&
            ((t = t.alternate), t !== null && (e = t.memoizedState)),
          e !== null)
        )
          return e.dehydrated;
      }
      return null;
    }
    function jf(t) {
      if (Mi(t) !== t) throw Error(N(188));
    }
    function Gh(t) {
      var e = t.alternate;
      if (!e) {
        if (((e = Mi(t)), e === null)) throw Error(N(188));
        return e !== t ? null : t;
      }
      for (var n = t, l = e; ; ) {
        var a = n.return;
        if (a === null) break;
        var i = a.alternate;
        if (i === null) {
          if (((l = a.return), l !== null)) {
            n = l;
            continue;
          }
          break;
        }
        if (a.child === i.child) {
          for (i = a.child; i; ) {
            if (i === n) return (jf(a), t);
            if (i === l) return (jf(a), e);
            i = i.sibling;
          }
          throw Error(N(188));
        }
        if (n.return !== l.return) ((n = a), (l = i));
        else {
          for (var u = !1, o = a.child; o; ) {
            if (o === n) {
              ((u = !0), (n = a), (l = i));
              break;
            }
            if (o === l) {
              ((u = !0), (l = a), (n = i));
              break;
            }
            o = o.sibling;
          }
          if (!u) {
            for (o = i.child; o; ) {
              if (o === n) {
                ((u = !0), (n = i), (l = a));
                break;
              }
              if (o === l) {
                ((u = !0), (l = i), (n = a));
                break;
              }
              o = o.sibling;
            }
            if (!u) throw Error(N(189));
          }
        }
        if (n.alternate !== l) throw Error(N(190));
      }
      if (n.tag !== 3) throw Error(N(188));
      return n.stateNode.current === n ? t : e;
    }
    function wm(t) {
      var e = t.tag;
      if (e === 5 || e === 26 || e === 27 || e === 6) return t;
      for (t = t.child; t !== null; ) {
        if (((e = wm(t)), e !== null)) return e;
        t = t.sibling;
      }
      return null;
    }
    function ie(t, e, n, l, a, i) {
      for (; t !== null; ) {
        if (
          ((t.tag === 5 || t.tag === 27 || t.tag === 6) && n(t, l, a, i)) ||
          ((t.tag !== 22 || t.memoizedState === null) &&
            (e || (t.tag !== 5 && t.tag !== 27)) &&
            ie(t.child, e, n, l, a, i))
        )
          return !0;
        t = t.sibling;
      }
      return !1;
    }
    function Nl(t) {
      for (t = t.return; t !== null; ) {
        if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
        t = t.return;
      }
      return null;
    }
    function Gf(t) {
      var e = !1;
      for (
        t = t.return;
        t !== null &&
        (t.tag === 4 && (e = !0),
        !(t.tag === 3 || t.tag === 5 || t.tag === 27));

      )
        t = t.return;
      return e;
    }
    function Am(t) {
      var e = [null, null],
        n = Nl(t);
      return (n === null || Om(e, t, n.child, { foundSelf: !1 }), e);
    }
    function Om(t, e, n, l) {
      for (; n !== null; ) {
        if (n === e) l.foundSelf = !0;
        else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
          if (l.foundSelf) return ((t[1] = n), !0);
          t[0] = n;
        } else if (
          (n.tag !== 22 || n.memoizedState === null) &&
          Om(t, e, n.child, l)
        )
          return !0;
        n = n.sibling;
      }
      return !1;
    }
    function Nt(t) {
      switch (t.tag) {
        case 5:
        case 27:
        case 6:
          return t.stateNode;
        case 3:
          return t.stateNode.containerInfo;
        default:
          throw Error(N(559));
      }
    }
    var Ql = null,
      Rc = null;
    function Lh(t, e, n) {
      return t === n ? !0 : t === e ? ((Ql = t), !0) : !1;
    }
    function Vh(t, e, n) {
      return t === n
        ? ((Rc = t), !1)
        : t === e
          ? (Rc !== null && (Ql = t), !0)
          : !1;
    }
    function Lf(t) {
      if (t === null) return null;
      do t = t === null ? null : t.return;
      while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
      return t || null;
    }
    function Uc(t, e, n) {
      for (var l = 0, a = t; a; a = n(a)) l++;
      a = 0;
      for (var i = e; i; i = n(i)) a++;
      for (; 0 < l - a; ) ((t = n(t)), l--);
      for (; 0 < a - l; ) ((e = n(e)), a--);
      for (; l--; ) {
        if (t === e || (e !== null && t === e.alternate)) return t;
        ((t = n(t)), (e = n(e)));
      }
      return null;
    }
    var ot = Object.assign,
      Xh = Symbol.for("react.element"),
      Ii = Symbol.for("react.transitional.element"),
      Za = Symbol.for("react.portal"),
      Zl = Symbol.for("react.fragment"),
      Cm = Symbol.for("react.strict_mode"),
      Hc = Symbol.for("react.profiler"),
      _m = Symbol.for("react.consumer"),
      Ze = Symbol.for("react.context"),
      Qr = Symbol.for("react.forward_ref"),
      qc = Symbol.for("react.suspense"),
      Bc = Symbol.for("react.suspense_list"),
      Zr = Symbol.for("react.memo"),
      Cn = Symbol.for("react.lazy"),
      Yc = Symbol.for("react.activity"),
      Qh = Symbol.for("react.legacy_hidden"),
      Zh = Symbol.for("react.memo_cache_sentinel"),
      jc = Symbol.for("react.view_transition"),
      kh = Symbol.for("react.recoverable"),
      Vf = Symbol.iterator;
    function ja(t) {
      return t === null || typeof t != "object"
        ? null
        : ((t = (Vf && t[Vf]) || t["@@iterator"]),
          typeof t == "function" ? t : null);
    }
    var Kh = Symbol.for("react.client.reference");
    function Gc(t) {
      if (t == null) return null;
      if (typeof t == "function")
        return t.$$typeof === Kh ? null : t.displayName || t.name || null;
      if (typeof t == "string") return t;
      switch (t) {
        case Zl:
          return "Fragment";
        case Hc:
          return "Profiler";
        case Cm:
          return "StrictMode";
        case qc:
          return "Suspense";
        case Bc:
          return "SuspenseList";
        case Yc:
          return "Activity";
        case jc:
          return "ViewTransition";
      }
      if (typeof t == "object")
        switch (t.$$typeof) {
          case Za:
            return "Portal";
          case Ze:
            return t.displayName || "Context";
          case _m:
            return (t._context.displayName || "Context") + ".Consumer";
          case Qr:
            var e = t.render;
            return (
              (t = t.displayName),
              t ||
                ((t = e.displayName || e.name || ""),
                (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
              t
            );
          case Zr:
            return (
              (e = t.displayName || null),
              e !== null ? e : Gc(t.type) || "Memo"
            );
          case Cn:
            ((e = t._payload), (t = t._init));
            try {
              return Gc(t(e));
            } catch {}
        }
      return null;
    }
    var ka = Array.isArray,
      B = Tm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      F = jh.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      ml = { pending: !1, data: null, method: null, action: null },
      Lc = [],
      kl = -1;
    function Ie(t) {
      return { current: t };
    }
    function Ht(t) {
      0 > kl || ((t.current = Lc[kl]), (Lc[kl] = null), kl--);
    }
    function ft(t, e) {
      (kl++, (Lc[kl] = t.current), (t.current = e));
    }
    var $e = Ie(null),
      ri = Ie(null),
      jn = Ie(null),
      Yu = Ie(null);
    function ju(t, e) {
      switch ((ft(jn, e), ft(ri, t), ft($e, null), e.nodeType)) {
        case 9:
        case 11:
          t = (t = e.documentElement) && (t = t.namespaceURI) ? nm(t) : 0;
          break;
        default:
          if (((t = e.tagName), (e = e.namespaceURI)))
            ((e = nm(e)), (t = Pp(e, t)));
          else
            switch (t) {
              case "svg":
                t = 1;
                break;
              case "math":
                t = 2;
                break;
              default:
                t = 0;
            }
      }
      (Ht($e), ft($e, t));
    }
    function da() {
      (Ht($e), Ht(ri), Ht(jn));
    }
    function Vc(t) {
      var e = t.memoizedState;
      (e !== null && ((za._currentValue = e.memoizedState), ft(Yu, t)),
        (e = $e.current));
      var n = Pp(e, t.type);
      e !== n && (ft(ri, t), ft($e, n));
    }
    function Gu(t) {
      (ri.current === t && (Ht($e), Ht(ri)),
        Yu.current === t && (Ht(Yu), (za._currentValue = ml)));
    }
    var nc, Xf;
    function An(t) {
      if (nc === void 0)
        try {
          throw Error();
        } catch (n) {
          var e = n.stack.trim().match(/\n( *(at )?)/);
          ((nc = (e && e[1]) || ""),
            (Xf =
              -1 <
              n.stack.indexOf(`
    at`)
                ? " (<anonymous>)"
                : -1 < n.stack.indexOf("@")
                  ? "@unknown:0:0"
                  : ""));
        }
      return (
        `
` +
        nc +
        t +
        Xf
      );
    }
    var lc = !1;
    function ac(t, e) {
      if (!t || lc) return "";
      lc = !0;
      var n = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var l = {
          DetermineComponentFrameRoot: function () {
            try {
              if (e) {
                var s = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(s.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == "object" && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(s, []);
                  } catch (S) {
                    var m = S;
                  }
                  Reflect.construct(t, [], s);
                } else {
                  try {
                    s.call();
                  } catch (S) {
                    m = S;
                  }
                  s = !1;
                  try {
                    var g = Object.getOwnPropertyDescriptor(
                      t.prototype,
                      "props",
                    );
                    (Object.defineProperty(t.prototype, "props", {
                      configurable: !0,
                      set: function () {
                        throw Error();
                      },
                    }),
                      (s = !0),
                      new t());
                  } finally {
                    s &&
                      (g !== void 0
                        ? Object.defineProperty(t.prototype, "props", g)
                        : delete t.prototype.props);
                  }
                }
              } else {
                try {
                  throw Error();
                } catch (S) {
                  m = S;
                }
                (s = t()) &&
                  typeof s.catch == "function" &&
                  s.catch(function () {});
              }
            } catch (S) {
              if (S && m && typeof S.stack == "string")
                return [S.stack, m.stack];
            }
            return [null, null];
          },
        };
        l.DetermineComponentFrameRoot.displayName =
          "DetermineComponentFrameRoot";
        var a = Object.getOwnPropertyDescriptor(
          l.DetermineComponentFrameRoot,
          "name",
        );
        a &&
          a.configurable &&
          Object.defineProperty(l.DetermineComponentFrameRoot, "name", {
            value: "DetermineComponentFrameRoot",
          });
        var i = l.DetermineComponentFrameRoot(),
          u = i[0],
          o = i[1];
        if (u && o) {
          var f = u.split(`
`),
            h = o.split(`
`);
          for (
            a = l = 0;
            l < f.length && !f[l].includes("DetermineComponentFrameRoot");

          )
            l++;
          for (
            ;
            a < h.length && !h[a].includes("DetermineComponentFrameRoot");

          )
            a++;
          if (l === f.length || a === h.length)
            for (
              l = f.length - 1, a = h.length - 1;
              1 <= l && 0 <= a && f[l] !== h[a];

            )
              a--;
          for (; 1 <= l && 0 <= a; l--, a--)
            if (f[l] !== h[a]) {
              if (l !== 1 || a !== 1)
                do
                  if ((l--, a--, 0 > a || f[l] !== h[a])) {
                    var r =
                      `
` + f[l].replace(" at new ", " at ");
                    return (
                      t.displayName &&
                        r.includes("<anonymous>") &&
                        (r = r.replace("<anonymous>", t.displayName)),
                      r
                    );
                  }
                while (1 <= l && 0 <= a);
              break;
            }
        }
      } finally {
        ((lc = !1), (Error.prepareStackTrace = n));
      }
      return (n = t ? t.displayName || t.name : "") ? An(n) : "";
    }
    function Jh(t, e) {
      switch (t.tag) {
        case 26:
        case 27:
        case 5:
          return An(t.type);
        case 16:
          return An("Lazy");
        case 13:
          return t.child !== e && e !== null
            ? An("Suspense Fallback")
            : An("Suspense");
        case 19:
          return An("SuspenseList");
        case 0:
        case 15:
          return ac(t.type, !1);
        case 11:
          return ac(t.type.render, !1);
        case 1:
          return ac(t.type, !0);
        case 31:
          return An("Activity");
        case 30:
          return An("ViewTransition");
        default:
          return "";
      }
    }
    function Qf(t) {
      try {
        var e = "",
          n = null;
        do ((e += Jh(t, n)), (n = t), (t = t.return));
        while (t);
        return e;
      } catch (l) {
        return (
          `
Error generating stack: ` +
          l.message +
          `
` +
          l.stack
        );
      }
    }
    var Xc = Object.prototype.hasOwnProperty,
      kr = wt.unstable_scheduleCallback,
      ic = wt.unstable_cancelCallback,
      $h = wt.unstable_shouldYield,
      Fh = wt.unstable_requestPaint,
      de = wt.unstable_now,
      Wh = wt.unstable_getCurrentPriorityLevel,
      Dm = wt.unstable_ImmediatePriority,
      Rm = wt.unstable_UserBlockingPriority,
      Lu = wt.unstable_NormalPriority,
      Ih = wt.unstable_LowPriority,
      Um = wt.unstable_IdlePriority,
      Ph = wt.log,
      tg = wt.unstable_setDisableYieldValue,
      Ni = null,
      me = null;
    function Rn(t) {
      if (
        (typeof Ph == "function" && tg(t),
        me && typeof me.setStrictMode == "function")
      )
        try {
          me.setStrictMode(Ni, t);
        } catch {}
    }
    var pe = Math.clz32 ? Math.clz32 : lg,
      eg = Math.log,
      ng = Math.LN2;
    function lg(t) {
      return ((t >>>= 0), t === 0 ? 32 : (31 - ((eg(t) / ng) | 0)) | 0);
    }
    var Pi = 256,
      tu = 262144,
      eu = 4194304;
    function cl(t) {
      var e = t & 42;
      if (e !== 0) return e;
      switch (t & -t) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return t & -t;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return t & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return t;
      }
    }
    function po(t, e, n) {
      var l = t.pendingLanes;
      if (l === 0) return 0;
      var a = 0,
        i = t.suspendedLanes,
        u = t.pingedLanes;
      t = t.warmLanes;
      var o = l & 134217727;
      return (
        o !== 0
          ? ((l = o & ~i),
            l !== 0
              ? (a = cl(l))
              : ((u &= o),
                u !== 0
                  ? (a = cl(u))
                  : n || ((n = o & ~t), n !== 0 && (a = cl(n)))))
          : ((o = l & ~i),
            o !== 0
              ? (a = cl(o))
              : u !== 0
                ? (a = cl(u))
                : n || ((n = l & ~t), n !== 0 && (a = cl(n)))),
        a === 0
          ? 0
          : e !== 0 &&
              e !== a &&
              (e & i) === 0 &&
              ((i = a & -a),
              (n = e & -e),
              i >= n || (i === 32 && (n & 4194048) !== 0))
            ? e
            : a
      );
    }
    function wi(t, e) {
      return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
    }
    function Hm(t, e) {
      (e & 8) !== 0 && (e |= e & 32);
      var n = t.entangledLanes;
      if (n !== 0)
        for (t = t.entanglements, n &= e; 0 < n; ) {
          var l = 31 - pe(n),
            a = 1 << l;
          ((e |= t[l]), (n &= ~a));
        }
      return e;
    }
    function ag(t, e) {
      switch (t) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return e + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function qm() {
      var t = eu;
      return ((eu <<= 1), (eu & 62914560) === 0 && (eu = 4194304), t);
    }
    function uc(t) {
      for (var e = [], n = 0; 31 > n; n++) e.push(t);
      return e;
    }
    function Ai(t, e) {
      ((t.pendingLanes |= e),
        e !== 268435456 &&
          ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
    }
    function ig(t, e, n, l, a, i) {
      var u = t.pendingLanes;
      ((t.pendingLanes = n),
        (t.suspendedLanes = 0),
        (t.pingedLanes = 0),
        (t.warmLanes = 0),
        (t.expiredLanes &= n),
        (t.entangledLanes &= n),
        (t.errorRecoveryDisabledLanes &= n),
        (t.shellSuspendCounter = 0));
      var o = t.entanglements,
        f = t.expirationTimes,
        h = t.hiddenUpdates;
      for (n = u & ~n; 0 < n; ) {
        var r = 31 - pe(n),
          s = 1 << r;
        ((o[r] = 0), (f[r] = -1));
        var m = h[r];
        if (m !== null)
          for (h[r] = null, r = 0; r < m.length; r++) {
            var g = m[r];
            g !== null && (g.lane &= -536870913);
          }
        n &= ~s;
      }
      (l !== 0 && Bm(t, l, 0),
        i !== 0 &&
          a === 0 &&
          t.tag !== 0 &&
          (t.suspendedLanes |= i & ~(u & ~e)));
    }
    function Bm(t, e, n) {
      ((t.pendingLanes |= e), (t.suspendedLanes &= ~e));
      var l = 31 - pe(e);
      ((t.entangledLanes |= e),
        (t.entanglements[l] = t.entanglements[l] | 1073741824 | (n & 261930)));
    }
    function Ym(t, e) {
      var n = (t.entangledLanes |= e);
      for (t = t.entanglements; n; ) {
        var l = 31 - pe(n),
          a = 1 << l;
        ((a & e) | (t[l] & e) && (t[l] |= e), (n &= ~a));
      }
    }
    function jm(t, e) {
      var n = e & -e;
      return (
        (n = (n & 42) !== 0 ? 1 : Kr(n)),
        (n & (t.suspendedLanes | e)) !== 0 ? 0 : n
      );
    }
    function Kr(t) {
      switch (t) {
        case 2:
          t = 1;
          break;
        case 8:
          t = 4;
          break;
        case 32:
          t = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          t = 128;
          break;
        case 268435456:
          t = 134217728;
          break;
        default:
          t = 0;
      }
      return t;
    }
    function Jr(t) {
      return (
        (t &= -t),
        2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
      );
    }
    function Gm() {
      var t = F.p;
      return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : S1(t.type));
    }
    function Zf(t, e) {
      var n = F.p;
      try {
        return ((F.p = t), e());
      } finally {
        F.p = n;
      }
    }
    var yn = Math.random().toString(36).slice(2),
      Rt = "__reactFiber$" + yn,
      ue = "__reactProps$" + yn,
      Ma = "__reactContainer$" + yn,
      kf = "__reactEvents$" + yn,
      ug = "__reactListeners$" + yn,
      og = "__reactHandles$" + yn,
      Kf = "__reactResources$" + yn,
      Oi = "__reactMarker$" + yn,
      Vu = "__reactLoad$" + yn;
    function ho(t) {
      (delete t[Rt], delete t[ue], delete t[ug], delete t[og]);
    }
    function fl(t) {
      var e;
      if ((e = t[Rt])) return e;
      for (var n = t.parentNode; n; ) {
        if ((e = n[Ma] || n[Rt])) {
          if (
            ((n = e.alternate),
            e.child !== null || (n !== null && n.child !== null))
          )
            for (t = sm(t); t !== null; ) {
              if ((n = t[Rt])) return n;
              t = sm(t);
            }
          return e;
        }
        ((t = n), (n = t.parentNode));
      }
      return null;
    }
    function Na(t) {
      if ((t = t[Rt] || t[Ma])) {
        var e = t.tag;
        if (
          e === 5 ||
          e === 6 ||
          e === 13 ||
          e === 31 ||
          e === 26 ||
          e === 27 ||
          e === 3
        )
          return t;
      }
      return null;
    }
    function Ka(t) {
      var e = t.tag;
      if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
      throw Error(N(33));
    }
    function na(t) {
      var e = t[Kf];
      return (
        e ||
          (e = t[Kf] =
            { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        e
      );
    }
    function Ct(t) {
      t[Oi] = !0;
    }
    function Lm(t) {
      t[Vu] = void 0;
    }
    var Vm = new Set(),
      Xm = {};
    function wl(t, e) {
      (ma(t, e), ma(t + "Capture", e));
    }
    function ma(t, e) {
      for (Xm[t] = e, t = 0; t < e.length; t++) Vm.add(e[t]);
    }
    var cg = RegExp(
        "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
      ),
      Jf = {},
      $f = {};
    function rg(t) {
      return Xc.call($f, t)
        ? !0
        : Xc.call(Jf, t)
          ? !1
          : cg.test(t)
            ? ($f[t] = !0)
            : ((Jf[t] = !0), !1);
    }
    var J = !1;
    function Ff() {
      var t = J;
      return ((J = !1), t);
    }
    function yu(t, e, n) {
      if (rg(e))
        if (n === null) t.removeAttribute(e);
        else {
          switch (typeof n) {
            case "undefined":
            case "function":
            case "symbol":
              t.removeAttribute(e);
              return;
            case "boolean":
              var l = e.toLowerCase().slice(0, 5);
              if (l !== "data-" && l !== "aria-") {
                t.removeAttribute(e);
                return;
              }
          }
          t.setAttribute(e, n);
        }
    }
    function nu(t, e, n) {
      if (n === null) t.removeAttribute(e);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            t.removeAttribute(e);
            return;
        }
        t.setAttribute(e, n);
      }
    }
    function on(t, e, n, l) {
      if (l === null) t.removeAttribute(n);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            t.removeAttribute(n);
            return;
        }
        t.setAttributeNS(e, n, l);
      }
    }
    function ce(t) {
      switch (typeof t) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return t;
        case "object":
          return t;
        default:
          return "";
      }
    }
    function Qm(t) {
      var e = t.type;
      return (
        (t = t.nodeName) &&
        t.toLowerCase() === "input" &&
        (e === "checkbox" || e === "radio")
      );
    }
    function sg(t, e, n) {
      var l = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
      if (
        !t.hasOwnProperty(e) &&
        typeof l < "u" &&
        typeof l.get == "function" &&
        typeof l.set == "function"
      ) {
        var a = l.get,
          i = l.set;
        return (
          Object.defineProperty(t, e, {
            configurable: !0,
            get: function () {
              return a.call(this);
            },
            set: function (u) {
              ((n = "" + u), i.call(this, u));
            },
          }),
          Object.defineProperty(t, e, { enumerable: l.enumerable }),
          {
            getValue: function () {
              return n;
            },
            setValue: function (u) {
              n = "" + u;
            },
            stopTracking: function () {
              ((t._valueTracker = null), delete t[e]);
            },
          }
        );
      }
    }
    function Qc(t) {
      if (!t._valueTracker) {
        var e = Qm(t) ? "checked" : "value";
        t._valueTracker = sg(t, e, "" + t[e]);
      }
    }
    function Zm(t) {
      if (!t) return !1;
      var e = t._valueTracker;
      if (!e) return !0;
      var n = e.getValue(),
        l = "";
      return (
        t && (l = Qm(t) ? (t.checked ? "true" : "false") : t.value),
        (t = l),
        t !== n ? (e.setValue(t), !0) : !1
      );
    }
    var fg = /[\n"\\]/g;
    function Te(t) {
      return t.replace(fg, function (e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      });
    }
    function Zc(t, e, n, l, a, i, u, o) {
      ((t.name = ""),
        u != null &&
        typeof u != "function" &&
        typeof u != "symbol" &&
        typeof u != "boolean"
          ? (t.type = u)
          : t.removeAttribute("type"),
        e != null
          ? u === "number"
            ? ((e === 0 && t.value === "") || t.value != e) &&
              (t.value = "" + ce(e))
            : t.value !== "" + ce(e) && (t.value = "" + ce(e))
          : (u !== "submit" && u !== "reset") || t.removeAttribute("value"),
        e != null
          ? u === "number" && t.value == e
            ? oc(t, ce(t.value))
            : oc(t, ce(e))
          : n != null
            ? oc(t, ce(n))
            : l != null && t.removeAttribute("value"),
        a == null && i != null && (t.defaultChecked = !!i),
        a != null &&
          (t.checked = a && typeof a != "function" && typeof a != "symbol"),
        o != null &&
        typeof o != "function" &&
        typeof o != "symbol" &&
        typeof o != "boolean"
          ? (t.name = "" + ce(o))
          : t.removeAttribute("name"));
    }
    function km(t, e, n, l, a, i, u, o) {
      if (
        (i != null &&
          typeof i != "function" &&
          typeof i != "symbol" &&
          typeof i != "boolean" &&
          (t.type = i),
        e != null || n != null)
      ) {
        if (!((i !== "submit" && i !== "reset") || e != null)) {
          Qc(t);
          return;
        }
        ((n = n != null ? "" + ce(n) : ""),
          (e = e != null ? "" + ce(e) : n),
          o || e === t.value || (t.value = e),
          (t.defaultValue = e));
      }
      ((l = l ?? a),
        (l = typeof l != "function" && typeof l != "symbol" && !!l),
        (t.checked = o ? t.checked : !!l),
        (t.defaultChecked = !!l),
        u != null &&
          typeof u != "function" &&
          typeof u != "symbol" &&
          typeof u != "boolean" &&
          (t.name = u),
        Qc(t));
    }
    function oc(t, e) {
      t.defaultValue !== "" + e && (t.defaultValue = "" + e);
    }
    function la(t, e, n, l) {
      if (((t = t.options), e)) {
        e = {};
        for (var a = 0; a < n.length; a++) e["$" + n[a]] = !0;
        for (n = 0; n < t.length; n++)
          ((a = e.hasOwnProperty("$" + t[n].value)),
            t[n].selected !== a && (t[n].selected = a),
            a && l && (t[n].defaultSelected = !0));
      } else {
        for (n = "" + ce(n), e = null, a = 0; a < t.length; a++) {
          if (t[a].value === n) {
            ((t[a].selected = !0), l && (t[a].defaultSelected = !0));
            return;
          }
          e !== null || t[a].disabled || (e = t[a]);
        }
        e !== null && (e.selected = !0);
      }
    }
    function Km(t, e, n) {
      if (
        e != null &&
        ((e = "" + ce(e)), e !== t.value && (t.value = e), n == null)
      ) {
        t.defaultValue !== e && (t.defaultValue = e);
        return;
      }
      t.defaultValue = n != null ? "" + ce(n) : "";
    }
    function Jm(t, e, n, l) {
      if (e == null) {
        if (l != null) {
          if (n != null) throw Error(N(92));
          if (ka(l)) {
            if (1 < l.length) throw Error(N(93));
            l = l[0];
          }
          n = l;
        }
        (n == null && (n = ""), (e = n));
      }
      ((n = ce(e)),
        (t.defaultValue = n),
        (l = t.textContent),
        l === n && l !== "" && l !== null && (t.value = l),
        Qc(t));
    }
    function pa(t, e) {
      if (e) {
        var n = t.firstChild;
        if (n && n === t.lastChild && n.nodeType === 3) {
          n.nodeValue = e;
          return;
        }
      }
      t.textContent = e;
    }
    var dg = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " ",
      ),
    );
    function Wf(t, e, n) {
      var l = e.indexOf("--") === 0;
      n == null || typeof n == "boolean" || n === ""
        ? l
          ? t.setProperty(e, "")
          : e === "float"
            ? (t.cssFloat = "")
            : (t[e] = "")
        : l
          ? t.setProperty(e, n)
          : typeof n != "number" || n === 0 || dg.has(e)
            ? e === "float"
              ? (t.cssFloat = n)
              : (t[e] = ("" + n).trim())
            : (t[e] = n + "px");
    }
    function $m(t, e, n) {
      if (e != null && typeof e != "object") throw Error(N(62));
      if (((t = t.style), n != null)) {
        for (var l in n)
          !n.hasOwnProperty(l) ||
            (e != null && e.hasOwnProperty(l)) ||
            (l.indexOf("--") === 0
              ? t.setProperty(l, "")
              : l === "float"
                ? (t.cssFloat = "")
                : (t[l] = ""),
            (J = !0));
        for (var a in e)
          ((l = e[a]),
            e.hasOwnProperty(a) && n[a] !== l && (Wf(t, a, l), (J = !0)));
      } else for (var i in e) e.hasOwnProperty(i) && Wf(t, i, e[i]);
    }
    function $r(t) {
      if (t.indexOf("-") === -1) return !1;
      switch (t) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return !1;
        default:
          return !0;
      }
    }
    var mg = new Map([
        ["acceptCharset", "accept-charset"],
        ["htmlFor", "for"],
        ["httpEquiv", "http-equiv"],
        ["crossOrigin", "crossorigin"],
        ["accentHeight", "accent-height"],
        ["alignmentBaseline", "alignment-baseline"],
        ["arabicForm", "arabic-form"],
        ["baselineShift", "baseline-shift"],
        ["capHeight", "cap-height"],
        ["clipPath", "clip-path"],
        ["clipRule", "clip-rule"],
        ["colorInterpolation", "color-interpolation"],
        ["colorInterpolationFilters", "color-interpolation-filters"],
        ["colorProfile", "color-profile"],
        ["colorRendering", "color-rendering"],
        ["dominantBaseline", "dominant-baseline"],
        ["enableBackground", "enable-background"],
        ["fillOpacity", "fill-opacity"],
        ["fillRule", "fill-rule"],
        ["floodColor", "flood-color"],
        ["floodOpacity", "flood-opacity"],
        ["fontFamily", "font-family"],
        ["fontSize", "font-size"],
        ["fontSizeAdjust", "font-size-adjust"],
        ["fontStretch", "font-stretch"],
        ["fontStyle", "font-style"],
        ["fontVariant", "font-variant"],
        ["fontWeight", "font-weight"],
        ["glyphName", "glyph-name"],
        ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
        ["glyphOrientationVertical", "glyph-orientation-vertical"],
        ["horizAdvX", "horiz-adv-x"],
        ["horizOriginX", "horiz-origin-x"],
        ["imageRendering", "image-rendering"],
        ["letterSpacing", "letter-spacing"],
        ["lightingColor", "lighting-color"],
        ["markerEnd", "marker-end"],
        ["markerMid", "marker-mid"],
        ["markerStart", "marker-start"],
        ["maskType", "mask-type"],
        ["overlinePosition", "overline-position"],
        ["overlineThickness", "overline-thickness"],
        ["paintOrder", "paint-order"],
        ["panose-1", "panose-1"],
        ["pointerEvents", "pointer-events"],
        ["renderingIntent", "rendering-intent"],
        ["shapeRendering", "shape-rendering"],
        ["stopColor", "stop-color"],
        ["stopOpacity", "stop-opacity"],
        ["strikethroughPosition", "strikethrough-position"],
        ["strikethroughThickness", "strikethrough-thickness"],
        ["strokeDasharray", "stroke-dasharray"],
        ["strokeDashoffset", "stroke-dashoffset"],
        ["strokeLinecap", "stroke-linecap"],
        ["strokeLinejoin", "stroke-linejoin"],
        ["strokeMiterlimit", "stroke-miterlimit"],
        ["strokeOpacity", "stroke-opacity"],
        ["strokeWidth", "stroke-width"],
        ["textAnchor", "text-anchor"],
        ["textDecoration", "text-decoration"],
        ["textRendering", "text-rendering"],
        ["transformOrigin", "transform-origin"],
        ["underlinePosition", "underline-position"],
        ["underlineThickness", "underline-thickness"],
        ["unicodeBidi", "unicode-bidi"],
        ["unicodeRange", "unicode-range"],
        ["unitsPerEm", "units-per-em"],
        ["vAlphabetic", "v-alphabetic"],
        ["vHanging", "v-hanging"],
        ["vIdeographic", "v-ideographic"],
        ["vMathematical", "v-mathematical"],
        ["vectorEffect", "vector-effect"],
        ["vertAdvY", "vert-adv-y"],
        ["vertOriginX", "vert-origin-x"],
        ["vertOriginY", "vert-origin-y"],
        ["wordSpacing", "word-spacing"],
        ["writingMode", "writing-mode"],
        ["xmlnsXlink", "xmlns:xlink"],
        ["xHeight", "x-height"],
      ]),
      pg =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function xu(t) {
      return pg.test("" + t)
        ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
        : t;
    }
    function ke() {}
    var kc = null;
    function Fr(t) {
      return (
        (t = t.target || t.srcElement || window),
        t.correspondingUseElement && (t = t.correspondingUseElement),
        t.nodeType === 3 ? t.parentNode : t
      );
    }
    var Kl = null,
      aa = null;
    function If(t) {
      var e = Na(t);
      if (e && (t = e.stateNode)) {
        var n = t[ue] || null;
        t: switch (((t = e.stateNode), e.type)) {
          case "input":
            if (
              (Zc(
                t,
                n.value,
                n.defaultValue,
                n.defaultValue,
                n.checked,
                n.defaultChecked,
                n.type,
                n.name,
              ),
              (e = n.name),
              n.type === "radio" && e != null)
            ) {
              for (n = t; n.parentNode; ) n = n.parentNode;
              for (
                n = n.querySelectorAll(
                  'input[name="' + Te("" + e) + '"][type="radio"]',
                ),
                  e = 0;
                e < n.length;
                e++
              ) {
                var l = n[e];
                if (l !== t && l.form === t.form) {
                  var a = l[ue] || null;
                  if (!a) throw Error(N(90));
                  Zc(
                    l,
                    a.value,
                    a.defaultValue,
                    a.defaultValue,
                    a.checked,
                    a.defaultChecked,
                    a.type,
                    a.name,
                  );
                }
              }
              for (e = 0; e < n.length; e++)
                ((l = n[e]), l.form === t.form && Zm(l));
            }
            break t;
          case "textarea":
            Km(t, n.value, n.defaultValue);
            break t;
          case "select":
            ((e = n.value), e != null && la(t, !!n.multiple, e, !1));
        }
      }
    }
    var cc = !1;
    function Fm(t, e, n) {
      if (cc) return t(e, n);
      cc = !0;
      try {
        var l = t(e);
        return l;
      } finally {
        if (
          ((cc = !1),
          (Kl !== null || aa !== null) &&
            (Oo(), Kl && ((e = Kl), (t = aa), (aa = Kl = null), If(e), t)))
        )
          for (e = 0; e < t.length; e++) If(t[e]);
      }
    }
    function si(t, e) {
      var n = t.stateNode;
      if (n === null) return null;
      var l = n[ue] || null;
      if (l === null) return null;
      n = l[e];
      t: switch (e) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          ((l = !l.disabled) ||
            ((t = t.type),
            (l = !(
              t === "button" ||
              t === "input" ||
              t === "select" ||
              t === "textarea"
            ))),
            (t = !l));
          break t;
        default:
          t = !1;
      }
      if (t) return null;
      if (n && typeof n != "function") throw Error(N(231, e, typeof n));
      return n;
    }
    var mn = !(
        typeof window > "u" ||
        typeof window.document > "u" ||
        typeof window.document.createElement > "u"
      ),
      Kc = !1;
    if (mn)
      try {
        ((Yl = {}),
          Object.defineProperty(Yl, "passive", {
            get: function () {
              Kc = !0;
            },
          }),
          window.addEventListener("test", Yl, Yl),
          window.removeEventListener("test", Yl, Yl));
      } catch {
        Kc = !1;
      }
    var Yl,
      Un = null,
      Wr = null,
      Su = null;
    function Wm() {
      if (Su) return Su;
      var t,
        e = Wr,
        n = e.length,
        l,
        a = "value" in Un ? Un.value : Un.textContent,
        i = a.length;
      for (t = 0; t < n && e[t] === a[t]; t++);
      var u = n - t;
      for (l = 1; l <= u && e[n - l] === a[i - l]; l++);
      return (Su = a.slice(t, 1 < l ? 1 - l : void 0));
    }
    function zu(t) {
      var e = t.keyCode;
      return (
        "charCode" in t
          ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
          : (t = e),
        t === 10 && (t = 13),
        32 <= t || t === 13 ? t : 0
      );
    }
    function lu() {
      return !0;
    }
    function Pf() {
      return !1;
    }
    function $t(t) {
      function e(n, l, a, i, u) {
        ((this._reactName = n),
          (this._targetInst = a),
          (this.type = l),
          (this.nativeEvent = i),
          (this.target = u),
          (this.currentTarget = null));
        for (var o in t)
          t.hasOwnProperty(o) && ((n = t[o]), (this[o] = n ? n(i) : i[o]));
        return (
          (this.isDefaultPrevented = (
            i.defaultPrevented != null
              ? i.defaultPrevented
              : i.returnValue === !1
          )
            ? lu
            : Pf),
          (this.isPropagationStopped = Pf),
          this
        );
      }
      return (
        ot(e.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n &&
              (n.preventDefault
                ? n.preventDefault()
                : typeof n.returnValue != "unknown" && (n.returnValue = !1),
              (this.isDefaultPrevented = lu));
          },
          stopPropagation: function () {
            var n = this.nativeEvent;
            n &&
              (n.stopPropagation
                ? n.stopPropagation()
                : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
              (this.isPropagationStopped = lu));
          },
          persist: function () {},
          isPersistent: lu,
        }),
        e
      );
    }
    var tl = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (t) {
          return t.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      go = $t(tl),
      Ci = ot({}, tl, { view: 0, detail: 0 }),
      hg = $t(Ci),
      rc,
      sc,
      Ga,
      vo = ot({}, Ci, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: Ir,
        button: 0,
        buttons: 0,
        relatedTarget: function (t) {
          return t.relatedTarget === void 0
            ? t.fromElement === t.srcElement
              ? t.toElement
              : t.fromElement
            : t.relatedTarget;
        },
        movementX: function (t) {
          return "movementX" in t
            ? t.movementX
            : (t !== Ga &&
                (Ga && t.type === "mousemove"
                  ? ((rc = t.screenX - Ga.screenX),
                    (sc = t.screenY - Ga.screenY))
                  : (sc = rc = 0),
                (Ga = t)),
              rc);
        },
        movementY: function (t) {
          return "movementY" in t ? t.movementY : sc;
        },
      }),
      td = $t(vo),
      gg = ot({}, vo, { dataTransfer: 0 }),
      vg = $t(gg),
      bg = ot({}, Ci, { relatedTarget: 0 }),
      fc = $t(bg),
      yg = ot({}, tl, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      xg = $t(yg),
      Sg = ot({}, tl, {
        clipboardData: function (t) {
          return "clipboardData" in t ? t.clipboardData : window.clipboardData;
        },
      }),
      zg = $t(Sg),
      Tg = ot({}, tl, { data: 0 }),
      ed = $t(Tg),
      Eg = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified",
      },
      Mg = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta",
      },
      Ng = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey",
      };
    function wg(t) {
      var e = this.nativeEvent;
      return e.getModifierState
        ? e.getModifierState(t)
        : (t = Ng[t])
          ? !!e[t]
          : !1;
    }
    function Ir() {
      return wg;
    }
    var Ag = ot({}, Ci, {
        key: function (t) {
          if (t.key) {
            var e = Eg[t.key] || t.key;
            if (e !== "Unidentified") return e;
          }
          return t.type === "keypress"
            ? ((t = zu(t)), t === 13 ? "Enter" : String.fromCharCode(t))
            : t.type === "keydown" || t.type === "keyup"
              ? Mg[t.keyCode] || "Unidentified"
              : "";
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: Ir,
        charCode: function (t) {
          return t.type === "keypress" ? zu(t) : 0;
        },
        keyCode: function (t) {
          return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
        },
        which: function (t) {
          return t.type === "keypress"
            ? zu(t)
            : t.type === "keydown" || t.type === "keyup"
              ? t.keyCode
              : 0;
        },
      }),
      Og = $t(Ag),
      Cg = ot({}, vo, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0,
      }),
      nd = $t(Cg),
      _g = ot({}, tl, { submitter: 0 }),
      Dg = $t(_g),
      Rg = ot({}, Ci, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: Ir,
      }),
      Ug = $t(Rg),
      Hg = ot({}, tl, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
      qg = $t(Hg),
      Bg = ot({}, vo, {
        deltaX: function (t) {
          return "deltaX" in t
            ? t.deltaX
            : "wheelDeltaX" in t
              ? -t.wheelDeltaX
              : 0;
        },
        deltaY: function (t) {
          return "deltaY" in t
            ? t.deltaY
            : "wheelDeltaY" in t
              ? -t.wheelDeltaY
              : "wheelDelta" in t
                ? -t.wheelDelta
                : 0;
        },
        deltaZ: 0,
        deltaMode: 0,
      }),
      Yg = $t(Bg),
      jg = ot({}, tl, { newState: 0, oldState: 0, source: 0 }),
      Gg = $t(jg),
      Lg = [9, 13, 27, 32],
      Pr = mn && "CompositionEvent" in window,
      Fa = null;
    mn && "documentMode" in document && (Fa = document.documentMode);
    var Vg = mn && "TextEvent" in window && !Fa,
      Im = mn && (!Pr || (Fa && 8 < Fa && 11 >= Fa)),
      ld = " ",
      ad = !1;
    function Pm(t, e) {
      switch (t) {
        case "keyup":
          return Lg.indexOf(e.keyCode) !== -1;
        case "keydown":
          return e.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function t0(t) {
      return (
        (t = t.detail),
        typeof t == "object" && "data" in t ? t.data : null
      );
    }
    var Jl = !1;
    function Xg(t, e) {
      switch (t) {
        case "compositionend":
          return t0(e);
        case "keypress":
          return e.which !== 32 ? null : ((ad = !0), ld);
        case "textInput":
          return ((t = e.data), t === ld && ad ? null : t);
        default:
          return null;
      }
    }
    function Qg(t, e) {
      if (Jl)
        return t === "compositionend" || (!Pr && Pm(t, e))
          ? ((t = Wm()), (Su = Wr = Un = null), (Jl = !1), t)
          : null;
      switch (t) {
        case "paste":
          return null;
        case "keypress":
          if (
            !(e.ctrlKey || e.altKey || e.metaKey) ||
            (e.ctrlKey && e.altKey)
          ) {
            if (e.char && 1 < e.char.length) return e.char;
            if (e.which) return String.fromCharCode(e.which);
          }
          return null;
        case "compositionend":
          return Im && e.locale !== "ko" ? null : e.data;
        default:
          return null;
      }
    }
    var Zg = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0,
    };
    function id(t) {
      var e = t && t.nodeName && t.nodeName.toLowerCase();
      return e === "input" ? !!Zg[t.type] : e === "textarea";
    }
    function e0(t, e, n, l) {
      (Kl ? (aa ? aa.push(l) : (aa = [l])) : (Kl = l),
        (e = so(e, "onChange")),
        0 < e.length &&
          ((n = new go("onChange", "change", null, n, l)),
          t.push({ event: n, listeners: e })));
    }
    var Wa = null,
      fi = null;
    function kg(t) {
      Fp(t, 0);
    }
    function bo(t) {
      var e = Ka(t);
      if (Zm(e)) return t;
    }
    function ud(t, e) {
      if (t === "change") return e;
    }
    var n0 = !1;
    mn &&
      (mn
        ? ((iu = "oninput" in document),
          iu ||
            ((dc = document.createElement("div")),
            dc.setAttribute("oninput", "return;"),
            (iu = typeof dc.oninput == "function")),
          (au = iu))
        : (au = !1),
      (n0 = au && (!document.documentMode || 9 < document.documentMode)));
    var au, iu, dc;
    function od() {
      Wa && (Wa.detachEvent("onpropertychange", l0), (fi = Wa = null));
    }
    function l0(t) {
      if (t.propertyName === "value" && bo(fi)) {
        var e = [];
        (e0(e, fi, t, Fr(t)), Fm(kg, e));
      }
    }
    function Kg(t, e, n) {
      t === "focusin"
        ? (od(), (Wa = e), (fi = n), Wa.attachEvent("onpropertychange", l0))
        : t === "focusout" && od();
    }
    function Jg(t) {
      if (t === "selectionchange" || t === "keyup" || t === "keydown")
        return bo(fi);
    }
    function $g(t, e) {
      if (t === "click") return bo(e);
    }
    function Fg(t, e) {
      if (t === "input" || t === "change") return bo(e);
    }
    function Wg(t, e) {
      return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
    }
    var ge = typeof Object.is == "function" ? Object.is : Wg;
    function di(t, e) {
      if (ge(t, e)) return !0;
      if (
        typeof t != "object" ||
        t === null ||
        typeof e != "object" ||
        e === null
      )
        return !1;
      var n = Object.keys(t),
        l = Object.keys(e);
      if (n.length !== l.length) return !1;
      for (l = 0; l < n.length; l++) {
        var a = n[l];
        if (!Xc.call(e, a) || !ge(t[a], e[a])) return !1;
      }
      return !0;
    }
    function Jc(t) {
      if (
        ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
      )
        return null;
      try {
        return t.activeElement || t.body;
      } catch {
        return t.body;
      }
    }
    function cd(t) {
      for (; t && t.firstChild; ) t = t.firstChild;
      return t;
    }
    function rd(t, e) {
      var n = cd(t);
      t = 0;
      for (var l; n; ) {
        if (n.nodeType === 3) {
          if (((l = t + n.textContent.length), t <= e && l >= e))
            return { node: n, offset: e - t };
          t = l;
        }
        t: {
          for (; n; ) {
            if (n.nextSibling) {
              n = n.nextSibling;
              break t;
            }
            n = n.parentNode;
          }
          n = void 0;
        }
        n = cd(n);
      }
    }
    function a0(t, e) {
      return t && e
        ? t === e
          ? !0
          : t && t.nodeType === 3
            ? !1
            : e && e.nodeType === 3
              ? a0(t, e.parentNode)
              : "contains" in t
                ? t.contains(e)
                : t.compareDocumentPosition
                  ? !!(t.compareDocumentPosition(e) & 16)
                  : !1
        : !1;
    }
    function i0(t) {
      t =
        t != null &&
        t.ownerDocument != null &&
        t.ownerDocument.defaultView != null
          ? t.ownerDocument.defaultView
          : window;
      for (var e = Jc(t.document); e instanceof t.HTMLIFrameElement; ) {
        try {
          var n = typeof e.contentWindow.location.href == "string";
        } catch {
          n = !1;
        }
        if (n) t = e.contentWindow;
        else break;
        e = Jc(t.document);
      }
      return e;
    }
    function ts(t) {
      var e = t && t.nodeName && t.nodeName.toLowerCase();
      return (
        e &&
        ((e === "input" &&
          (t.type === "text" ||
            t.type === "search" ||
            t.type === "tel" ||
            t.type === "url" ||
            t.type === "password")) ||
          e === "textarea" ||
          t.contentEditable === "true")
      );
    }
    var Ig = mn && "documentMode" in document && 11 >= document.documentMode,
      $l = null,
      $c = null,
      Ia = null,
      Fc = !1;
    function sd(t, e, n) {
      var l =
        n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
      Fc ||
        $l == null ||
        $l !== Jc(l) ||
        ((l = $l),
        "selectionStart" in l && ts(l)
          ? (l = { start: l.selectionStart, end: l.selectionEnd })
          : ((l = (
              (l.ownerDocument && l.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (l = {
              anchorNode: l.anchorNode,
              anchorOffset: l.anchorOffset,
              focusNode: l.focusNode,
              focusOffset: l.focusOffset,
            })),
        (Ia && di(Ia, l)) ||
          ((Ia = l),
          (l = so($c, "onSelect")),
          0 < l.length &&
            ((e = new go("onSelect", "select", null, e, n)),
            t.push({ event: e, listeners: l }),
            (e.target = $l))));
    }
    function ul(t, e) {
      var n = {};
      return (
        (n[t.toLowerCase()] = e.toLowerCase()),
        (n["Webkit" + t] = "webkit" + e),
        (n["Moz" + t] = "moz" + e),
        n
      );
    }
    var Fl = {
        animationend: ul("Animation", "AnimationEnd"),
        animationiteration: ul("Animation", "AnimationIteration"),
        animationstart: ul("Animation", "AnimationStart"),
        transitionrun: ul("Transition", "TransitionRun"),
        transitionstart: ul("Transition", "TransitionStart"),
        transitioncancel: ul("Transition", "TransitionCancel"),
        transitionend: ul("Transition", "TransitionEnd"),
      },
      mc = {},
      u0 = {};
    mn &&
      ((u0 = document.createElement("div").style),
      "AnimationEvent" in window ||
        (delete Fl.animationend.animation,
        delete Fl.animationiteration.animation,
        delete Fl.animationstart.animation),
      "TransitionEvent" in window || delete Fl.transitionend.transition);
    function Al(t) {
      if (mc[t]) return mc[t];
      if (!Fl[t]) return t;
      var e = Fl[t],
        n;
      for (n in e) if (e.hasOwnProperty(n) && n in u0) return (mc[t] = e[n]);
      return t;
    }
    var o0 = Al("animationend"),
      c0 = Al("animationiteration"),
      r0 = Al("animationstart"),
      Pg = Al("transitionrun"),
      tv = Al("transitionstart"),
      ev = Al("transitioncancel"),
      s0 = Al("transitionend"),
      f0 = new Map(),
      Wc =
        "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
          " ",
        );
    Wc.push("scrollEnd");
    function Re(t, e) {
      (f0.set(t, e), wl(e, [t]));
    }
    var nv = 0;
    function pn(t, e) {
      if (t.name != null && t.name !== "auto") return t.name;
      if (e.autoName !== null) return e.autoName;
      t = De.identifierPrefix;
      var n = nv++;
      return ((t = "_" + t + "t_" + n.toString(32) + "_"), (e.autoName = t));
    }
    function fd(t) {
      if (t == null || typeof t == "string") return t;
      var e = null,
        n = fa;
      if (n !== null)
        for (var l = 0; l < n.length; l++) {
          var a = t[n[l]];
          if (a != null) {
            if (a === "none") return "none";
            e = e == null ? a : e + (" " + a);
          }
        }
      return e ?? t.default;
    }
    function xn(t, e) {
      return (
        (t = fd(t)),
        (e = fd(e)),
        e == null ? (t === "auto" ? null : t) : e === "auto" ? null : e
      );
    }
    var Xu =
        typeof reportError == "function"
          ? reportError
          : function (t) {
              if (
                typeof window == "object" &&
                typeof window.ErrorEvent == "function"
              ) {
                var e = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof t == "object" &&
                    t !== null &&
                    typeof t.message == "string"
                      ? String(t.message)
                      : String(t),
                  error: t,
                });
                if (!window.dispatchEvent(e)) return;
              } else if (
                typeof process == "object" &&
                typeof process.emit == "function"
              ) {
                process.emit("uncaughtException", t);
                return;
              }
              console.error(t);
            },
      xe = [],
      Wl = 0,
      es = 0;
    function yo() {
      for (var t = Wl, e = (es = Wl = 0); e < t; ) {
        var n = xe[e];
        xe[e++] = null;
        var l = xe[e];
        xe[e++] = null;
        var a = xe[e];
        xe[e++] = null;
        var i = xe[e];
        if (((xe[e++] = null), l !== null && a !== null)) {
          var u = l.pending;
          (u === null ? (a.next = a) : ((a.next = u.next), (u.next = a)),
            (l.pending = a));
        }
        i !== 0 && d0(n, a, i);
      }
    }
    function xo(t, e, n, l) {
      ((xe[Wl++] = t),
        (xe[Wl++] = e),
        (xe[Wl++] = n),
        (xe[Wl++] = l),
        (es |= l),
        (t.lanes |= l),
        (t = t.alternate),
        t !== null && (t.lanes |= l));
    }
    function ns(t, e, n, l) {
      return (xo(t, e, n, l), Qu(t));
    }
    function Ol(t, e) {
      return (xo(t, null, null, e), Qu(t));
    }
    function d0(t, e, n) {
      t.lanes |= n;
      var l = t.alternate;
      l !== null && (l.lanes |= n);
      for (var a = !1, i = t.return; i !== null; )
        ((i.childLanes |= n),
          (l = i.alternate),
          l !== null && (l.childLanes |= n),
          i.tag === 22 &&
            ((t = i.stateNode), t === null || t._visibility & 1 || (a = !0)),
          (t = i),
          (i = i.return));
      return t.tag === 3
        ? ((i = t.stateNode),
          a &&
            e !== null &&
            ((a = 31 - pe(n)),
            (t = i.hiddenUpdates),
            (l = t[a]),
            l === null ? (t[a] = [e]) : l.push(e),
            (e.lane = n | 536870912)),
          i)
        : null;
    }
    function Qu(t) {
      if (50 < ci) throw ((ci = 0), (Du = null), Error(N(185)));
      for (var e = t.return; e !== null; ) ((t = e), (e = t.return));
      return t.tag === 3 ? t.stateNode : null;
    }
    var Il = {};
    function lv(t, e, n, l) {
      ((this.tag = t),
        (this.key = n),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = e),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = l),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function le(t, e, n, l) {
      return new lv(t, e, n, l);
    }
    function ls(t) {
      return ((t = t.prototype), !(!t || !t.isReactComponent));
    }
    function fn(t, e) {
      var n = t.alternate;
      return (
        n === null
          ? ((n = le(t.tag, e, t.key, t.mode)),
            (n.elementType = t.elementType),
            (n.type = t.type),
            (n.stateNode = t.stateNode),
            (n.alternate = t),
            (t.alternate = n))
          : ((n.pendingProps = e),
            (n.type = t.type),
            (n.flags = 0),
            (n.subtreeFlags = 0),
            (n.deletions = null)),
        (n.flags = t.flags & 1206910976),
        (n.childLanes = t.childLanes),
        (n.lanes = t.lanes),
        (n.child = t.child),
        (n.memoizedProps = t.memoizedProps),
        (n.memoizedState = t.memoizedState),
        (n.updateQueue = t.updateQueue),
        (e = t.dependencies),
        (n.dependencies =
          e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
        (n.sibling = t.sibling),
        (n.index = t.index),
        (n.ref = t.ref),
        (n.refCleanup = t.refCleanup),
        n
      );
    }
    function m0(t, e) {
      t.flags &= 1206910978;
      var n = t.alternate;
      return (
        n === null
          ? ((t.childLanes = 0),
            (t.lanes = e),
            (t.child = null),
            (t.subtreeFlags = 0),
            (t.memoizedProps = null),
            (t.memoizedState = null),
            (t.updateQueue = null),
            (t.dependencies = null),
            (t.stateNode = null))
          : ((t.childLanes = n.childLanes),
            (t.lanes = n.lanes),
            (t.child = n.child),
            (t.subtreeFlags = 0),
            (t.deletions = null),
            (t.memoizedProps = n.memoizedProps),
            (t.memoizedState = n.memoizedState),
            (t.updateQueue = n.updateQueue),
            (t.type = n.type),
            (e = n.dependencies),
            (t.dependencies =
              e === null
                ? null
                : { lanes: e.lanes, firstContext: e.firstContext })),
        t
      );
    }
    function Tu(t, e, n, l, a, i) {
      var u = 0;
      if (((l = t), typeof l == "function")) ls(l) && (u = 1);
      else if (typeof l == "string")
        u = Ob(t, n, $e.current)
          ? 26
          : t === "html" || t === "head" || t === "body"
            ? 27
            : 5;
      else
        t: switch (l) {
          case Yc:
            return (
              (t = le(31, n, e, a)),
              (t.elementType = Yc),
              (t.lanes = i),
              t
            );
          case Zl:
            return pl(n.children, a, i, e);
          case Cm:
            ((u = 8), (a |= 24));
            break;
          case Hc:
            return (
              (t = le(12, n, e, a | 2)),
              (t.elementType = Hc),
              (t.lanes = i),
              t
            );
          case qc:
            return (
              (t = le(13, n, e, a)),
              (t.elementType = qc),
              (t.lanes = i),
              t
            );
          case Bc:
            return (
              (t = le(19, n, e, a)),
              (t.elementType = Bc),
              (t.lanes = i),
              t
            );
          case Qh:
          case jc:
            return (
              (t = a | 32),
              (t = le(30, n, e, t)),
              (t.elementType = jc),
              (t.lanes = i),
              (t.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
              t
            );
          default:
            if (typeof l == "object" && l !== null)
              switch (l.$$typeof) {
                case Ze:
                  u = 10;
                  break t;
                case _m:
                  u = 9;
                  break t;
                case Qr:
                  u = 11;
                  break t;
                case Zr:
                  u = 14;
                  break t;
                case Cn:
                  ((u = 16), (l = null));
                  break t;
              }
            ((u = 29),
              (n = Error(N(130, t === null ? "null" : typeof t, ""))),
              (l = null));
        }
      return (
        (e = le(u, n, e, a)),
        (e.elementType = t),
        (e.type = l),
        (e.lanes = i),
        e
      );
    }
    function pl(t, e, n, l) {
      return ((t = le(7, t, l, e)), (t.lanes = n), t);
    }
    function pc(t, e, n) {
      return ((t = le(6, t, null, e)), (t.lanes = n), t);
    }
    function p0(t) {
      var e = le(18, null, null, 0);
      return ((e.stateNode = t), e);
    }
    function hc(t, e, n) {
      return (
        (e = le(4, t.children !== null ? t.children : [], t.key, e)),
        (e.lanes = n),
        (e.stateNode = {
          containerInfo: t.containerInfo,
          pendingChildren: null,
          implementation: t.implementation,
        }),
        e
      );
    }
    var dd = new WeakMap();
    function Ee(t, e) {
      if (typeof t == "object" && t !== null) {
        var n = dd.get(t);
        return n !== void 0
          ? n
          : ((e = { value: t, source: e, stack: Qf(e) }), dd.set(t, e), e);
      }
      return { value: t, source: e, stack: Qf(e) };
    }
    var Pl = [],
      ta = 0,
      Zu = null,
      mi = 0,
      Se = [],
      ze = 0,
      $n = null,
      Ke = 1,
      Je = "";
    function rn(t, e) {
      ((Pl[ta++] = mi), (Pl[ta++] = Zu), (Zu = t), (mi = e));
    }
    function h0(t, e, n) {
      ((Se[ze++] = Ke), (Se[ze++] = Je), (Se[ze++] = $n), ($n = t));
      var l = Ke;
      t = Je;
      var a = 32 - pe(l) - 1;
      ((l &= ~(1 << a)), (n += 1));
      var i = 32 - pe(e) + a;
      if (30 < i) {
        var u = a - (a % 5);
        ((i = (l & ((1 << u) - 1)).toString(32)),
          (l >>= u),
          (a -= u),
          (Ke = (1 << (32 - pe(e) + a)) | (n << a) | l),
          (Je = i + t));
      } else ((Ke = (1 << i) | (n << a) | l), (Je = t));
    }
    function So(t) {
      t.return !== null && (rn(t, 1), h0(t, 1, 0));
    }
    function as(t) {
      for (; t === Zu; )
        ((Zu = Pl[--ta]), (Pl[ta] = null), (mi = Pl[--ta]), (Pl[ta] = null));
      for (; t === $n; )
        (($n = Se[--ze]),
          (Se[ze] = null),
          (Je = Se[--ze]),
          (Se[ze] = null),
          (Ke = Se[--ze]),
          (Se[ze] = null));
    }
    function g0(t, e) {
      ((Se[ze++] = Ke),
        (Se[ze++] = Je),
        (Se[ze++] = $n),
        (Ke = e.id),
        (Je = e.overflow),
        ($n = t));
    }
    var _t = null,
      st = null,
      V = !1,
      Gn = null,
      Me = !1,
      Ic = Error(N(519));
    function Fn(t) {
      var e = Error(
        N(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1]
            ? "text"
            : "HTML",
          "",
        ),
      );
      throw (pi(Ee(e, t)), Ic);
    }
    function md(t) {
      var e = t.stateNode,
        n = t.type,
        l = t.memoizedProps;
      switch (((e[Rt] = t), (e[ue] = l), n)) {
        case "dialog":
          (Q("cancel", e), Q("close", e));
          break;
        case "iframe":
        case "object":
        case "embed":
          Q("load", e);
          break;
        case "video":
        case "audio":
          for (n = 0; n < bi.length; n++) Q(bi[n], e);
          break;
        case "source":
          Q("error", e);
          break;
        case "img":
        case "image":
        case "link":
          (Q("error", e), Q("load", e));
          break;
        case "details":
          Q("toggle", e);
          break;
        case "input":
          (Q("invalid", e),
            km(
              e,
              l.value,
              l.defaultValue,
              l.checked,
              l.defaultChecked,
              l.type,
              l.name,
              !0,
            ));
          break;
        case "select":
          Q("invalid", e);
          break;
        case "textarea":
          (Q("invalid", e), Jm(e, l.value, l.defaultValue, l.children));
      }
      ((n = l.children),
        (typeof n != "string" &&
          typeof n != "number" &&
          typeof n != "bigint") ||
        e.textContent === "" + n ||
        l.suppressHydrationWarning === !0 ||
        Ip(e.textContent, n)
          ? (l.popover != null && (Q("beforetoggle", e), Q("toggle", e)),
            l.onScroll != null && Q("scroll", e),
            l.onScrollEnd != null && Q("scrollend", e),
            l.onClick != null && (e.onclick = ke),
            (e = !0))
          : (e = !1),
        e || Fn(t, !0));
    }
    function ku(t) {
      for (_t = t.return; _t; )
        switch (_t.tag) {
          case 5:
          case 31:
          case 13:
            Me = !1;
            return;
          case 27:
          case 3:
            Me = !0;
            return;
          default:
            _t = _t.return;
        }
    }
    function jl(t) {
      if (t !== _t) return !1;
      if (!V) return (ku(t), (V = !0), !1);
      var e = t.tag,
        n;
      if (
        ((n = e !== 3 && e !== 27) &&
          ((n = e === 5) &&
            ((n = t.type),
            (n =
              !(n !== "form" && n !== "button") ||
              qr(t.type, t.memoizedProps))),
          (n = !n)),
        n && st && Fn(t),
        ku(t),
        e === 13)
      ) {
        if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
          throw Error(N(317));
        st = rm(t);
      } else if (e === 31) {
        if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
          throw Error(N(317));
        st = rm(t);
      } else
        e === 27
          ? ((e = st),
            el(t.type) ? ((t = Gr), (Gr = null), (st = t)) : (st = e))
          : (st = _t ? Ne(t.stateNode.nextSibling) : null);
      return !0;
    }
    function bl() {
      ((st = _t = null), (V = !1));
    }
    function gc() {
      var t = Gn;
      return (
        t !== null &&
          (ee === null ? (ee = t) : ee.push.apply(ee, t), (Gn = null)),
        t
      );
    }
    function pi(t) {
      Gn === null ? (Gn = [t]) : Gn.push(t);
    }
    var Pc = Ie(null),
      Cl = null,
      sn = null;
    function Hn(t, e, n) {
      (ft(Pc, e._currentValue), (e._currentValue = n));
    }
    function dn(t) {
      ((t._currentValue = Pc.current), Ht(Pc));
    }
    function Eu(t, e, n) {
      for (; t !== null; ) {
        var l = t.alternate;
        if (
          ((t.childLanes & e) !== e
            ? ((t.childLanes |= e), l !== null && (l.childLanes |= e))
            : l !== null && (l.childLanes & e) !== e && (l.childLanes |= e),
          t === n)
        )
          break;
        t = t.return;
      }
    }
    function tr(t, e, n, l) {
      var a = t.child;
      for (a !== null && (a.return = t); a !== null; ) {
        var i = a.dependencies;
        if (i !== null) {
          var u = a.child;
          i = i.firstContext;
          t: for (; i !== null; ) {
            var o = i;
            i = a;
            for (var f = 0; f < e.length; f++)
              if (o.context === e[f]) {
                ((i.lanes |= n),
                  (o = i.alternate),
                  o !== null && (o.lanes |= n),
                  Eu(i.return, n, t),
                  l || (u = null));
                break t;
              }
            i = o.next;
          }
        } else if (a.tag === 18) {
          if (((u = a.return), u === null)) throw Error(N(341));
          ((u.lanes |= n),
            (i = u.alternate),
            i !== null && (i.lanes |= n),
            Eu(u, n, t),
            (u = null));
        } else
          a.tag === 13 &&
          a.memoizedState !== null &&
          a.memoizedState.dehydrated === null
            ? ((a.lanes |= n),
              (u = a.alternate),
              u !== null && (u.lanes |= n),
              Eu(a.return, n, t),
              (u = a.child),
              (u = u !== null ? u.sibling : null))
            : (u = a.child);
        if (u !== null) u.return = a;
        else
          for (u = a; u !== null; ) {
            if (u === t) {
              u = null;
              break;
            }
            if (((a = u.sibling), a !== null)) {
              ((a.return = u.return), (u = a));
              break;
            }
            u = u.return;
          }
        a = u;
      }
    }
    function yl(t, e, n, l) {
      t = null;
      for (var a = e, i = !1; a !== null; ) {
        if (!i) {
          if ((a.flags & 524288) !== 0) i = !0;
          else if ((a.flags & 262144) !== 0) break;
        }
        if (a.tag === 10) {
          var u = a.alternate;
          if (u === null) throw Error(N(387));
          if (((u = u.memoizedProps), u !== null)) {
            var o = a.type;
            ge(a.pendingProps.value, u.value) ||
              (t !== null ? t.push(o) : (t = [o]));
          }
        } else if (a === Yu.current) {
          if (((u = a.alternate), u === null)) throw Error(N(387));
          u.memoizedState.memoizedState !== a.memoizedState.memoizedState &&
            (t !== null ? t.push(za) : (t = [za]));
        }
        a = a.return;
      }
      return (t !== null && tr(e, t, n, l), (e.flags |= 262144), t !== null);
    }
    function Ku(t) {
      for (t = t.firstContext; t !== null; ) {
        if (!ge(t.context._currentValue, t.memoizedValue)) return !0;
        t = t.next;
      }
      return !1;
    }
    function xl(t) {
      ((Cl = t),
        (sn = null),
        (t = t.dependencies),
        t !== null && (t.firstContext = null));
    }
    function Ut(t) {
      return v0(Cl, t);
    }
    function uu(t, e) {
      return (Cl === null && xl(t), v0(t, e));
    }
    function v0(t, e) {
      var n = e._currentValue;
      if (((e = { context: e, memoizedValue: n, next: null }), sn === null)) {
        if (t === null) throw Error(N(308));
        ((sn = e),
          (t.dependencies = { lanes: 0, firstContext: e }),
          (t.flags |= 524288));
      } else sn = sn.next = e;
      return n;
    }
    var av =
        typeof AbortController < "u"
          ? AbortController
          : function () {
              var t = [],
                e = (this.signal = {
                  aborted: !1,
                  addEventListener: function (n, l) {
                    t.push(l);
                  },
                });
              this.abort = function () {
                ((e.aborted = !0),
                  t.forEach(function (n) {
                    return n();
                  }));
              };
            },
      iv = wt.unstable_scheduleCallback,
      uv = wt.unstable_NormalPriority,
      zt = {
        $$typeof: Ze,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function is() {
      return { controller: new av(), data: new Map(), refCount: 0 };
    }
    function _i(t) {
      (t.refCount--,
        t.refCount === 0 &&
          iv(uv, function () {
            t.controller.abort();
          }));
    }
    function pd(t, e) {
      if ((t.pendingLanes & 4194048) !== 0) {
        var n = t.transitionTypes;
        for (
          n === null && (n = t.transitionTypes = []), t = 0;
          t < e.length;
          t++
        ) {
          var l = e[t];
          n.indexOf(l) === -1 && n.push(l);
        }
      }
    }
    var Ja = null;
    function ov(t) {
      var e = t.transitionTypes;
      return ((t.transitionTypes = null), e);
    }
    var Pa = null,
      er = 0,
      Sl = 0,
      ia = null;
    function cv(t, e) {
      if (Pa === null) {
        var n = (Pa = []);
        ((er = 0),
          (Sl = Rs()),
          (ia = {
            status: "pending",
            value: void 0,
            then: function (l) {
              n.push(l);
            },
          }));
      }
      return (er++, e.then(hd, hd), e);
    }
    function hd() {
      if (--er === 0 && ((Ja = null), Pa !== null)) {
        ia !== null && (ia.status = "fulfilled");
        var t = Pa;
        ((Pa = null), (Sl = 0), (ia = null));
        for (var e = 0; e < t.length; e++) (0, t[e])();
      }
    }
    function rv(t, e) {
      var n = [],
        l = {
          status: "pending",
          value: null,
          reason: null,
          then: function (a) {
            n.push(a);
          },
        };
      return (
        t.then(
          function () {
            ((l.status = "fulfilled"), (l.value = e));
            for (var a = 0; a < n.length; a++) (0, n[a])(e);
          },
          function (a) {
            for (l.status = "rejected", l.reason = a, a = 0; a < n.length; a++)
              (0, n[a])(void 0);
          },
        ),
        l
      );
    }
    var gd = B.S;
    B.S = function (t, e) {
      if (
        ((Hp = de()),
        typeof e == "object" &&
          e !== null &&
          typeof e.then == "function" &&
          cv(t, e),
        Ja !== null)
      )
        for (var n = ya; n !== null; ) (pd(n, Ja), (n = n.next));
      if (((n = t.types), n !== null)) {
        for (var l = ya; l !== null; ) (pd(l, n), (l = l.next));
        if (Sl !== 0) {
          ((l = Ja), l === null && (l = Ja = []));
          for (var a = 0; a < n.length; a++) {
            var i = n[a];
            l.indexOf(i) === -1 && l.push(i);
          }
        }
      }
      gd !== null && gd(t, e);
    };
    var hl = Ie(null);
    function us() {
      var t = hl.current;
      return t !== null ? t : ut.pooledCache;
    }
    function Mu(t, e) {
      e === null ? ft(hl, hl.current) : ft(hl, e.pool);
    }
    function b0() {
      var t = us();
      return t === null ? null : { parent: zt._currentValue, pool: t };
    }
    var wa = Error(N(460)),
      os = Error(N(474)),
      zo = Error(N(542)),
      Ju = { then: function () {} };
    function vd(t) {
      return ((t = t.status), t === "fulfilled" || t === "rejected");
    }
    function y0(t, e, n) {
      switch (
        ((n = t[n]),
        n === void 0 ? t.push(e) : n !== e && (e.then(ke, ke), (e = n)),
        e.status)
      ) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw (
            (t = e.reason),
            yd(t),
            t === void 0 && !("reason" in e) ? Error(N(600)) : t
          );
        default:
          if (typeof e.status == "string") e.then(ke, ke);
          else {
            if (((t = ut), t !== null && 100 < t.shellSuspendCounter))
              throw Error(N(482));
            ((t = e),
              (t.status = "pending"),
              t.then(
                function (l) {
                  if (e.status === "pending") {
                    var a = e;
                    ((a.status = "fulfilled"), (a.value = l));
                  }
                },
                function (l) {
                  if (e.status === "pending") {
                    var a = e;
                    ((a.status = "rejected"), (a.reason = l));
                  }
                },
              ));
          }
          switch (e.status) {
            case "fulfilled":
              return e.value;
            case "rejected":
              throw ((t = e.reason), yd(t), t);
          }
          throw ((gl = e), wa);
      }
    }
    function rl(t) {
      try {
        var e = t._init;
        return e(t._payload);
      } catch (n) {
        throw n !== null && typeof n == "object" && typeof n.then == "function"
          ? ((gl = n), wa)
          : n;
      }
    }
    var gl = null;
    function bd() {
      if (gl === null) throw Error(N(459));
      var t = gl;
      return ((gl = null), t);
    }
    function yd(t) {
      if (t === wa || t === zo) throw Error(N(483));
    }
    var ua = null,
      hi = 0;
    function ou(t) {
      var e = hi;
      return ((hi += 1), ua === null && (ua = []), y0(ua, t, e));
    }
    function wn(t, e) {
      ((e = e.props.ref), (t.ref = e !== void 0 ? e : null));
    }
    function cu(t, e) {
      throw e.$$typeof === Xh
        ? Error(N(525))
        : ((t = Object.prototype.toString.call(e)),
          Error(
            N(
              31,
              t === "[object Object]"
                ? "object with keys {" + Object.keys(e).join(", ") + "}"
                : t,
            ),
          ));
    }
    function x0(t) {
      function e(v, c) {
        if (t) {
          var p = v.deletions;
          p === null ? ((v.deletions = [c]), (v.flags |= 16)) : p.push(c);
        }
      }
      function n(v, c) {
        if (!t) return null;
        for (; c !== null; ) (e(v, c), (c = c.sibling));
        return null;
      }
      function l(v) {
        for (var c = new Map(); v !== null; )
          (v.key === null ? c.set(v.index, v) : c.set(v.key, v),
            (v = v.sibling));
        return c;
      }
      function a(v, c) {
        return ((v = fn(v, c)), (v.index = 0), (v.sibling = null), v);
      }
      function i(v, c, p) {
        return (
          (v.index = p),
          t
            ? ((p = v.alternate),
              p !== null
                ? ((p = p.index), p < c ? ((v.flags |= 2), c) : p)
                : ((v.flags |= 134217730), c))
            : ((v.flags |= 1048576), c)
        );
      }
      function u(v) {
        return (t && v.alternate === null && (v.flags |= 134217730), v);
      }
      function o(v, c, p, b) {
        return c === null || c.tag !== 6
          ? ((c = pc(p, v.mode, b)), (c.return = v), c)
          : ((c = a(c, p)), (c.return = v), c);
      }
      function f(v, c, p, b) {
        var z = p.type;
        return z === Zl
          ? ((v = r(v, c, p.props.children, b, p.key)), wn(v, p), v)
          : c !== null &&
              (c.elementType === z ||
                (typeof z == "object" &&
                  z !== null &&
                  z.$$typeof === Cn &&
                  rl(z) === c.type))
            ? ((c = a(c, p.props)), wn(c, p), (c.return = v), c)
            : ((c = Tu(p.type, p.key, p.props, null, v.mode, b)),
              wn(c, p),
              (c.return = v),
              c);
      }
      function h(v, c, p, b) {
        return c === null ||
          c.tag !== 4 ||
          c.stateNode.containerInfo !== p.containerInfo ||
          c.stateNode.implementation !== p.implementation
          ? ((c = hc(p, v.mode, b)), (c.return = v), c)
          : ((c = a(c, p.children || [])), (c.return = v), c);
      }
      function r(v, c, p, b, z) {
        return c === null || c.tag !== 7
          ? ((c = pl(p, v.mode, b, z)), (c.return = v), c)
          : ((c = a(c, p)), (c.return = v), c);
      }
      function s(v, c, p) {
        if (
          (typeof c == "string" && c !== "") ||
          typeof c == "number" ||
          typeof c == "bigint"
        )
          return ((c = pc("" + c, v.mode, p)), (c.return = v), c);
        if (typeof c == "object" && c !== null) {
          switch (c.$$typeof) {
            case Ii:
              return (
                (p = Tu(c.type, c.key, c.props, null, v.mode, p)),
                wn(p, c),
                (p.return = v),
                p
              );
            case Za:
              return ((c = hc(c, v.mode, p)), (c.return = v), c);
            case Cn:
              return ((c = rl(c)), s(v, c, p));
          }
          if (ka(c) || ja(c))
            return ((c = pl(c, v.mode, p, null)), (c.return = v), c);
          if (typeof c.then == "function") return s(v, ou(c), p);
          if (c.$$typeof === Ze) return s(v, uu(v, c), p);
          cu(v, c);
        }
        return null;
      }
      function m(v, c, p, b) {
        var z = c !== null ? c.key : null;
        if (
          (typeof p == "string" && p !== "") ||
          typeof p == "number" ||
          typeof p == "bigint"
        )
          return z !== null ? null : o(v, c, "" + p, b);
        if (typeof p == "object" && p !== null) {
          switch (p.$$typeof) {
            case Ii:
              return p.key === z ? f(v, c, p, b) : null;
            case Za:
              return p.key === z ? h(v, c, p, b) : null;
            case Cn:
              return ((p = rl(p)), m(v, c, p, b));
          }
          if (ka(p) || ja(p)) return z !== null ? null : r(v, c, p, b, null);
          if (typeof p.then == "function") return m(v, c, ou(p), b);
          if (p.$$typeof === Ze) return m(v, c, uu(v, p), b);
          cu(v, p);
        }
        return null;
      }
      function g(v, c, p, b, z) {
        if (
          (typeof b == "string" && b !== "") ||
          typeof b == "number" ||
          typeof b == "bigint"
        )
          return ((v = v.get(p) || null), o(c, v, "" + b, z));
        if (typeof b == "object" && b !== null) {
          switch (b.$$typeof) {
            case Ii:
              return (
                (v = v.get(b.key === null ? p : b.key) || null),
                f(c, v, b, z)
              );
            case Za:
              return (
                (v = v.get(b.key === null ? p : b.key) || null),
                h(c, v, b, z)
              );
            case Cn:
              return ((b = rl(b)), g(v, c, p, b, z));
          }
          if (ka(b) || ja(b))
            return ((v = v.get(p) || null), r(c, v, b, z, null));
          if (typeof b.then == "function") return g(v, c, p, ou(b), z);
          if (b.$$typeof === Ze) return g(v, c, p, uu(c, b), z);
          cu(c, b);
        }
        return null;
      }
      function S(v, c, p, b) {
        for (
          var z = null, w = null, O = c, x = (c = 0), A = null;
          O !== null && x < p.length;
          x++
        ) {
          O.index > x ? ((A = O), (O = null)) : (A = O.sibling);
          var E = m(v, O, p[x], b);
          if (E === null) {
            O === null && (O = A);
            break;
          }
          (t && O && E.alternate === null && e(v, O),
            (c = i(E, c, x)),
            w === null ? (z = E) : (w.sibling = E),
            (w = E),
            (O = A));
        }
        if (x === p.length) return (n(v, O), V && rn(v, x), z);
        if (O === null) {
          for (; x < p.length; x++)
            ((O = s(v, p[x], b)),
              O !== null &&
                ((c = i(O, c, x)),
                w === null ? (z = O) : (w.sibling = O),
                (w = O)));
          return (V && rn(v, x), z);
        }
        for (O = l(O); x < p.length; x++)
          ((A = g(O, v, x, p[x], b)),
            A !== null &&
              (t &&
                ((E = A.alternate),
                E !== null && O.delete(E.key === null ? x : E.key)),
              (c = i(A, c, x)),
              w === null ? (z = A) : (w.sibling = A),
              (w = A)));
        return (
          t &&
            O.forEach(function (_) {
              return e(v, _);
            }),
          V && rn(v, x),
          z
        );
      }
      function T(v, c, p, b) {
        if (p == null) throw Error(N(151));
        for (
          var z = null, w = null, O = c, x = (c = 0), A = null, E = p.next();
          O !== null && !E.done;
          x++, E = p.next()
        ) {
          O.index > x ? ((A = O), (O = null)) : (A = O.sibling);
          var _ = m(v, O, E.value, b);
          if (_ === null) {
            O === null && (O = A);
            break;
          }
          (t && O && _.alternate === null && e(v, O),
            (c = i(_, c, x)),
            w === null ? (z = _) : (w.sibling = _),
            (w = _),
            (O = A));
        }
        if (E.done) return (n(v, O), V && rn(v, x), z);
        if (O === null) {
          for (; !E.done; x++, E = p.next())
            ((E = s(v, E.value, b)),
              E !== null &&
                ((c = i(E, c, x)),
                w === null ? (z = E) : (w.sibling = E),
                (w = E)));
          return (V && rn(v, x), z);
        }
        for (O = l(O); !E.done; x++, E = p.next())
          ((E = g(O, v, x, E.value, b)),
            E !== null &&
              (t &&
                ((A = E.alternate),
                A !== null && O.delete(A.key === null ? x : A.key)),
              (c = i(E, c, x)),
              w === null ? (z = E) : (w.sibling = E),
              (w = E)));
        return (
          t &&
            O.forEach(function (U) {
              return e(v, U);
            }),
          V && rn(v, x),
          z
        );
      }
      function C(v, c, p, b) {
        if (
          (typeof p == "object" &&
            p !== null &&
            p.type === Zl &&
            p.key === null &&
            p.props.ref === void 0 &&
            (p = p.props.children),
          typeof p == "object" && p !== null)
        ) {
          switch (p.$$typeof) {
            case Ii:
              t: {
                for (var z = p.key; c !== null; ) {
                  if (c.key === z) {
                    if (((z = p.type), z === Zl)) {
                      if (c.tag === 7) {
                        (n(v, c.sibling),
                          (b = a(c, p.props.children)),
                          wn(b, p),
                          (b.return = v),
                          (v = b));
                        break t;
                      }
                    } else if (
                      c.elementType === z ||
                      (typeof z == "object" &&
                        z !== null &&
                        z.$$typeof === Cn &&
                        rl(z) === c.type)
                    ) {
                      (n(v, c.sibling),
                        (b = a(c, p.props)),
                        wn(b, p),
                        (b.return = v),
                        (v = b));
                      break t;
                    }
                    n(v, c);
                    break;
                  } else e(v, c);
                  c = c.sibling;
                }
                p.type === Zl
                  ? ((b = pl(p.props.children, v.mode, b, p.key)),
                    wn(b, p),
                    (b.return = v),
                    (v = b))
                  : ((b = Tu(p.type, p.key, p.props, null, v.mode, b)),
                    wn(b, p),
                    (b.return = v),
                    (v = b));
              }
              return u(v);
            case Za:
              t: {
                for (z = p.key; c !== null; ) {
                  if (c.key === z)
                    if (
                      c.tag === 4 &&
                      c.stateNode.containerInfo === p.containerInfo &&
                      c.stateNode.implementation === p.implementation
                    ) {
                      (n(v, c.sibling),
                        (b = a(c, p.children || [])),
                        (b.return = v),
                        (v = b));
                      break t;
                    } else {
                      n(v, c);
                      break;
                    }
                  else e(v, c);
                  c = c.sibling;
                }
                ((b = hc(p, v.mode, b)), (b.return = v), (v = b));
              }
              return u(v);
            case Cn:
              return ((p = rl(p)), C(v, c, p, b));
          }
          if (ka(p)) return S(v, c, p, b);
          if (ja(p)) {
            if (((z = ja(p)), typeof z != "function")) throw Error(N(150));
            return ((p = z.call(p)), T(v, c, p, b));
          }
          if (typeof p.then == "function") return C(v, c, ou(p), b);
          if (p.$$typeof === Ze) return C(v, c, uu(v, p), b);
          cu(v, p);
        }
        return (typeof p == "string" && p !== "") ||
          typeof p == "number" ||
          typeof p == "bigint"
          ? ((p = "" + p),
            c !== null && c.tag === 6
              ? (n(v, c.sibling), (b = a(c, p)), (b.return = v), (v = b))
              : (n(v, c), (b = pc(p, v.mode, b)), (b.return = v), (v = b)),
            u(v))
          : n(v, c);
      }
      return function (v, c, p, b) {
        try {
          hi = 0;
          var z = C(v, c, p, b);
          return ((ua = null), z);
        } catch (O) {
          if (O === wa || O === zo) throw O;
          var w = le(29, O, null, v.mode);
          return ((w.lanes = b), (w.return = v), w);
        }
      };
    }
    var zl = x0(!0),
      S0 = x0(!1),
      _n = !1;
    function cs(t) {
      t.updateQueue = {
        baseState: t.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function nr(t, e) {
      ((t = t.updateQueue),
        e.updateQueue === t &&
          (e.updateQueue = {
            baseState: t.baseState,
            firstBaseUpdate: t.firstBaseUpdate,
            lastBaseUpdate: t.lastBaseUpdate,
            shared: t.shared,
            callbacks: null,
          }));
    }
    function Ln(t) {
      return { lane: t, tag: 0, payload: null, callback: null, next: null };
    }
    function Vn(t, e, n) {
      var l = t.updateQueue;
      if (l === null) return null;
      if (((l = l.shared), ($ & 2) !== 0)) {
        var a = l.pending;
        return (
          a === null ? (e.next = e) : ((e.next = a.next), (a.next = e)),
          (l.pending = e),
          (e = Qu(t)),
          d0(t, null, n),
          e
        );
      }
      return (xo(t, l, e, n), Qu(t));
    }
    function ti(t, e, n) {
      if (
        ((e = e.updateQueue),
        e !== null && ((e = e.shared), (n & 4194048) !== 0))
      ) {
        var l = e.lanes;
        ((l &= t.pendingLanes), (n |= l), (e.lanes = n), Ym(t, n));
      }
    }
    function vc(t, e) {
      var n = t.updateQueue,
        l = t.alternate;
      if (l !== null && ((l = l.updateQueue), n === l)) {
        var a = null,
          i = null;
        if (((n = n.firstBaseUpdate), n !== null)) {
          do {
            var u = {
              lane: n.lane,
              tag: n.tag,
              payload: n.payload,
              callback: null,
              next: null,
            };
            (i === null ? (a = i = u) : (i = i.next = u), (n = n.next));
          } while (n !== null);
          i === null ? (a = i = e) : (i = i.next = e);
        } else a = i = e;
        ((n = {
          baseState: l.baseState,
          firstBaseUpdate: a,
          lastBaseUpdate: i,
          shared: l.shared,
          callbacks: l.callbacks,
        }),
          (t.updateQueue = n));
        return;
      }
      ((t = n.lastBaseUpdate),
        t === null ? (n.firstBaseUpdate = e) : (t.next = e),
        (n.lastBaseUpdate = e));
    }
    var lr = !1;
    function ei() {
      if (lr) {
        var t = ia;
        if (t !== null) throw t;
      }
    }
    function ni(t, e, n, l) {
      lr = !1;
      var a = t.updateQueue;
      _n = !1;
      var i = a.firstBaseUpdate,
        u = a.lastBaseUpdate,
        o = a.shared.pending;
      if (o !== null) {
        a.shared.pending = null;
        var f = o,
          h = f.next;
        ((f.next = null), u === null ? (i = h) : (u.next = h), (u = f));
        var r = t.alternate;
        r !== null &&
          ((r = r.updateQueue),
          (o = r.lastBaseUpdate),
          o !== u &&
            (o === null ? (r.firstBaseUpdate = h) : (o.next = h),
            (r.lastBaseUpdate = f)));
      }
      if (i !== null) {
        var s = a.baseState;
        ((u = 0), (r = h = f = null), (o = i));
        do {
          var m = o.lane & -536870913,
            g = m !== o.lane;
          if (g ? (K & m) === m : (l & m) === m) {
            (m !== 0 && m === Sl && (lr = !0),
              r !== null &&
                (r = r.next =
                  {
                    lane: 0,
                    tag: o.tag,
                    payload: o.payload,
                    callback: null,
                    next: null,
                  }));
            t: {
              var S = t,
                T = o;
              m = e;
              var C = n;
              switch (T.tag) {
                case 1:
                  if (((S = T.payload), typeof S == "function")) {
                    s = S.call(C, s, m);
                    break t;
                  }
                  s = S;
                  break t;
                case 3:
                  S.flags = (S.flags & -65537) | 128;
                case 0:
                  if (
                    ((S = T.payload),
                    (m = typeof S == "function" ? S.call(C, s, m) : S),
                    m == null)
                  )
                    break t;
                  s = ot({}, s, m);
                  break t;
                case 2:
                  _n = !0;
              }
            }
            ((m = o.callback),
              m !== null &&
                ((t.flags |= 64),
                g && (t.flags |= 8192),
                (g = a.callbacks),
                g === null ? (a.callbacks = [m]) : g.push(m)));
          } else
            ((g = {
              lane: m,
              tag: o.tag,
              payload: o.payload,
              callback: o.callback,
              next: null,
            }),
              r === null ? ((h = r = g), (f = s)) : (r = r.next = g),
              (u |= m));
          if (((o = o.next), o === null)) {
            if (((o = a.shared.pending), o === null)) break;
            ((g = o),
              (o = g.next),
              (g.next = null),
              (a.lastBaseUpdate = g),
              (a.shared.pending = null));
          }
        } while (!0);
        (r === null && (f = s),
          (a.baseState = f),
          (a.firstBaseUpdate = h),
          (a.lastBaseUpdate = r),
          i === null && (a.shared.lanes = 0),
          (Pn |= u),
          (t.lanes = u),
          (t.memoizedState = s));
      }
    }
    function z0(t, e) {
      if (typeof t != "function") throw Error(N(191, t));
      t.call(e);
    }
    function T0(t, e) {
      var n = t.callbacks;
      if (n !== null)
        for (t.callbacks = null, t = 0; t < n.length; t++) z0(n[t], e);
    }
    var Wn = Ie(null),
      $u = Ie(0);
    function xd(t, e) {
      ((t = bn), ft($u, t), ft(Wn, e), (bn = t | e.baseLanes));
    }
    function ar() {
      (ft($u, bn), ft(Wn, Wn.current));
    }
    function rs() {
      ((bn = $u.current), Ht(Wn), Ht($u));
    }
    var Yt = Ie(null),
      Vt = null;
    function Xn(t) {
      var e = t.alternate;
      (ft(qt, qt.current & 1),
        ft(Yt, t),
        Vt === null &&
          (e === null || Wn.current !== null || e.memoizedState !== null) &&
          (Vt = t));
    }
    function ir(t) {
      (ft(qt, qt.current), ft(Yt, t), Vt === null && (Vt = t));
    }
    function E0(t) {
      t.tag === 22
        ? (ft(qt, qt.current), ft(Yt, t), Vt === null && (Vt = t))
        : Qn();
    }
    function Qn() {
      (ft(qt, qt.current), ft(Yt, Yt.current));
    }
    function re(t) {
      (Ht(Yt), Vt === t && (Vt = null), Ht(qt));
    }
    var qt = Ie(0);
    function gi(t, e) {
      (ft(Yt, Yt.current), ft(qt, e));
    }
    function ss(t) {
      (Ht(qt), Ht(Yt), Vt === t && (Vt = null));
    }
    function Fu(t) {
      for (var e = t; e !== null; ) {
        if (e.tag === 13) {
          var n = e.memoizedState;
          if (n !== null && ((n = n.dehydrated), n === null || jr(n) || Bs(n)))
            return e;
        } else if (
          e.tag === 19 &&
          e.memoizedProps.revealOrder !== "independent"
        ) {
          if ((e.flags & 128) !== 0) return e;
        } else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return null;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
      return null;
    }
    var hn = 0,
      j = null,
      it = null,
      St = null,
      Wu = !1,
      oa = !1,
      Tl = !1,
      Iu = 0,
      vi = 0,
      ca = null,
      sv = 0;
    function gt() {
      throw Error(N(321));
    }
    function fs(t, e) {
      if (e === null) return !1;
      for (var n = 0; n < e.length && n < t.length; n++)
        if (!ge(t[n], e[n])) return !1;
      return !0;
    }
    function ds(t, e, n, l, a, i) {
      return (
        (hn = i),
        (j = e),
        (e.memoizedState = null),
        (e.updateQueue = null),
        (e.lanes = 0),
        (B.H = t === null || t.memoizedState === null ? ep : np),
        (Tl = !1),
        (i = n(l, a)),
        (Tl = !1),
        oa && (i = N0(e, n, l, a)),
        M0(t),
        i
      );
    }
    function M0(t) {
      B.H = Pu;
      var e = it !== null && it.next !== null;
      if (((hn = 0), (St = it = j = null), (Wu = !1), (vi = 0), (ca = null), e))
        throw Error(N(300));
      t === null ||
        Tt ||
        ((t = t.dependencies), t !== null && Ku(t) && (Tt = !0));
    }
    function N0(t, e, n, l) {
      j = t;
      var a = 0;
      do {
        if ((oa && (ca = null), (vi = 0), (oa = !1), 25 <= a))
          throw Error(N(301));
        if (((a += 1), (St = it = null), t.updateQueue != null)) {
          var i = t.updateQueue;
          ((i.lastEffect = null),
            (i.events = null),
            (i.stores = null),
            i.memoCache != null && (i.memoCache.index = 0));
        }
        ((B.H = bv), (i = e(n, l)));
      } while (oa);
      return i;
    }
    function fv() {
      var t = B.H,
        e = t.useState()[0];
      return (
        (e = typeof e.then == "function" ? Di(e) : e),
        (t = t.useState()[0]),
        (it !== null ? it.memoizedState : null) !== t && (j.flags |= 1024),
        e
      );
    }
    function ms() {
      var t = Iu !== 0;
      return ((Iu = 0), t);
    }
    function ps(t, e, n) {
      ((e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~n));
    }
    function hs(t) {
      if (Wu) {
        for (t = t.memoizedState; t !== null; ) {
          var e = t.queue;
          (e !== null && (e.pending = null), (t = t.next));
        }
        Wu = !1;
      }
      ((hn = 0), (St = it = j = null), (oa = !1), (vi = Iu = 0), (ca = null));
    }
    function Jt() {
      var t = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (
        St === null ? (j.memoizedState = St = t) : (St = St.next = t),
        St
      );
    }
    function bt() {
      if (it === null) {
        var t = j.alternate;
        t = t !== null ? t.memoizedState : null;
      } else t = it.next;
      var e = St === null ? j.memoizedState : St.next;
      if (e !== null) ((St = e), (it = t));
      else {
        if (t === null)
          throw j.alternate === null ? Error(N(467)) : Error(N(310));
        ((it = t),
          (t = {
            memoizedState: it.memoizedState,
            baseState: it.baseState,
            baseQueue: it.baseQueue,
            queue: it.queue,
            next: null,
          }),
          St === null ? (j.memoizedState = St = t) : (St = St.next = t));
      }
      return St;
    }
    function To() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function Di(t) {
      var e = vi;
      return (
        (vi += 1),
        ca === null && (ca = []),
        (t = y0(ca, t, e)),
        (e = j),
        (St === null ? e.memoizedState : St.next) === null &&
          ((e = e.alternate),
          (B.H = e === null || e.memoizedState === null ? ep : np)),
        t
      );
    }
    function Eo(t) {
      if (t !== null && typeof t == "object") {
        if (typeof t.then == "function") return Di(t);
        if (t.$$typeof === kh) return;
        if (t.$$typeof === Ze) return Ut(t);
      }
      throw Error(N(438, String(t)));
    }
    function gs(t) {
      var e = null,
        n = j.updateQueue;
      if ((n !== null && (e = n.memoCache), e == null)) {
        var l = j.alternate;
        l !== null &&
          ((l = l.updateQueue),
          l !== null &&
            ((l = l.memoCache),
            l != null &&
              (e = {
                data: l.data.map(function (a) {
                  return a.slice();
                }),
                index: 0,
              })));
      }
      if (
        (e == null && (e = { data: [], index: 0 }),
        n === null && ((n = To()), (j.updateQueue = n)),
        (n.memoCache = e),
        (n = e.data[e.index]),
        n === void 0)
      )
        for (n = e.data[e.index] = Array(t), l = 0; l < t; l++) n[l] = Zh;
      return (e.index++, n);
    }
    function gn(t, e) {
      return typeof e == "function" ? e(t) : e;
    }
    function Nu(t) {
      var e = bt();
      return vs(e, it, t);
    }
    function vs(t, e, n) {
      var l = t.queue;
      if (l === null) throw Error(N(311));
      l.lastRenderedReducer = n;
      var a = t.baseQueue,
        i = l.pending;
      if (i !== null) {
        if (a !== null) {
          var u = a.next;
          ((a.next = i.next), (i.next = u));
        }
        ((e.baseQueue = a = i), (l.pending = null));
      }
      if (((i = t.baseState), a === null)) t.memoizedState = i;
      else {
        e = a.next;
        var o = (u = null),
          f = null,
          h = e,
          r = !1;
        do {
          var s = h.lane & -536870913;
          if (s !== h.lane ? (K & s) === s : (hn & s) === s) {
            var m = h.revertLane;
            if (m === 0)
              (f !== null &&
                (f = f.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: h.action,
                    hasEagerState: h.hasEagerState,
                    eagerState: h.eagerState,
                    next: null,
                  }),
                s === Sl && (r = !0));
            else if ((hn & m) === m) {
              ((h = h.next), m === Sl && (r = !0));
              continue;
            } else
              ((s = {
                lane: 0,
                revertLane: h.revertLane,
                gesture: null,
                action: h.action,
                hasEagerState: h.hasEagerState,
                eagerState: h.eagerState,
                next: null,
              }),
                f === null ? ((o = f = s), (u = i)) : (f = f.next = s),
                (j.lanes |= m),
                (Pn |= m));
            ((s = h.action),
              Tl && n(i, s),
              (i = h.hasEagerState ? h.eagerState : n(i, s)));
          } else
            ((m = {
              lane: s,
              revertLane: h.revertLane,
              gesture: h.gesture,
              action: h.action,
              hasEagerState: h.hasEagerState,
              eagerState: h.eagerState,
              next: null,
            }),
              f === null ? ((o = f = m), (u = i)) : (f = f.next = m),
              (j.lanes |= s),
              (Pn |= s));
          h = h.next;
        } while (h !== null && h !== e);
        if (
          (f === null ? (u = i) : (f.next = o),
          !ge(i, t.memoizedState) && ((Tt = !0), r && ((n = ia), n !== null)))
        )
          throw n;
        ((t.memoizedState = i),
          (t.baseState = u),
          (t.baseQueue = f),
          (l.lastRenderedState = i));
      }
      return (a === null && (l.lanes = 0), [t.memoizedState, l.dispatch]);
    }
    function bc(t) {
      var e = bt(),
        n = e.queue;
      if (n === null) throw Error(N(311));
      n.lastRenderedReducer = t;
      var l = n.dispatch,
        a = n.pending,
        i = e.memoizedState;
      if (a !== null) {
        n.pending = null;
        var u = (a = a.next);
        do ((i = t(i, u.action)), (u = u.next));
        while (u !== a);
        (ge(i, e.memoizedState) || (Tt = !0),
          (e.memoizedState = i),
          e.baseQueue === null && (e.baseState = i),
          (n.lastRenderedState = i));
      }
      return [i, l];
    }
    function w0(t, e, n) {
      var l = j,
        a = bt(),
        i = V;
      if (i) {
        if (n === void 0) throw Error(N(407));
        n = n();
      } else n = e();
      var u = !ge((it || a).memoizedState, n);
      if (
        (u && ((a.memoizedState = n), (Tt = !0)),
        (a = a.queue),
        bs(C0.bind(null, l, a, t), [t]),
        (t =
          a.getSnapshot !== e ||
          u ||
          (St !== null && (St.memoizedState.tag & 1) !== 0)),
        ha(t ? 9 : 8, { destroy: void 0 }, O0.bind(null, l, a, n, e), null),
        t)
      ) {
        if (((l.flags |= 2048), ut === null)) throw Error(N(349));
        i || (hn & 127) !== 0 || A0(l, e, n);
      }
      return n;
    }
    function A0(t, e, n) {
      ((t.flags |= 16384),
        (t = { getSnapshot: e, value: n }),
        (e = j.updateQueue),
        e === null
          ? ((e = To()), (j.updateQueue = e), (e.stores = [t]))
          : ((n = e.stores), n === null ? (e.stores = [t]) : n.push(t)));
    }
    function O0(t, e, n, l) {
      ((e.value = n), (e.getSnapshot = l), _0(e) && D0(t));
    }
    function C0(t, e, n) {
      return n(function () {
        _0(e) && D0(t);
      });
    }
    function _0(t) {
      var e = t.getSnapshot;
      t = t.value;
      try {
        var n = e();
        return !ge(t, n);
      } catch {
        return !0;
      }
    }
    function D0(t) {
      var e = Ol(t, 2);
      e !== null && ae(e, t, 2);
    }
    function ur(t) {
      var e = Jt();
      if (typeof t == "function") {
        var n = t;
        if (((t = n()), Tl)) {
          Rn(!0);
          try {
            n();
          } finally {
            Rn(!1);
          }
        }
      }
      return (
        (e.memoizedState = e.baseState = t),
        (e.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: gn,
          lastRenderedState: t,
        }),
        e
      );
    }
    function R0(t, e, n, l) {
      return ((t.baseState = n), vs(t, it, typeof l == "function" ? l : gn));
    }
    function dv(t, e, n, l, a) {
      if (No(t)) throw Error(N(485));
      if (((t = e.action), t !== null)) {
        var i = {
          payload: a,
          action: t,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function (u) {
            i.listeners.push(u);
          },
        };
        (B.T !== null ? n(!0) : (i.isTransition = !1),
          l(i),
          (n = e.pending),
          n === null
            ? ((i.next = e.pending = i), U0(e, i))
            : ((i.next = n.next), (e.pending = n.next = i)));
      }
    }
    function U0(t, e) {
      var n = e.action,
        l = e.payload,
        a = t.state;
      if (e.isTransition) {
        var i = B.T,
          u = {};
        ((u.types = i !== null ? i.types : null), (B.T = u));
        try {
          var o = n(a, l),
            f = B.S;
          (f !== null && f(u, o), Sd(t, e, o));
        } catch (h) {
          or(t, e, h);
        } finally {
          (i !== null && u.types !== null && (i.types = u.types), (B.T = i));
        }
      } else
        try {
          ((i = n(a, l)), Sd(t, e, i));
        } catch (h) {
          or(t, e, h);
        }
    }
    function Sd(t, e, n) {
      n !== null && typeof n == "object" && typeof n.then == "function"
        ? n.then(
            function (l) {
              zd(t, e, l);
            },
            function (l) {
              return or(t, e, l);
            },
          )
        : zd(t, e, n);
    }
    function zd(t, e, n) {
      ((e.status = "fulfilled"),
        (e.value = n),
        H0(e),
        (t.state = n),
        (e = t.pending),
        e !== null &&
          ((n = e.next),
          n === e
            ? (t.pending = null)
            : ((n = n.next), (e.next = n), U0(t, n))));
    }
    function or(t, e, n) {
      var l = t.pending;
      if (((t.pending = null), l !== null)) {
        l = l.next;
        do ((e.status = "rejected"), (e.reason = n), H0(e), (e = e.next));
        while (e !== l);
      }
      t.action = null;
    }
    function H0(t) {
      t = t.listeners;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
    function q0(t, e) {
      return e;
    }
    function Td(t, e) {
      if (V) {
        var n = ut.formState;
        if (n !== null) {
          t: {
            var l = j;
            if (V) {
              if (st) {
                e: {
                  for (var a = st, i = Me; a.nodeType !== 8; ) {
                    if (!i) {
                      a = null;
                      break e;
                    }
                    if (((a = Ne(a.nextSibling)), a === null)) {
                      a = null;
                      break e;
                    }
                  }
                  ((i = a.data), (a = i === "F!" || i === "F" ? a : null));
                }
                if (a) {
                  ((st = Ne(a.nextSibling)), (l = a.data === "F!"));
                  break t;
                }
              }
              Fn(l);
            }
            l = !1;
          }
          l && (e = n[0]);
        }
      }
      return (
        (n = Jt()),
        (n.memoizedState = n.baseState = e),
        (l = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: q0,
          lastRenderedState: e,
        }),
        (n.queue = l),
        (n = I0.bind(null, j, l)),
        (l.dispatch = n),
        (l = ur(!1)),
        (i = zs.bind(null, j, !1, l.queue)),
        (l = Jt()),
        (a = { state: e, dispatch: null, action: t, pending: null }),
        (l.queue = a),
        (n = dv.bind(null, j, a, i, n)),
        (a.dispatch = n),
        (l.memoizedState = t),
        [e, n, !1]
      );
    }
    function Ed(t) {
      var e = bt();
      return B0(e, it, t);
    }
    function B0(t, e, n) {
      if (
        ((e = vs(t, e, q0)[0]),
        (t = Nu(gn)[0]),
        typeof e == "object" && e !== null && typeof e.then == "function")
      )
        try {
          var l = Di(e);
        } catch (u) {
          throw u === wa ? zo : u;
        }
      else l = e;
      e = bt();
      var a = e.queue,
        i = a.dispatch;
      return (
        n !== e.memoizedState &&
          ((j.flags |= 2048),
          ha(9, { destroy: void 0 }, mv.bind(null, a, n), null)),
        [l, i, t]
      );
    }
    function mv(t, e) {
      t.action = e;
    }
    function Md(t) {
      var e = bt(),
        n = it;
      if (n !== null) return B0(e, n, t);
      (bt(), (e = e.memoizedState), (n = bt()));
      var l = n.queue.dispatch;
      return ((n.memoizedState = t), [e, l, !1]);
    }
    function ha(t, e, n, l) {
      return (
        (t = { tag: t, create: n, deps: l, inst: e, next: null }),
        (e = j.updateQueue),
        e === null && ((e = To()), (j.updateQueue = e)),
        (n = e.lastEffect),
        n === null
          ? (e.lastEffect = t.next = t)
          : ((l = n.next), (n.next = t), (t.next = l), (e.lastEffect = t)),
        t
      );
    }
    function Y0() {
      return bt().memoizedState;
    }
    function wu(t, e, n, l) {
      var a = Jt();
      ((j.flags |= t),
        (a.memoizedState = ha(
          1 | e,
          { destroy: void 0 },
          n,
          l === void 0 ? null : l,
        )));
    }
    function Mo(t, e, n, l) {
      var a = bt();
      l = l === void 0 ? null : l;
      var i = a.memoizedState.inst;
      it !== null && l !== null && fs(l, it.memoizedState.deps)
        ? (a.memoizedState = ha(e, i, n, l))
        : ((j.flags |= t), (a.memoizedState = ha(1 | e, i, n, l)));
    }
    function Nd(t, e) {
      wu(8390656, 8, t, e);
    }
    function bs(t, e) {
      Mo(2048, 8, t, e);
    }
    function pv(t) {
      j.flags |= 4;
      var e = j.updateQueue;
      if (e === null) ((e = To()), (j.updateQueue = e), (e.events = [t]));
      else {
        var n = e.events;
        n === null ? (e.events = [t]) : n.push(t);
      }
    }
    function j0(t) {
      var e = bt().memoizedState;
      return (
        pv({ ref: e, nextImpl: t }),
        function () {
          if (($ & 2) !== 0) throw Error(N(440));
          return e.impl.apply(void 0, arguments);
        }
      );
    }
    function G0(t, e) {
      return Mo(4, 2, t, e);
    }
    function L0(t, e) {
      return Mo(4, 4, t, e);
    }
    function V0(t, e) {
      if (typeof e == "function") {
        t = t();
        var n = e(t);
        return function () {
          typeof n == "function" ? n() : e(null);
        };
      }
      if (e != null)
        return (
          (t = t()),
          (e.current = t),
          function () {
            e.current = null;
          }
        );
    }
    function X0(t, e, n) {
      ((n = n != null ? n.concat([t]) : null),
        Mo(4, 4, V0.bind(null, e, t), n));
    }
    function ys() {}
    function Q0(t, e) {
      var n = bt();
      e = e === void 0 ? null : e;
      var l = n.memoizedState;
      return e !== null && fs(e, l[1]) ? l[0] : ((n.memoizedState = [t, e]), t);
    }
    function Z0(t, e) {
      var n = bt();
      e = e === void 0 ? null : e;
      var l = n.memoizedState;
      if (e !== null && fs(e, l[1])) return l[0];
      if (((l = t()), Tl)) {
        Rn(!0);
        try {
          t();
        } finally {
          Rn(!1);
        }
      }
      return ((n.memoizedState = [l, e]), l);
    }
    function xs(t, e, n) {
      return n === void 0 || ((hn & 1073741824) !== 0 && (K & 261930) === 0)
        ? (t.memoizedState = e)
        : ((t.memoizedState = n), (t = Bp()), (j.lanes |= t), (Pn |= t), n);
    }
    function k0(t, e, n, l) {
      return ge(n, e)
        ? n
        : Wn.current !== null
          ? ((t = xs(t, n, l)), ge(t, e) || (Tt = !0), t)
          : (hn & 106) === 0 || ((hn & 1073741824) !== 0 && (K & 261930) === 0)
            ? ((Tt = !0), (t.memoizedState = n))
            : ((t = Bp()), (j.lanes |= t), (Pn |= t), e);
    }
    function K0(t, e, n, l, a) {
      var i = F.p;
      F.p = i !== 0 && 8 > i ? i : 8;
      var u = B.T,
        o = {};
      ((o.types = u !== null ? u.types : null), (B.T = o), zs(t, !1, e, n));
      try {
        var f = a(),
          h = B.S;
        if (
          (h !== null && h(o, f),
          f !== null && typeof f == "object" && typeof f.then == "function")
        ) {
          var r = rv(f, l);
          li(t, e, r, he(t));
        } else li(t, e, l, he(t));
      } catch (s) {
        li(t, e, { then: function () {}, status: "rejected", reason: s }, he());
      } finally {
        ((F.p = i),
          u !== null && o.types !== null && (u.types = o.types),
          (B.T = u));
      }
    }
    function hv() {}
    function cr(t, e, n, l) {
      if (t.tag !== 5) throw Error(N(476));
      var a = J0(t).queue;
      K0(
        t,
        a,
        e,
        ml,
        n === null
          ? hv
          : function () {
              return ($0(t), n(l));
            },
      );
    }
    function J0(t) {
      var e = t.memoizedState;
      if (e !== null) return e;
      e = {
        memoizedState: ml,
        baseState: ml,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: gn,
          lastRenderedState: ml,
        },
        next: null,
      };
      var n = {};
      return (
        (e.next = {
          memoizedState: n,
          baseState: n,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: gn,
            lastRenderedState: n,
          },
          next: null,
        }),
        (t.memoizedState = e),
        (t = t.alternate),
        t !== null && (t.memoizedState = e),
        e
      );
    }
    function $0(t) {
      var e = J0(t);
      (e.next === null && (e = t.alternate.memoizedState),
        li(t, e.next.queue, {}, he()));
    }
    function Ss() {
      return Ut(za);
    }
    function F0() {
      return bt().memoizedState;
    }
    function W0() {
      return bt().memoizedState;
    }
    function gv(t) {
      for (var e = t.return; e !== null; ) {
        switch (e.tag) {
          case 24:
          case 3:
            var n = he();
            t = Ln(n);
            var l = Vn(e, t, n);
            (l !== null && (ae(l, e, n), ti(l, e, n)),
              (e = { cache: is() }),
              (t.payload = e));
            return;
        }
        e = e.return;
      }
    }
    function vv(t, e, n) {
      var l = he();
      ((n = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        No(t)
          ? P0(e, n)
          : ((n = ns(t, e, n, l)), n !== null && (ae(n, t, l), tp(n, e, l))));
    }
    function I0(t, e, n) {
      var l = he();
      li(t, e, n, l);
    }
    function li(t, e, n, l) {
      var a = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (No(t)) P0(e, a);
      else {
        var i = t.alternate;
        if (
          t.lanes === 0 &&
          (i === null || i.lanes === 0) &&
          ((i = e.lastRenderedReducer), i !== null)
        )
          try {
            var u = e.lastRenderedState,
              o = i(u, n);
            if (((a.hasEagerState = !0), (a.eagerState = o), ge(o, u)))
              return (xo(t, e, a, 0), ut === null && yo(), !1);
          } catch {}
        if (((n = ns(t, e, a, l)), n !== null))
          return (ae(n, t, l), tp(n, e, l), !0);
      }
      return !1;
    }
    function zs(t, e, n, l) {
      if (
        ((l = {
          lane: 2,
          revertLane: Rs(),
          gesture: null,
          action: l,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        No(t))
      ) {
        if (e) throw Error(N(479));
      } else ((e = ns(t, n, l, 2)), e !== null && ae(e, t, 2));
    }
    function No(t) {
      var e = t.alternate;
      return t === j || (e !== null && e === j);
    }
    function P0(t, e) {
      oa = Wu = !0;
      var n = t.pending;
      (n === null ? (e.next = e) : ((e.next = n.next), (n.next = e)),
        (t.pending = e));
    }
    function tp(t, e, n) {
      if ((n & 4194048) !== 0) {
        var l = e.lanes;
        ((l &= t.pendingLanes), (n |= l), (e.lanes = n), Ym(t, n));
      }
    }
    var Pu = {
        readContext: Ut,
        use: Eo,
        useCallback: gt,
        useContext: gt,
        useEffect: gt,
        useImperativeHandle: gt,
        useLayoutEffect: gt,
        useInsertionEffect: gt,
        useMemo: gt,
        useReducer: gt,
        useRef: gt,
        useState: gt,
        useDebugValue: gt,
        useDeferredValue: gt,
        useTransition: gt,
        useSyncExternalStore: gt,
        useId: gt,
        useHostTransitionStatus: gt,
        useFormState: gt,
        useActionState: gt,
        useOptimistic: gt,
        useMemoCache: gt,
        useCacheRefresh: gt,
        useEffectEvent: gt,
      },
      ep = {
        readContext: Ut,
        use: Eo,
        useCallback: function (t, e) {
          return ((Jt().memoizedState = [t, e === void 0 ? null : e]), t);
        },
        useContext: Ut,
        useEffect: Nd,
        useImperativeHandle: function (t, e, n) {
          ((n = n != null ? n.concat([t]) : null),
            wu(4194308, 4, V0.bind(null, e, t), n));
        },
        useLayoutEffect: function (t, e) {
          return wu(4194308, 4, t, e);
        },
        useInsertionEffect: function (t, e) {
          wu(4, 2, t, e);
        },
        useMemo: function (t, e) {
          var n = Jt();
          e = e === void 0 ? null : e;
          var l = t();
          if (Tl) {
            Rn(!0);
            try {
              t();
            } finally {
              Rn(!1);
            }
          }
          return ((n.memoizedState = [l, e]), l);
        },
        useReducer: function (t, e, n) {
          var l = Jt();
          if (n !== void 0) {
            var a = n(e);
            if (Tl) {
              Rn(!0);
              try {
                n(e);
              } finally {
                Rn(!1);
              }
            }
          } else a = e;
          return (
            (l.memoizedState = l.baseState = a),
            (t = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: t,
              lastRenderedState: a,
            }),
            (l.queue = t),
            (t = t.dispatch = vv.bind(null, j, t)),
            [l.memoizedState, t]
          );
        },
        useRef: function (t) {
          var e = Jt();
          return ((t = { current: t }), (e.memoizedState = t));
        },
        useState: function (t) {
          t = ur(t);
          var e = t.queue,
            n = I0.bind(null, j, e);
          return ((e.dispatch = n), [t.memoizedState, n]);
        },
        useDebugValue: ys,
        useDeferredValue: function (t, e) {
          var n = Jt();
          return xs(n, t, e);
        },
        useTransition: function () {
          var t = ur(!1);
          return (
            (t = K0.bind(null, j, t.queue, !0, !1)),
            (Jt().memoizedState = t),
            [!1, t]
          );
        },
        useSyncExternalStore: function (t, e, n) {
          var l = j,
            a = Jt();
          if (V) {
            if (n === void 0) throw Error(N(407));
            n = n();
          } else {
            if (((n = e()), ut === null)) throw Error(N(349));
            (K & 127) !== 0 || A0(l, e, n);
          }
          a.memoizedState = n;
          var i = { value: n, getSnapshot: e };
          return (
            (a.queue = i),
            Nd(C0.bind(null, l, i, t), [t]),
            (l.flags |= 2048),
            ha(9, { destroy: void 0 }, O0.bind(null, l, i, n, e), null),
            n
          );
        },
        useId: function () {
          var t = Jt(),
            e = ut.identifierPrefix;
          if (V) {
            var n = Je,
              l = Ke;
            ((n = (l & ~(1 << (32 - pe(l) - 1))).toString(32) + n),
              (e = "_" + e + "R_" + n),
              (n = Iu++),
              0 < n && (e += "H" + n.toString(32)),
              (e += "_"));
          } else ((n = sv++), (e = "_" + e + "r_" + n.toString(32) + "_"));
          return (t.memoizedState = e);
        },
        useHostTransitionStatus: Ss,
        useFormState: Td,
        useActionState: Td,
        useOptimistic: function (t) {
          var e = Jt();
          e.memoizedState = e.baseState = t;
          var n = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (e.queue = n),
            (e = zs.bind(null, j, !0, n)),
            (n.dispatch = e),
            [t, e]
          );
        },
        useMemoCache: gs,
        useCacheRefresh: function () {
          return (Jt().memoizedState = gv.bind(null, j));
        },
        useEffectEvent: function (t) {
          var e = Jt(),
            n = { impl: t };
          return (
            (e.memoizedState = n),
            function () {
              if (($ & 2) !== 0) throw Error(N(440));
              return n.impl.apply(void 0, arguments);
            }
          );
        },
      },
      np = {
        readContext: Ut,
        use: Eo,
        useCallback: Q0,
        useContext: Ut,
        useEffect: bs,
        useImperativeHandle: X0,
        useInsertionEffect: G0,
        useLayoutEffect: L0,
        useMemo: Z0,
        useReducer: Nu,
        useRef: Y0,
        useState: function () {
          return Nu(gn);
        },
        useDebugValue: ys,
        useDeferredValue: function (t, e) {
          var n = bt();
          return k0(n, it.memoizedState, t, e);
        },
        useTransition: function () {
          var t = Nu(gn)[0],
            e = bt().memoizedState;
          return [typeof t == "boolean" ? t : Di(t), e];
        },
        useSyncExternalStore: w0,
        useId: F0,
        useHostTransitionStatus: Ss,
        useFormState: Ed,
        useActionState: Ed,
        useOptimistic: function (t, e) {
          var n = bt();
          return R0(n, it, t, e);
        },
        useMemoCache: gs,
        useCacheRefresh: W0,
        useEffectEvent: j0,
      },
      bv = {
        readContext: Ut,
        use: Eo,
        useCallback: Q0,
        useContext: Ut,
        useEffect: bs,
        useImperativeHandle: X0,
        useInsertionEffect: G0,
        useLayoutEffect: L0,
        useMemo: Z0,
        useReducer: bc,
        useRef: Y0,
        useState: function () {
          return bc(gn);
        },
        useDebugValue: ys,
        useDeferredValue: function (t, e) {
          var n = bt();
          return it === null ? xs(n, t, e) : k0(n, it.memoizedState, t, e);
        },
        useTransition: function () {
          var t = bc(gn)[0],
            e = bt().memoizedState;
          return [typeof t == "boolean" ? t : Di(t), e];
        },
        useSyncExternalStore: w0,
        useId: F0,
        useHostTransitionStatus: Ss,
        useFormState: Md,
        useActionState: Md,
        useOptimistic: function (t, e) {
          var n = bt();
          return it !== null
            ? R0(n, it, t, e)
            : ((n.baseState = t), [t, n.queue.dispatch]);
        },
        useMemoCache: gs,
        useCacheRefresh: W0,
        useEffectEvent: j0,
      };
    function yc(t, e, n, l) {
      ((e = t.memoizedState),
        (n = n(l, e)),
        (n = n == null ? e : ot({}, e, n)),
        (t.memoizedState = n),
        t.lanes === 0 && (t.updateQueue.baseState = n));
    }
    var rr = {
      enqueueSetState: function (t, e, n) {
        t = t._reactInternals;
        var l = he(),
          a = Ln(l);
        ((a.payload = e),
          n != null && (a.callback = n),
          (e = Vn(t, a, l)),
          e !== null && (ae(e, t, l), ti(e, t, l)));
      },
      enqueueReplaceState: function (t, e, n) {
        t = t._reactInternals;
        var l = he(),
          a = Ln(l);
        ((a.tag = 1),
          (a.payload = e),
          n != null && (a.callback = n),
          (e = Vn(t, a, l)),
          e !== null && (ae(e, t, l), ti(e, t, l)));
      },
      enqueueForceUpdate: function (t, e) {
        t = t._reactInternals;
        var n = he(),
          l = Ln(n);
        ((l.tag = 2),
          e != null && (l.callback = e),
          (e = Vn(t, l, n)),
          e !== null && (ae(e, t, n), ti(e, t, n)));
      },
    };
    function wd(t, e, n, l, a, i, u) {
      return (
        (t = t.stateNode),
        typeof t.shouldComponentUpdate == "function"
          ? t.shouldComponentUpdate(l, i, u)
          : e.prototype && e.prototype.isPureReactComponent
            ? !di(n, l) || !di(a, i)
            : !0
      );
    }
    function Ad(t, e, n, l) {
      ((t = e.state),
        typeof e.componentWillReceiveProps == "function" &&
          e.componentWillReceiveProps(n, l),
        typeof e.UNSAFE_componentWillReceiveProps == "function" &&
          e.UNSAFE_componentWillReceiveProps(n, l),
        e.state !== t && rr.enqueueReplaceState(e, e.state, null));
    }
    function El(t, e) {
      var n = e;
      if ("ref" in e) {
        n = {};
        for (var l in e) l !== "ref" && (n[l] = e[l]);
      }
      if ((t = t.defaultProps)) {
        n === e && (n = ot({}, n));
        for (var a in t) n[a] === void 0 && (n[a] = t[a]);
      }
      return n;
    }
    function lp(t) {
      Xu(t);
    }
    function ap(t) {
      console.error(t);
    }
    function ip(t) {
      Xu(t);
    }
    function to(t, e) {
      try {
        var n = t.onUncaughtError;
        n(e.value, { componentStack: e.stack });
      } catch (l) {
        setTimeout(function () {
          throw l;
        });
      }
    }
    function Od(t, e, n) {
      try {
        var l = t.onCaughtError;
        l(n.value, {
          componentStack: n.stack,
          errorBoundary: e.tag === 1 ? e.stateNode : null,
        });
      } catch (a) {
        setTimeout(function () {
          throw a;
        });
      }
    }
    function sr(t, e, n) {
      return (
        (n = Ln(n)),
        (n.tag = 3),
        (n.payload = { element: null }),
        (n.callback = function () {
          to(t, e);
        }),
        n
      );
    }
    function up(t) {
      return ((t = Ln(t)), (t.tag = 3), t);
    }
    function op(t, e, n, l) {
      var a = n.type.getDerivedStateFromError;
      if (typeof a == "function") {
        var i = l.value;
        ((t.payload = function () {
          return a(i);
        }),
          (t.callback = function () {
            Od(e, n, l);
          }));
      }
      var u = n.stateNode;
      u !== null &&
        typeof u.componentDidCatch == "function" &&
        (t.callback = function () {
          (Od(e, n, l),
            typeof a != "function" &&
              (Zn === null ? (Zn = new Set([this])) : Zn.add(this)));
          var o = l.stack;
          this.componentDidCatch(l.value, {
            componentStack: o !== null ? o : "",
          });
        });
    }
    function yv(t, e, n, l, a) {
      if (
        ((n.flags |= 32768),
        l !== null && typeof l == "object" && typeof l.then == "function")
      ) {
        if (
          ((e = n.alternate),
          e !== null && yl(e, n, a, !0),
          (n = Yt.current),
          n !== null)
        ) {
          switch (n.tag) {
            case 31:
            case 13:
            case 19:
              return (
                Vt === null
                  ? co()
                  : n.alternate === null && vt === 0 && (vt = 3),
                (n.flags &= -257),
                (n.flags |= 65536),
                (n.lanes = a),
                l === Ju
                  ? (n.flags |= 16384)
                  : ((e = n.updateQueue),
                    e === null ? (n.updateQueue = new Set([l])) : e.add(l),
                    Nc(t, l, a)),
                !1
              );
            case 22:
              return (
                (n.flags |= 65536),
                l === Ju
                  ? (n.flags |= 16384)
                  : ((e = n.updateQueue),
                    e === null
                      ? ((e = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([l]),
                        }),
                        (n.updateQueue = e))
                      : ((n = e.retryQueue),
                        n === null ? (e.retryQueue = new Set([l])) : n.add(l)),
                    Nc(t, l, a)),
                !1
              );
          }
          throw Error(N(435, n.tag));
        }
        return (Nc(t, l, a), co(), !1);
      }
      if (V)
        return (
          (e = Yt.current),
          e !== null
            ? ((e.flags & 65536) === 0 && (e.flags |= 256),
              (e.flags |= 65536),
              (e.lanes = a),
              l !== Ic && ((t = Error(N(422), { cause: l })), pi(Ee(t, n))))
            : (l !== Ic && ((e = Error(N(423), { cause: l })), pi(Ee(e, n))),
              (t = t.current.alternate),
              (t.flags |= 65536),
              (a &= -a),
              (t.lanes |= a),
              (l = Ee(l, n)),
              (a = sr(t.stateNode, l, a)),
              vc(t, a),
              vt !== 4 && (vt = 2)),
          !1
        );
      var i = Error(N(520), { cause: l });
      if (
        ((i = Ee(i, n)),
        oi === null ? (oi = [i]) : oi.push(i),
        vt !== 4 && (vt = 2),
        e === null)
      )
        return !0;
      ((l = Ee(l, n)), (n = e));
      do {
        switch (n.tag) {
          case 3:
            return (
              (n.flags |= 65536),
              (t = a & -a),
              (n.lanes |= t),
              (t = sr(n.stateNode, l, t)),
              vc(n, t),
              !1
            );
          case 1:
            if (
              ((e = n.type),
              (i = n.stateNode),
              (n.flags & 128) === 0 &&
                (typeof e.getDerivedStateFromError == "function" ||
                  (i !== null &&
                    typeof i.componentDidCatch == "function" &&
                    (Zn === null || !Zn.has(i)))))
            )
              return (
                (n.flags |= 65536),
                (a &= -a),
                (n.lanes |= a),
                (a = up(a)),
                op(a, t, n, l),
                vc(n, a),
                !1
              );
            break;
          case 22:
            if (n.memoizedState !== null) return ((n.flags |= 65536), !1);
        }
        n = n.return;
      } while (n !== null);
      return !1;
    }
    var Ts = Error(N(461)),
      Tt = !1;
    function Mt(t, e, n, l) {
      e.child = t === null ? S0(e, null, n, l) : zl(e, t.child, n, l);
    }
    function Cd(t, e, n, l, a) {
      n = n.render;
      var i = e.ref;
      if ("ref" in l) {
        var u = {};
        for (var o in l) o !== "ref" && (u[o] = l[o]);
      } else u = l;
      return (
        xl(e),
        (l = ds(t, e, n, u, i, a)),
        (o = ms()),
        t !== null && !Tt
          ? (ps(t, e, a), vn(t, e, a))
          : (V && o && So(e), (e.flags |= 1), Mt(t, e, l, a), e.child)
      );
    }
    function _d(t, e, n, l, a) {
      if (t === null) {
        var i = n.type;
        return typeof i == "function" &&
          !ls(i) &&
          i.defaultProps === void 0 &&
          n.compare === null
          ? ((e.tag = 15), (e.type = i), cp(t, e, i, l, a))
          : ((t = Tu(n.type, null, l, e, e.mode, a)),
            (t.ref = e.ref),
            (t.return = e),
            (e.child = t));
      }
      if (((i = t.child), !Ms(t, a))) {
        var u = i.memoizedProps;
        if (
          ((n = n.compare),
          (n = n !== null ? n : di),
          n(u, l) && t.ref === e.ref)
        )
          return vn(t, e, a);
      }
      return (
        (e.flags |= 1),
        (t = fn(i, l)),
        (t.ref = e.ref),
        (t.return = e),
        (e.child = t)
      );
    }
    function cp(t, e, n, l, a) {
      if (t !== null) {
        var i = t.memoizedProps;
        if (di(i, l) && t.ref === e.ref)
          if (((Tt = !1), (e.pendingProps = l = i), Ms(t, a)))
            (t.flags & 131072) !== 0 && (Tt = !0);
          else return ((e.lanes = t.lanes), vn(t, e, a));
      }
      return fr(t, e, n, l, a);
    }
    function rp(t, e, n, l) {
      var a = l.children,
        i = t !== null ? t.memoizedState : null;
      if (
        (t === null &&
          e.stateNode === null &&
          (e.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        l.mode === "hidden")
      ) {
        if ((e.flags & 128) !== 0) {
          if (((i = i !== null ? i.baseLanes | n : n), t !== null)) {
            for (l = e.child = t.child, a = 0; l !== null; )
              ((a = a | l.lanes | l.childLanes), (l = l.sibling));
            l = a & ~i;
          } else ((l = 0), (e.child = null));
          return Dd(t, e, i, n, l);
        }
        if ((n & 536870912) !== 0)
          ((e.memoizedState = { baseLanes: 0, cachePool: null }),
            t !== null && Mu(e, i !== null ? i.cachePool : null),
            i !== null ? xd(e, i) : ar(),
            E0(e));
        else
          return (
            (l = e.lanes = 536870912),
            Dd(t, e, i !== null ? i.baseLanes | n : n, n, l)
          );
      } else
        i !== null
          ? (Mu(e, i.cachePool), xd(e, i), Qn(), (e.memoizedState = null))
          : (t !== null && Mu(e, null), ar(), Qn());
      return (Mt(t, e, a, n), e.child);
    }
    function ai(t, e) {
      return (
        (t !== null && t.tag === 22) ||
          e.stateNode !== null ||
          (e.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        e.sibling
      );
    }
    function Dd(t, e, n, l, a) {
      var i = us();
      return (
        (i = i === null ? null : { parent: zt._currentValue, pool: i }),
        (e.memoizedState = { baseLanes: n, cachePool: i }),
        t !== null && Mu(e, null),
        ar(),
        E0(e),
        t !== null && yl(t, e, l, !0),
        (e.childLanes = a),
        null
      );
    }
    function Au(t, e) {
      return (
        (e = wo({ mode: e.mode, children: e.children }, t.mode)),
        (e.ref = t.ref),
        (t.child = e),
        (e.return = t),
        e
      );
    }
    function Rd(t, e, n) {
      return (
        zl(e, t.child, null, n),
        (t = Au(e, e.pendingProps)),
        (t.flags |= 2),
        re(e),
        (e.memoizedState = null),
        t
      );
    }
    function xv(t, e, n) {
      var l = e.pendingProps,
        a = (e.flags & 128) !== 0;
      if (((e.flags &= -129), t === null)) {
        if (V) {
          if (l.mode === "hidden")
            return (
              (t = Au(e, l)),
              (e.lanes = 536870912),
              (t.memoizedState = { baseLanes: 0, cachePool: null }),
              ai(null, t)
            );
          if (
            (ir(e),
            (t = st)
              ? ((t = r1(t, Me)),
                (t = t !== null && t.data === "&" ? t : null),
                t !== null &&
                  ((e.memoizedState = {
                    dehydrated: t,
                    treeContext: $n !== null ? { id: Ke, overflow: Je } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = p0(t)),
                  (n.return = e),
                  (e.child = n),
                  (_t = e),
                  (st = null)))
              : (t = null),
            t === null)
          )
            throw Fn(e);
          return ((e.lanes = 536870912), null);
        }
        return Au(e, l);
      }
      var i = t.memoizedState;
      if (i !== null) {
        var u = i.dehydrated;
        if ((ir(e), a))
          if (e.flags & 256) ((e.flags &= -257), (e = Rd(t, e, n)));
          else if (e.memoizedState !== null)
            ((e.child = t.child), (e.flags |= 128), (e = null));
          else throw Error(N(558));
        else if (
          (Tt || yl(t, e, n, !1), (a = (n & t.childLanes) !== 0), Tt || a)
        ) {
          if (Wn.current === null) {
            if (
              ((l = ut),
              l !== null && ((u = jm(l, n)), u !== 0 && u !== i.retryLane))
            )
              throw ((i.retryLane = u), Ol(t, u), ae(l, t, u), Ts);
            co();
          }
          e = Rd(t, e, n);
        } else
          ((t = i.treeContext),
            (st = Ne(u.nextSibling)),
            (_t = e),
            (V = !0),
            (Gn = null),
            (Me = !1),
            t !== null && g0(e, t),
            (e = Au(e, l)),
            (e.flags |= 134221824));
        return e;
      }
      return (
        (t = fn(t.child, { mode: l.mode, children: l.children })),
        (t.ref = e.ref),
        (e.child = t),
        (t.return = e),
        t
      );
    }
    function Ll(t, e) {
      var n = e.ref;
      if (n === null) t !== null && t.ref !== null && (e.flags |= 4194816);
      else {
        if (typeof n != "function" && typeof n != "object") throw Error(N(284));
        (t === null || t.ref !== n) && (e.flags |= 4194816);
      }
    }
    function fr(t, e, n, l, a) {
      return (
        xl(e),
        (n = ds(t, e, n, l, void 0, a)),
        (l = ms()),
        t !== null && !Tt
          ? (ps(t, e, a), vn(t, e, a))
          : (V && l && So(e), (e.flags |= 1), Mt(t, e, n, a), e.child)
      );
    }
    function Ud(t, e, n, l, a, i) {
      return (
        xl(e),
        (e.updateQueue = null),
        (n = N0(e, l, n, a)),
        M0(t),
        (l = ms()),
        t !== null && !Tt
          ? (ps(t, e, i), vn(t, e, i))
          : (V && l && So(e), (e.flags |= 1), Mt(t, e, n, i), e.child)
      );
    }
    function Hd(t, e, n, l, a) {
      if ((xl(e), e.stateNode === null)) {
        var i = Il,
          u = n.contextType;
        (typeof u == "object" && u !== null && (i = Ut(u)),
          (i = new n(l, i)),
          (e.memoizedState =
            i.state !== null && i.state !== void 0 ? i.state : null),
          (i.updater = rr),
          (e.stateNode = i),
          (i._reactInternals = e),
          (i = e.stateNode),
          (i.props = l),
          (i.state = e.memoizedState),
          (i.refs = {}),
          cs(e),
          (u = n.contextType),
          (i.context = typeof u == "object" && u !== null ? Ut(u) : Il),
          (i.state = e.memoizedState),
          (u = n.getDerivedStateFromProps),
          typeof u == "function" &&
            (yc(e, n, u, l), (i.state = e.memoizedState)),
          typeof n.getDerivedStateFromProps == "function" ||
            typeof i.getSnapshotBeforeUpdate == "function" ||
            (typeof i.UNSAFE_componentWillMount != "function" &&
              typeof i.componentWillMount != "function") ||
            ((u = i.state),
            typeof i.componentWillMount == "function" && i.componentWillMount(),
            typeof i.UNSAFE_componentWillMount == "function" &&
              i.UNSAFE_componentWillMount(),
            u !== i.state && rr.enqueueReplaceState(i, i.state, null),
            ni(e, l, i, a),
            ei(),
            (i.state = e.memoizedState)),
          typeof i.componentDidMount == "function" && (e.flags |= 4194308),
          (l = !0));
      } else if (t === null) {
        i = e.stateNode;
        var o = e.memoizedProps,
          f = El(n, o);
        i.props = f;
        var h = i.context,
          r = n.contextType;
        ((u = Il), typeof r == "object" && r !== null && (u = Ut(r)));
        var s = n.getDerivedStateFromProps;
        ((r =
          typeof s == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function"),
          (o = e.pendingProps !== o),
          r ||
            (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
              typeof i.componentWillReceiveProps != "function") ||
            ((o || h !== u) && Ad(e, i, l, u)),
          (_n = !1));
        var m = e.memoizedState;
        ((i.state = m),
          ni(e, l, i, a),
          ei(),
          (h = e.memoizedState),
          o || m !== h || _n
            ? (typeof s == "function" &&
                (yc(e, n, s, l), (h = e.memoizedState)),
              (f = _n || wd(e, n, f, l, m, h, u))
                ? (r ||
                    (typeof i.UNSAFE_componentWillMount != "function" &&
                      typeof i.componentWillMount != "function") ||
                    (typeof i.componentWillMount == "function" &&
                      i.componentWillMount(),
                    typeof i.UNSAFE_componentWillMount == "function" &&
                      i.UNSAFE_componentWillMount()),
                  typeof i.componentDidMount == "function" &&
                    (e.flags |= 4194308))
                : (typeof i.componentDidMount == "function" &&
                    (e.flags |= 4194308),
                  (e.memoizedProps = l),
                  (e.memoizedState = h)),
              (i.props = l),
              (i.state = h),
              (i.context = u),
              (l = f))
            : (typeof i.componentDidMount == "function" && (e.flags |= 4194308),
              (l = !1)));
      } else {
        ((i = e.stateNode),
          nr(t, e),
          (u = e.memoizedProps),
          (r = El(n, u)),
          (i.props = r),
          (s = e.pendingProps),
          (m = i.context),
          (h = n.contextType),
          (f = Il),
          typeof h == "object" && h !== null && (f = Ut(h)),
          (o = n.getDerivedStateFromProps),
          (h =
            typeof o == "function" ||
            typeof i.getSnapshotBeforeUpdate == "function") ||
            (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
              typeof i.componentWillReceiveProps != "function") ||
            ((u !== s || m !== f) && Ad(e, i, l, f)),
          (_n = !1),
          (m = e.memoizedState),
          (i.state = m),
          ni(e, l, i, a),
          ei());
        var g = e.memoizedState;
        u !== s ||
        m !== g ||
        _n ||
        (t !== null && t.dependencies !== null && Ku(t.dependencies))
          ? (typeof o == "function" && (yc(e, n, o, l), (g = e.memoizedState)),
            (r =
              _n ||
              wd(e, n, r, l, m, g, f) ||
              (t !== null && t.dependencies !== null && Ku(t.dependencies)))
              ? (h ||
                  (typeof i.UNSAFE_componentWillUpdate != "function" &&
                    typeof i.componentWillUpdate != "function") ||
                  (typeof i.componentWillUpdate == "function" &&
                    i.componentWillUpdate(l, g, f),
                  typeof i.UNSAFE_componentWillUpdate == "function" &&
                    i.UNSAFE_componentWillUpdate(l, g, f)),
                typeof i.componentDidUpdate == "function" && (e.flags |= 4),
                typeof i.getSnapshotBeforeUpdate == "function" &&
                  (e.flags |= 1024))
              : (typeof i.componentDidUpdate != "function" ||
                  (u === t.memoizedProps && m === t.memoizedState) ||
                  (e.flags |= 4),
                typeof i.getSnapshotBeforeUpdate != "function" ||
                  (u === t.memoizedProps && m === t.memoizedState) ||
                  (e.flags |= 1024),
                (e.memoizedProps = l),
                (e.memoizedState = g)),
            (i.props = l),
            (i.state = g),
            (i.context = f),
            (l = r))
          : (typeof i.componentDidUpdate != "function" ||
              (u === t.memoizedProps && m === t.memoizedState) ||
              (e.flags |= 4),
            typeof i.getSnapshotBeforeUpdate != "function" ||
              (u === t.memoizedProps && m === t.memoizedState) ||
              (e.flags |= 1024),
            (l = !1));
      }
      return (
        (i = l),
        Ll(t, e),
        (l = (e.flags & 128) !== 0),
        i || l
          ? ((i = e.stateNode),
            (n =
              l && typeof n.getDerivedStateFromError != "function"
                ? null
                : i.render()),
            (e.flags |= 1),
            t !== null && l
              ? ((e.child = zl(e, t.child, null, a)),
                (e.child = zl(e, null, n, a)))
              : Mt(t, e, n, a),
            (e.memoizedState = i.state),
            (t = e.child))
          : (t = vn(t, e, a)),
        t
      );
    }
    function qd(t, e, n, l) {
      return (bl(), (e.flags |= 256), Mt(t, e, n, l), e.child);
    }
    var dr = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function mr(t) {
      return { baseLanes: t, cachePool: b0() };
    }
    function pr(t, e, n) {
      return ((t = t !== null ? t.childLanes & ~n : 0), e && (t |= fe), t);
    }
    function sp(t, e, n) {
      var l = e.pendingProps,
        a = !1,
        i = (e.flags & 128) !== 0,
        u;
      if (
        ((u = i) ||
          (u =
            t !== null && t.memoizedState === null
              ? !1
              : (qt.current & 2) !== 0),
        u && ((a = !0), (e.flags &= -129)),
        (u = (e.flags & 32) !== 0),
        (e.flags &= -33),
        t === null)
      ) {
        if (V) {
          if (
            (a ? Xn(e) : Qn(),
            (t = st)
              ? ((t = r1(t, Me)),
                (t = t !== null && t.data !== "&" ? t : null),
                t !== null &&
                  ((e.memoizedState = {
                    dehydrated: t,
                    treeContext: $n !== null ? { id: Ke, overflow: Je } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = p0(t)),
                  (n.return = e),
                  (e.child = n),
                  (_t = e),
                  (st = null)))
              : (t = null),
            t === null)
          )
            throw Fn(e);
          return (Bs(t) ? (e.lanes = 32) : (e.lanes = 536870912), null);
        }
        return (
          (i = l.children),
          (l = l.fallback),
          a
            ? (Qn(),
              (a = e.mode),
              (i = wo({ mode: "hidden", children: i }, a)),
              (l = pl(l, a, n, null)),
              (i.return = e),
              (l.return = e),
              (i.sibling = l),
              (e.child = i),
              (l = e.child),
              (l.memoizedState = mr(n)),
              (l.childLanes = pr(t, u, n)),
              (e.memoizedState = dr),
              ai(null, l))
            : (Xn(e), Es(e, i))
        );
      }
      var o = t.memoizedState;
      if (o !== null) {
        var f = o.dehydrated;
        if (f !== null) return Sv(t, e, i, u, l, f, o, n);
      }
      return a
        ? (Qn(),
          (a = l.fallback),
          (i = e.mode),
          (o = t.child),
          (f = o.sibling),
          (l = fn(o, { mode: "hidden", children: l.children })),
          (l.subtreeFlags = o.subtreeFlags & 1206910976),
          f !== null
            ? (a = fn(f, a))
            : ((a = pl(a, i, n, null)), (a.flags |= 2)),
          (a.return = e),
          (l.return = e),
          (l.sibling = a),
          (e.child = l),
          ai(null, l),
          (l = e.child),
          (a = t.child.memoizedState),
          a === null
            ? (a = mr(n))
            : ((i = a.cachePool),
              i !== null
                ? ((o = zt._currentValue),
                  (i = i.parent !== o ? { parent: o, pool: o } : i))
                : (i = b0()),
              (a = { baseLanes: a.baseLanes | n, cachePool: i })),
          (l.memoizedState = a),
          (l.childLanes = pr(t, u, n)),
          (e.memoizedState = dr),
          ai(t.child, l))
        : (Xn(e),
          (n = t.child),
          (t = n.sibling),
          (n = fn(n, { mode: "visible", children: l.children })),
          (n.return = e),
          (n.sibling = null),
          t !== null &&
            ((u = e.deletions),
            u === null ? ((e.deletions = [t]), (e.flags |= 16)) : u.push(t)),
          (e.child = n),
          (e.memoizedState = null),
          n);
    }
    function Es(t, e) {
      return (
        (e = wo({ mode: "visible", children: e }, t.mode)),
        (e.return = t),
        (t.child = e)
      );
    }
    function wo(t, e) {
      return ((t = le(22, t, null, e)), (t.lanes = 0), t);
    }
    function ru(t, e, n) {
      return (
        zl(e, t.child, null, n),
        (t = Es(e, e.pendingProps.children)),
        (t.flags |= 2),
        (e.memoizedState = null),
        t
      );
    }
    function Sv(t, e, n, l, a, i, u, o) {
      if (n)
        return e.flags & 256
          ? (Xn(e), (e.flags &= -257), ru(t, e, o))
          : e.memoizedState !== null
            ? (Qn(), (e.child = t.child), (e.flags |= 128), null)
            : (Qn(),
              (i = a.fallback),
              (u = e.mode),
              (a = wo({ mode: "visible", children: a.children }, u)),
              (i = pl(i, u, o, null)),
              (i.flags |= 2),
              (a.return = e),
              (i.return = e),
              (a.sibling = i),
              (e.child = a),
              zl(e, t.child, null, o),
              (a = e.child),
              (a.memoizedState = mr(o)),
              (a.childLanes = pr(t, l, o)),
              (e.memoizedState = dr),
              ai(null, a));
      if ((Xn(e), Bs(i))) {
        if (((l = i.nextSibling && i.nextSibling.dataset), l)) var f = l.dgst;
        return (
          (l = f),
          l !== "" &&
            ((a = Error(N(419))),
            (a.stack = ""),
            (a.digest = l),
            pi({ value: a, source: null, stack: null })),
          ru(t, e, o)
        );
      }
      if ((Tt || yl(t, e, o, !1), (l = (o & t.childLanes) !== 0), Tt || l)) {
        if (Wn.current !== null) return ru(t, e, o);
        if (
          ((l = ut),
          l !== null && ((a = jm(l, o)), a !== 0 && a !== u.retryLane))
        )
          throw ((u.retryLane = a), Ol(t, a), ae(l, t, a), Ts);
        return (jr(i) || co(), ru(t, e, o));
      }
      return jr(i)
        ? ((e.flags |= 192), (e.child = t.child), null)
        : ((t = u.treeContext),
          (st = Ne(i.nextSibling)),
          (_t = e),
          (V = !0),
          (Gn = null),
          (Me = !1),
          t !== null && g0(e, t),
          (e = Es(e, a.children)),
          (e.flags |= 134221824),
          e);
    }
    function Bd(t, e, n) {
      t.lanes |= e;
      var l = t.alternate;
      (l !== null && (l.lanes |= e), Eu(t.return, e, n));
    }
    function Yd(t) {
      for (var e = null; t !== null; ) {
        var n = t.alternate;
        (n !== null && Fu(n) === null && (e = t), (t = t.sibling));
      }
      return e;
    }
    function su(t, e, n, l, a, i) {
      var u = t.memoizedState;
      u === null
        ? (t.memoizedState = {
            isBackwards: e,
            rendering: null,
            renderingStartTime: 0,
            last: l,
            tail: n,
            tailMode: a,
            treeForkCount: i,
          })
        : ((u.isBackwards = e),
          (u.rendering = null),
          (u.renderingStartTime = 0),
          (u.last = l),
          (u.tail = n),
          (u.tailMode = a),
          (u.treeForkCount = i));
    }
    function xc(t) {
      var e = t.child;
      for (t.child = null; e !== null; ) {
        var n = e.sibling;
        ((e.sibling = t.child), (t.child = e), (e = n));
      }
    }
    function hr(t, e, n) {
      var l = e.pendingProps,
        a = l.revealOrder,
        i = l.tail;
      l = l.children;
      var u = qt.current;
      if (e.flags & 128) return (gi(e, u), null);
      var o = (u & 2) !== 0;
      if (
        (o ? ((u = (u & 1) | 2), (e.flags |= 128)) : (u &= 1),
        gi(e, u),
        a === "backwards" && t !== null
          ? (xc(t), Mt(t, e, l, n), xc(t))
          : Mt(t, e, l, n),
        (l = V ? mi : 0),
        !o && t !== null && (t.flags & 128) !== 0)
      )
        t: for (t = e.child; t !== null; ) {
          if (t.tag === 13) t.memoizedState !== null && Bd(t, n, e);
          else if (t.tag === 19) Bd(t, n, e);
          else if (t.child !== null) {
            ((t.child.return = t), (t = t.child));
            continue;
          }
          if (t === e) break t;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) break t;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      switch (a) {
        case "backwards":
          ((n = Yd(e.child)),
            n === null
              ? ((a = e.child), (e.child = null))
              : ((a = n.sibling), (n.sibling = null), xc(e)),
            su(e, !0, a, null, i, l));
          break;
        case "unstable_legacy-backwards":
          for (n = null, a = e.child, e.child = null; a !== null; ) {
            if (((t = a.alternate), t !== null && Fu(t) === null)) {
              e.child = a;
              break;
            }
            ((t = a.sibling), (a.sibling = n), (n = a), (a = t));
          }
          su(e, !0, n, null, i, l);
          break;
        case "together":
          su(e, !1, null, null, void 0, l);
          break;
        case "independent":
          e.memoizedState = null;
          break;
        default:
          ((n = Yd(e.child)),
            n === null
              ? ((a = e.child), (e.child = null))
              : ((a = n.sibling), (n.sibling = null)),
            su(e, !1, a, n, i, l));
      }
      return e.child;
    }
    function jd(t, e, n) {
      var l = e.pendingProps;
      return (Hn(e, e.type, l.value), Mt(t, e, l.children, n), e.child);
    }
    function vn(t, e, n) {
      if (
        (t !== null && (e.dependencies = t.dependencies),
        (Pn |= e.lanes),
        (n & e.childLanes) === 0)
      )
        if (t !== null) {
          if ((yl(t, e, n, !1), (n & e.childLanes) === 0)) return null;
        } else return null;
      if (t !== null && e.child !== t.child) throw Error(N(153));
      if (e.child !== null) {
        for (
          t = e.child, n = fn(t, t.pendingProps), e.child = n, n.return = e;
          t.sibling !== null;

        )
          ((t = t.sibling),
            (n = n.sibling = fn(t, t.pendingProps)),
            (n.return = e));
        n.sibling = null;
      }
      return e.child;
    }
    function Ms(t, e) {
      return (t.lanes & e) !== 0
        ? !0
        : ((t = t.dependencies), !!(t !== null && Ku(t)));
    }
    function zv(t, e, n) {
      switch (e.tag) {
        case 3:
          (ju(e, e.stateNode.containerInfo),
            Hn(e, zt, t.memoizedState.cache),
            bl());
          break;
        case 27:
        case 5:
          Vc(e);
          break;
        case 4:
          ju(e, e.stateNode.containerInfo);
          break;
        case 10:
          Hn(e, e.type, e.memoizedProps.value);
          break;
        case 31:
          if (e.memoizedState !== null) return ((e.flags |= 128), ir(e), null);
          break;
        case 13:
          var l = e.memoizedState;
          if (l !== null) {
            if (l.dehydrated !== null) return (Xn(e), (e.flags |= 128), null);
            l = yl(t, e, n, !1);
            var a = e.child.childLanes;
            return l || (n & a) !== 0
              ? sp(t, e, n)
              : (Xn(e), (t = vn(t, e, n)), t !== null ? t.sibling : null);
          }
          Xn(e);
          break;
        case 19:
          if (e.flags & 128) return hr(t, e, n);
          if (
            ((a = (t.flags & 128) !== 0),
            (l = (n & e.childLanes) !== 0),
            l || (yl(t, e, n, !1), (l = (n & e.childLanes) !== 0)),
            a)
          ) {
            if (l) return hr(t, e, n);
            e.flags |= 128;
          }
          if (
            ((a = e.memoizedState),
            a !== null &&
              ((a.rendering = null), (a.tail = null), (a.lastEffect = null)),
            gi(e, qt.current),
            l)
          )
            break;
          return null;
        case 22:
          return ((e.lanes = 0), rp(t, e, n, e.pendingProps));
        case 24:
          Hn(e, zt, t.memoizedState.cache);
      }
      return vn(t, e, n);
    }
    function fp(t, e, n) {
      if (t !== null)
        if (t.memoizedProps !== e.pendingProps) Tt = !0;
        else {
          if (!Ms(t, n) && (e.flags & 128) === 0)
            return ((Tt = !1), zv(t, e, n));
          Tt = (t.flags & 131072) !== 0;
        }
      else ((Tt = !1), V && (e.flags & 1048576) !== 0 && h0(e, mi, e.index));
      switch (((e.lanes = 0), e.tag)) {
        case 16:
          t: {
            var l = e.pendingProps;
            if (((t = rl(e.elementType)), (e.type = t), typeof t == "function"))
              ls(t)
                ? ((l = El(t, l)), (e.tag = 1), (e = Hd(null, e, t, l, n)))
                : ((e.tag = 0), (e = fr(null, e, t, l, n)));
            else {
              if (t != null) {
                var a = t.$$typeof;
                if (a === Qr) {
                  ((e.tag = 11), (e = Cd(null, e, t, l, n)));
                  break t;
                } else if (a === Zr) {
                  ((e.tag = 14), (e = _d(null, e, t, l, n)));
                  break t;
                } else if (a === Ze) {
                  ((e.tag = 10), (e.type = t), (e = jd(null, e, n)));
                  break t;
                }
              }
              throw ((e = Gc(t) || t), Error(N(306, e, "")));
            }
          }
          return e;
        case 0:
          return fr(t, e, e.type, e.pendingProps, n);
        case 1:
          return ((l = e.type), (a = El(l, e.pendingProps)), Hd(t, e, l, a, n));
        case 3:
          t: {
            if ((ju(e, e.stateNode.containerInfo), t === null))
              throw Error(N(387));
            l = e.pendingProps;
            var i = e.memoizedState;
            ((a = i.element), nr(t, e), ni(e, l, null, n));
            var u = e.memoizedState;
            if (
              ((l = u.cache),
              Hn(e, zt, l),
              l !== i.cache && tr(e, [zt], n, !0),
              ei(),
              (l = u.element),
              i.isDehydrated)
            )
              if (
                ((i = { element: l, isDehydrated: !1, cache: u.cache }),
                (e.updateQueue.baseState = i),
                (e.memoizedState = i),
                e.flags & 256)
              ) {
                e = qd(t, e, l, n);
                break t;
              } else if (l !== a) {
                ((a = Ee(Error(N(424)), e)), pi(a), (e = qd(t, e, l, n)));
                break t;
              } else
                for (
                  t = e.stateNode.containerInfo,
                    t.nodeType === 9
                      ? (t = t.body)
                      : (t = t.nodeName === "HTML" ? t.ownerDocument.body : t),
                    st = Ne(t.firstChild),
                    _t = e,
                    V = !0,
                    Gn = null,
                    Me = !0,
                    n = S0(e, null, l, n),
                    e.child = n;
                  n;

                )
                  ((n.flags = (n.flags & -3) | 134221824), (n = n.sibling));
            else {
              if ((bl(), l === a)) {
                e = vn(t, e, n);
                break t;
              }
              Mt(t, e, l, n);
            }
            e = e.child;
          }
          return e;
        case 26:
          return (
            Ll(t, e),
            t === null
              ? (n = dm(e.type, null, e.pendingProps, null))
                ? (e.memoizedState = n)
                : V || (e.stateNode = t1(e.type, e.pendingProps, jn.current, e))
              : (e.memoizedState = dm(
                  e.type,
                  t.memoizedProps,
                  e.pendingProps,
                  t.memoizedState,
                )),
            null
          );
        case 27:
          return (
            Vc(e),
            t === null &&
              V &&
              ((l = e.stateNode = s1(e.type, e.pendingProps, jn.current)),
              (_t = e),
              (Me = !0),
              (a = st),
              el(e.type) ? ((Gr = a), (st = Ne(l.firstChild))) : (st = a)),
            Mt(t, e, e.pendingProps.children, n),
            Ll(t, e),
            t === null && (e.flags |= 4194304),
            e.child
          );
        case 5:
          return (
            t === null &&
              V &&
              ((a = l = st) &&
                ((l = pb(l, e.type, e.pendingProps, Me)),
                l !== null
                  ? ((e.stateNode = l),
                    (_t = e),
                    (st = Ne(l.firstChild)),
                    (Me = !1),
                    (a = !0))
                  : (a = !1)),
              a || Fn(e)),
            Vc(e),
            (a = e.type),
            (i = e.pendingProps),
            (u = t !== null ? t.memoizedProps : null),
            (l = i.children),
            qr(a, i) ? (l = null) : u !== null && qr(a, u) && (e.flags |= 32),
            e.memoizedState !== null &&
              ((a = ds(t, e, fv, null, null, n)), (za._currentValue = a)),
            Ll(t, e),
            Mt(t, e, l, n),
            e.child
          );
        case 6:
          return (
            t === null &&
              V &&
              ((t = n = st) &&
                ((n = hb(n, e.pendingProps, Me)),
                n !== null
                  ? ((e.stateNode = n), (_t = e), (st = null), (t = !0))
                  : (t = !1)),
              t || Fn(e)),
            null
          );
        case 13:
          return sp(t, e, n);
        case 4:
          return (
            ju(e, e.stateNode.containerInfo),
            (l = e.pendingProps),
            t === null ? (e.child = zl(e, null, l, n)) : Mt(t, e, l, n),
            e.child
          );
        case 11:
          return Cd(t, e, e.type, e.pendingProps, n);
        case 7:
          return ((l = e.pendingProps), Ll(t, e), Mt(t, e, l, n), e.child);
        case 8:
          return (Mt(t, e, e.pendingProps.children, n), e.child);
        case 12:
          return (Mt(t, e, e.pendingProps.children, n), e.child);
        case 10:
          return jd(t, e, n);
        case 9:
          return (
            (a = e.type._context),
            (l = e.pendingProps.children),
            xl(e),
            (a = Ut(a)),
            (l = l(a)),
            (e.flags |= 1),
            Mt(t, e, l, n),
            e.child
          );
        case 14:
          return _d(t, e, e.type, e.pendingProps, n);
        case 15:
          return cp(t, e, e.type, e.pendingProps, n);
        case 19:
          return hr(t, e, n);
        case 31:
          return xv(t, e, n);
        case 22:
          return rp(t, e, n, e.pendingProps);
        case 24:
          return (
            xl(e),
            (l = Ut(zt)),
            t === null
              ? ((a = us()),
                a === null &&
                  ((a = ut),
                  (i = is()),
                  (a.pooledCache = i),
                  i.refCount++,
                  i !== null && (a.pooledCacheLanes |= n),
                  (a = i)),
                (e.memoizedState = { parent: l, cache: a }),
                cs(e),
                Hn(e, zt, a))
              : ((t.lanes & n) !== 0 && (nr(t, e), ni(e, null, null, n), ei()),
                (a = t.memoizedState),
                (i = e.memoizedState),
                a.parent !== l
                  ? ((a = { parent: l, cache: l }),
                    (e.memoizedState = a),
                    e.lanes === 0 &&
                      (e.memoizedState = e.updateQueue.baseState = a),
                    Hn(e, zt, l))
                  : ((l = i.cache),
                    Hn(e, zt, l),
                    l !== a.cache && tr(e, [zt], n, !0))),
            Mt(t, e, e.pendingProps.children, n),
            e.child
          );
        case 30:
          return (
            e.stateNode === null &&
              (e.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
            (l = e.pendingProps),
            l.name != null && l.name !== "auto"
              ? (e.flags |= t === null ? 18882560 : 18874368)
              : V && So(e),
            t !== null && t.memoizedProps.name !== l.name
              ? (e.flags |= 4194816)
              : Ll(t, e),
            Mt(t, e, l.children, n),
            e.child
          );
        case 29:
          throw e.pendingProps;
      }
      throw Error(N(156, e.tag));
    }
    function cn(t) {
      t.flags |= 4;
    }
    function Sc(t, e, n, l, a) {
      var i;
      if (
        ((i = (t.mode & 32) !== 0) &&
          (i =
            n === null
              ? hm(e, l)
              : hm(e, l) && (l.src !== n.src || l.srcSet !== n.srcSet)),
        i)
      ) {
        if (((t.flags |= 16777216), (a & 335544128) === a))
          if (t.stateNode.complete) t.flags |= 8192;
          else if (Gp()) t.flags |= 8192;
          else throw ((gl = Ju), os);
      } else t.flags &= -16777217;
    }
    function Gd(t, e) {
      if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
        t.flags &= -16777217;
      else if (((t.flags |= 16777216), !p1(e)))
        if (Gp()) t.flags |= 8192;
        else throw ((gl = Ju), os);
    }
    function fu(t, e) {
      (e !== null && (t.flags |= 4),
        t.flags & 16384 &&
          ((e = t.tag !== 22 ? qm() : 536870912), (t.lanes |= e), (ga |= e)));
    }
    function La(t, e) {
      if (!V)
        switch (t.tailMode) {
          case "visible":
            break;
          case "collapsed":
            for (var n = t.tail, l = null; n !== null; )
              (n.alternate !== null && (l = n), (n = n.sibling));
            l === null
              ? e || t.tail === null
                ? (t.tail = null)
                : (t.tail.sibling = null)
              : (l.sibling = null);
            break;
          default:
            for (e = t.tail, n = null; e !== null; )
              (e.alternate !== null && (n = e), (e = e.sibling));
            n === null ? (t.tail = null) : (n.sibling = null);
        }
    }
    function rt(t) {
      var e = t.alternate !== null && t.alternate.child === t.child,
        n = 0,
        l = 0;
      if (e)
        for (var a = t.child; a !== null; )
          ((n |= a.lanes | a.childLanes),
            (l |= a.subtreeFlags & 1206910976),
            (l |= a.flags & 1206910976),
            (a.return = t),
            (a = a.sibling));
      else
        for (a = t.child; a !== null; )
          ((n |= a.lanes | a.childLanes),
            (l |= a.subtreeFlags),
            (l |= a.flags),
            (a.return = t),
            (a = a.sibling));
      return ((t.subtreeFlags |= l), (t.childLanes = n), e);
    }
    function Tv(t, e, n) {
      var l = e.pendingProps;
      switch ((as(e), e.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (rt(e), null);
        case 1:
          return (rt(e), null);
        case 3:
          return (
            (n = e.stateNode),
            (l = null),
            t !== null && (l = t.memoizedState.cache),
            e.memoizedState.cache !== l && (e.flags |= 2048),
            dn(zt),
            da(),
            n.pendingContext &&
              ((n.context = n.pendingContext), (n.pendingContext = null)),
            (t === null || t.child === null) &&
              (jl(e)
                ? cn(e)
                : t === null ||
                  (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                  ((e.flags |= 1024), gc())),
            rt(e),
            null
          );
        case 26:
          var a = e.type,
            i = e.memoizedState;
          return (
            t === null
              ? (cn(e),
                i !== null ? (rt(e), Gd(e, i)) : (rt(e), Sc(e, a, null, l, n)))
              : i
                ? i !== t.memoizedState
                  ? (cn(e), rt(e), Gd(e, i))
                  : (rt(e), (e.flags &= -16777217))
                : ((t = t.memoizedProps),
                  t !== l && cn(e),
                  rt(e),
                  Sc(e, a, t, l, n)),
            null
          );
        case 27:
          if (
            (Gu(e),
            (n = jn.current),
            (a = e.type),
            t !== null && e.stateNode != null)
          )
            t.memoizedProps !== l && cn(e);
          else {
            if (!l) {
              if (e.stateNode === null) throw Error(N(166));
              return (rt(e), (e.subtreeFlags &= -33554433), null);
            }
            ((t = $e.current),
              jl(e) ? md(e, t) : ((t = s1(a, l, n)), (e.stateNode = t), cn(e)));
          }
          return (rt(e), (e.subtreeFlags &= -33554433), null);
        case 5:
          if ((Gu(e), (a = e.type), t !== null && e.stateNode != null))
            t.memoizedProps !== l && cn(e);
          else {
            if (!l) {
              if (e.stateNode === null) throw Error(N(166));
              return (rt(e), (e.subtreeFlags &= -33554433), null);
            }
            if (((i = $e.current), jl(e))) md(e, i);
            else {
              var u = xi(jn.current);
              switch (i) {
                case 1:
                  i = u.createElementNS("http://www.w3.org/2000/svg", a);
                  break;
                case 2:
                  i = u.createElementNS(
                    "http://www.w3.org/1998/Math/MathML",
                    a,
                  );
                  break;
                default:
                  switch (a) {
                    case "svg":
                      i = u.createElementNS("http://www.w3.org/2000/svg", a);
                      break;
                    case "math":
                      i = u.createElementNS(
                        "http://www.w3.org/1998/Math/MathML",
                        a,
                      );
                      break;
                    case "script":
                      ((i = u.createElement("div")),
                        (i.innerHTML = "<script><\/script>"),
                        (i = i.removeChild(i.firstChild)));
                      break;
                    case "select":
                      ((i =
                        typeof l.is == "string"
                          ? u.createElement("select", { is: l.is })
                          : u.createElement("select")),
                        l.multiple
                          ? (i.multiple = !0)
                          : l.size && (i.size = l.size));
                      break;
                    default:
                      i =
                        typeof l.is == "string"
                          ? u.createElement(a, { is: l.is })
                          : u.createElement(a);
                  }
              }
              ((i[Rt] = e), (i[ue] = l));
              t: for (u = e.child; u !== null; ) {
                if (u.tag === 5 || u.tag === 6) i.appendChild(u.stateNode);
                else if (u.tag !== 4 && u.tag !== 27 && u.child !== null) {
                  ((u.child.return = u), (u = u.child));
                  continue;
                }
                if (u === e) break t;
                for (; u.sibling === null; ) {
                  if (u.return === null || u.return === e) break t;
                  u = u.return;
                }
                ((u.sibling.return = u.return), (u = u.sibling));
              }
              e.stateNode = i;
              t: switch ((Bt(i, a, l), a)) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  l = !!l.autoFocus;
                  break t;
                case "img":
                  l = !0;
                  break t;
                default:
                  l = !1;
              }
              l && cn(e);
            }
          }
          return (
            rt(e),
            (e.subtreeFlags &= -33554433),
            Sc(
              e,
              e.type,
              t === null ? null : t.memoizedProps,
              e.pendingProps,
              n,
            ),
            null
          );
        case 6:
          if (t && e.stateNode != null) t.memoizedProps !== l && cn(e);
          else {
            if (typeof l != "string" && e.stateNode === null)
              throw Error(N(166));
            if (((t = jn.current), jl(e))) {
              if (
                ((t = e.stateNode),
                (n = e.memoizedProps),
                (l = null),
                (a = _t),
                a !== null)
              )
                switch (a.tag) {
                  case 27:
                  case 5:
                    l = a.memoizedProps;
                }
              ((t[Rt] = e),
                (t = !!(
                  t.nodeValue === n ||
                  (l !== null && l.suppressHydrationWarning === !0) ||
                  Ip(t.nodeValue, n)
                )),
                t || Fn(e, !0));
            } else
              ((t = xi(t).createTextNode(l)), (t[Rt] = e), (e.stateNode = t));
          }
          return (rt(e), null);
        case 31:
          if (((n = e.memoizedState), t === null || t.memoizedState !== null)) {
            if (((l = jl(e)), n !== null)) {
              if (t === null) {
                if (!l) throw Error(N(318));
                if (
                  ((t = e.memoizedState),
                  (t = t !== null ? t.dehydrated : null),
                  !t)
                )
                  throw Error(N(557));
                t[Rt] = e;
              } else
                (bl(),
                  (e.flags & 128) === 0 && (e.memoizedState = null),
                  (e.flags |= 4));
              (rt(e), (t = !1));
            } else
              ((n = gc()),
                t !== null &&
                  t.memoizedState !== null &&
                  (t.memoizedState.hydrationErrors = n),
                (t = !0));
            if (!t) return e.flags & 256 ? (re(e), e) : (re(e), null);
            if ((e.flags & 128) !== 0) throw Error(N(558));
          }
          return (rt(e), null);
        case 13:
          if (
            ((l = e.memoizedState),
            t === null ||
              (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
          ) {
            if (((a = jl(e)), l !== null && l.dehydrated !== null)) {
              if (t === null) {
                if (!a) throw Error(N(318));
                if (
                  ((a = e.memoizedState),
                  (a = a !== null ? a.dehydrated : null),
                  !a)
                )
                  throw Error(N(317));
                a[Rt] = e;
              } else
                (bl(),
                  (e.flags & 128) === 0 && (e.memoizedState = null),
                  (e.flags |= 4));
              (rt(e), (a = !1));
            } else
              ((a = gc()),
                t !== null &&
                  t.memoizedState !== null &&
                  (t.memoizedState.hydrationErrors = a),
                (a = !0));
            if (!a) return e.flags & 256 ? (re(e), e) : (re(e), null);
          }
          return (
            re(e),
            (e.flags & 128) !== 0
              ? ((e.lanes = n), e)
              : ((n = l !== null),
                (t = t !== null && t.memoizedState !== null),
                n &&
                  ((l = e.child),
                  (a = null),
                  l.alternate !== null &&
                    l.alternate.memoizedState !== null &&
                    l.alternate.memoizedState.cachePool !== null &&
                    (a = l.alternate.memoizedState.cachePool.pool),
                  (i = null),
                  l.memoizedState !== null &&
                    l.memoizedState.cachePool !== null &&
                    (i = l.memoizedState.cachePool.pool),
                  i !== a && (l.flags |= 2048)),
                n !== t && n && (e.child.flags |= 8192),
                fu(e, e.updateQueue),
                rt(e),
                null)
          );
        case 4:
          return (
            da(),
            t === null && Us(e.stateNode.containerInfo),
            (e.flags |= 67108864),
            rt(e),
            null
          );
        case 10:
          return (dn(e.type), rt(e), null);
        case 19:
          if ((ss(e), (l = e.memoizedState), l === null)) return (rt(e), null);
          if (((a = (e.flags & 128) !== 0), (i = l.rendering), i === null))
            if (a) La(l, !1);
            else {
              if (vt !== 0 || (t !== null && (t.flags & 128) !== 0))
                for (t = e.child; t !== null; ) {
                  if (((i = Fu(t)), i !== null)) {
                    for (
                      e.flags |= 128,
                        La(l, !1),
                        t = i.updateQueue,
                        e.updateQueue = t,
                        fu(e, t),
                        e.subtreeFlags = 0,
                        t = n,
                        n = e.child;
                      n !== null;

                    )
                      (m0(n, t), (n = n.sibling));
                    return (
                      gi(e, (qt.current & 1) | 2),
                      V && rn(e, l.treeForkCount),
                      e.child
                    );
                  }
                  t = t.sibling;
                }
              l.tail !== null &&
                de() > uo &&
                ((e.flags |= 128), (a = !0), La(l, !1), (e.lanes = 4194304));
            }
          else {
            if (!a)
              if (((t = Fu(i)), t !== null)) {
                if (
                  ((e.flags |= 128),
                  (a = !0),
                  (t = t.updateQueue),
                  (e.updateQueue = t),
                  fu(e, t),
                  La(l, !0),
                  l.tail === null &&
                    l.tailMode !== "collapsed" &&
                    l.tailMode !== "visible" &&
                    !i.alternate &&
                    !V)
                )
                  return (rt(e), null);
              } else
                2 * de() - l.renderingStartTime > uo &&
                  n !== 536870912 &&
                  ((e.flags |= 128), (a = !0), La(l, !1), (e.lanes = 4194304));
            l.isBackwards
              ? ((i.sibling = e.child), (e.child = i))
              : ((t = l.last),
                t !== null ? (t.sibling = i) : (e.child = i),
                (l.last = i));
          }
          if (l.tail !== null) {
            t = l.tail;
            t: {
              for (n = t; n !== null; ) {
                if (n.alternate !== null) {
                  n = !1;
                  break t;
                }
                n = n.sibling;
              }
              n = !0;
            }
            return (
              (l.rendering = t),
              (l.tail = t.sibling),
              (l.renderingStartTime = de()),
              (t.sibling = null),
              (i = qt.current),
              (i = a ? (i & 1) | 2 : i & 1),
              l.tailMode === "visible" || l.tailMode === "collapsed" || !n || V
                ? gi(e, i)
                : ((n = i), ft(Yt, e), ft(qt, n), Vt === null && (Vt = e)),
              V && rn(e, l.treeForkCount),
              t
            );
          }
          return (rt(e), null);
        case 22:
        case 23:
          return (
            re(e),
            rs(),
            (l = e.memoizedState !== null),
            t !== null
              ? (t.memoizedState !== null) !== l && (e.flags |= 8192)
              : l && (e.flags |= 8192),
            l
              ? (n & 536870912) !== 0 &&
                (e.flags & 128) === 0 &&
                (rt(e), e.subtreeFlags & 6 && (e.flags |= 8192))
              : rt(e),
            (n = e.updateQueue),
            n !== null && fu(e, n.retryQueue),
            (n = null),
            t !== null &&
              t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (n = t.memoizedState.cachePool.pool),
            (l = null),
            e.memoizedState !== null &&
              e.memoizedState.cachePool !== null &&
              (l = e.memoizedState.cachePool.pool),
            l !== n && (e.flags |= 2048),
            t !== null && Ht(hl),
            null
          );
        case 24:
          return (
            (n = null),
            t !== null && (n = t.memoizedState.cache),
            e.memoizedState.cache !== n && (e.flags |= 2048),
            dn(zt),
            rt(e),
            null
          );
        case 25:
          return null;
        case 30:
          return ((e.flags |= 33554432), rt(e), null);
      }
      throw Error(N(156, e.tag));
    }
    function Ev(t, e) {
      switch ((as(e), e.tag)) {
        case 1:
          return (
            (t = e.flags),
            t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
          );
        case 3:
          return (
            dn(zt),
            da(),
            (t = e.flags),
            (t & 65536) !== 0 && (t & 128) === 0
              ? ((e.flags = (t & -65537) | 128), e)
              : null
          );
        case 26:
        case 27:
        case 5:
          return (Gu(e), null);
        case 31:
          if (e.memoizedState !== null) {
            if ((re(e), e.alternate === null)) throw Error(N(340));
            bl();
          }
          return (
            (t = e.flags),
            t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
          );
        case 13:
          if (
            (re(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)
          ) {
            if (e.alternate === null) throw Error(N(340));
            bl();
          }
          return (
            (t = e.flags),
            t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
          );
        case 19:
          return (
            ss(e),
            (t = e.flags),
            t & 65536
              ? ((e.flags = (t & -65537) | 128),
                (t = e.memoizedState),
                t !== null && ((t.rendering = null), (t.tail = null)),
                (e.flags |= 4),
                e)
              : null
          );
        case 4:
          return (da(), null);
        case 10:
          return (dn(e.type), null);
        case 22:
        case 23:
          return (
            re(e),
            rs(),
            t !== null && Ht(hl),
            (t = e.flags),
            t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
          );
        case 24:
          return (dn(zt), null);
        case 25:
          return null;
        default:
          return null;
      }
    }
    function dp(t, e) {
      switch ((as(e), e.tag)) {
        case 3:
          (dn(zt), da());
          break;
        case 26:
        case 27:
        case 5:
          Gu(e);
          break;
        case 4:
          da();
          break;
        case 31:
          e.memoizedState !== null && re(e);
          break;
        case 13:
          re(e);
          break;
        case 19:
          ss(e);
          break;
        case 10:
          dn(e.type);
          break;
        case 22:
        case 23:
          (re(e), rs(), t !== null && Ht(hl));
          break;
        case 24:
          dn(zt);
      }
    }
    function Ri(t, e) {
      try {
        var n = e.updateQueue,
          l = n !== null ? n.lastEffect : null;
        if (l !== null) {
          var a = l.next;
          n = a;
          do {
            if ((n.tag & t) === t) {
              l = void 0;
              var i = n.create,
                u = n.inst;
              ((l = i()), (u.destroy = l));
            }
            n = n.next;
          } while (n !== a);
        }
      } catch (o) {
        at(e, e.return, o);
      }
    }
    function In(t, e, n) {
      try {
        var l = e.updateQueue,
          a = l !== null ? l.lastEffect : null;
        if (a !== null) {
          var i = a.next;
          l = i;
          do {
            if ((l.tag & t) === t) {
              var u = l.inst,
                o = u.destroy;
              if (o !== void 0) {
                ((u.destroy = void 0), (a = e));
                var f = n,
                  h = o;
                try {
                  h();
                } catch (r) {
                  at(a, f, r);
                }
              }
            }
            l = l.next;
          } while (l !== i);
        }
      } catch (r) {
        at(e, e.return, r);
      }
    }
    function mp(t) {
      var e = t.updateQueue;
      if (e !== null) {
        var n = t.stateNode;
        try {
          T0(e, n);
        } catch (l) {
          at(t, t.return, l);
        }
      }
    }
    function pp(t, e, n) {
      ((n.props = El(t.type, t.memoizedProps)), (n.state = t.memoizedState));
      try {
        n.componentWillUnmount();
      } catch (l) {
        at(t, e, l);
      }
    }
    function Xe(t, e) {
      try {
        var n = t.ref;
        if (n !== null) {
          switch (t.tag) {
            case 26:
            case 27:
            case 5:
              var l = t.stateNode;
              break;
            case 30:
              var a = t.stateNode,
                i = pn(t.memoizedProps, a);
              ((a.ref === null || a.ref.name !== i) && (a.ref = a1(i)),
                (l = a.ref));
              break;
            case 7:
              if (t.stateNode === null) {
                var u = new ve(t);
                (ie(t.child, !1, db, u, void 0, void 0), (t.stateNode = u));
              }
              l = t.stateNode;
              break;
            default:
              l = t.stateNode;
          }
          typeof n == "function" ? (t.refCleanup = n(l)) : (n.current = l);
        }
      } catch (o) {
        at(t, e, o);
      }
    }
    function Dt(t, e) {
      var n = t.ref,
        l = t.refCleanup;
      if (n !== null)
        if (typeof l == "function")
          try {
            l();
          } catch (a) {
            at(t, e, a);
          } finally {
            ((t.refCleanup = null),
              (t = t.alternate),
              t != null && (t.refCleanup = null));
          }
        else if (typeof n == "function")
          try {
            n(null);
          } catch (a) {
            at(t, e, a);
          }
        else n.current = null;
    }
    function eo(t, e) {
      if (
        (t.tag === 5 || t.tag === 27 || t.tag === 6) &&
        t.alternate === null &&
        e !== null
      )
        for (var n = 0; n < e.length; n++) c1(t.stateNode, e[n]);
    }
    function Ld(t) {
      for (
        var e = t.return;
        e !== null && (ws(e) && c1(t.stateNode, e.stateNode), !Ns(e));

      )
        e = e.return;
    }
    function ii(t) {
      for (
        var e = t.return;
        e !== null && (ws(e) && mb(t.stateNode, e.stateNode), !Ns(e));

      )
        e = e.return;
    }
    function Ns(t) {
      return t.tag === 5 || t.tag === 3 || t.tag === 27;
    }
    function ws(t) {
      return t && t.tag === 7 && t.stateNode !== null;
    }
    function gr(t) {
      var e = t.type,
        n = t.memoizedProps,
        l = t.stateNode;
      try {
        t: switch (e) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            n.autoFocus && l.focus();
            break t;
          case "img":
            n.src ? (l.src = n.src) : n.srcSet && (l.srcset = n.srcSet);
        }
      } catch (a) {
        at(t, t.return, a);
      }
    }
    function zc(t, e, n) {
      try {
        var l = t.stateNode;
        (Jv(l, t.type, n, e), (l[ue] = e));
      } catch (a) {
        at(t, t.return, a);
      }
    }
    function hp(t) {
      return (
        t.tag === 5 ||
        t.tag === 3 ||
        t.tag === 26 ||
        (t.tag === 27 && el(t.type)) ||
        t.tag === 4
      );
    }
    function Tc(t) {
      t: for (;;) {
        for (; t.sibling === null; ) {
          if (t.return === null || hp(t.return)) return null;
          t = t.return;
        }
        for (
          t.sibling.return = t.return, t = t.sibling;
          t.tag !== 5 && t.tag !== 6 && t.tag !== 18;

        ) {
          if (
            (t.tag === 27 && el(t.type)) ||
            t.flags & 2 ||
            t.child === null ||
            t.tag === 4
          )
            continue t;
          ((t.child.return = t), (t = t.child));
        }
        if (!(t.flags & 2)) return t.stateNode;
      }
    }
    function vr(t, e, n, l) {
      var a = t.tag;
      if (a === 5 || a === 6)
        ((a = t.stateNode),
          e
            ? (n.nodeType === 9
                ? n.body
                : n.nodeName === "HTML"
                  ? n.ownerDocument.body
                  : n
              ).insertBefore(a, e)
            : ((e =
                n.nodeType === 9
                  ? n.body
                  : n.nodeName === "HTML"
                    ? n.ownerDocument.body
                    : n),
              e.appendChild(a),
              (n = n._reactRootContainer),
              n != null || e.onclick !== null || (e.onclick = ke)),
          eo(t, l),
          (J = !0));
      else if (
        a !== 4 &&
        (a === 27 &&
          (eo(t, l), (l = null), el(t.type) && ((n = t.stateNode), (e = null))),
        (t = t.child),
        t !== null)
      )
        for (vr(t, e, n, l), t = t.sibling; t !== null; )
          (vr(t, e, n, l), (t = t.sibling));
    }
    function no(t, e, n, l) {
      var a = t.tag;
      if (a === 5 || a === 6)
        ((a = t.stateNode),
          e ? n.insertBefore(a, e) : n.appendChild(a),
          eo(t, l),
          (J = !0));
      else if (
        a !== 4 &&
        (a === 27 && (eo(t, l), (l = null), el(t.type) && (n = t.stateNode)),
        (t = t.child),
        t !== null)
      )
        for (no(t, e, n, l), t = t.sibling; t !== null; )
          (no(t, e, n, l), (t = t.sibling));
    }
    function gp(t) {
      var e = t.stateNode,
        n = t.memoizedProps;
      try {
        for (var l = t.type, a = e.attributes; a.length; )
          e.removeAttributeNode(a[0]);
        (Bt(e, l, n), (e[Rt] = t), (e[ue] = n));
      } catch (i) {
        at(t, t.return, i);
      }
    }
    var lo = !1,
      se = null;
    function Vd(t) {
      (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (lo = !0);
    }
    var Qe = null;
    function Xd() {
      var t = Qe;
      return ((Qe = null), t);
    }
    var ne = 0;
    function Aa(t, e, n, l, a) {
      return ((ne = 0), vp(t.child, e, n, l, a));
    }
    function vp(t, e, n, l, a) {
      for (var i = !1; t !== null; ) {
        if (t.tag === 5) {
          var u = t.stateNode;
          if (l !== null) {
            var o = Br(u);
            (l.push(o), o.view && (i = !0));
          } else i || (Br(u).view && (i = !0));
          ((lo = !0), e1(u, ne === 0 ? e : e + "_" + ne, n), ne++);
        } else
          (t.tag !== 22 || t.memoizedState === null) &&
            ((t.tag === 30 && a) || (vp(t.child, e, n, l, a) && (i = !0)));
        t = t.sibling;
      }
      return i;
    }
    function We(t, e) {
      for (; t !== null; )
        (t.tag === 5
          ? n1(t.stateNode, t.memoizedProps)
          : (t.tag !== 22 || t.memoizedState === null) &&
            ((t.tag === 30 && e) || We(t.child, e)),
          (t = t.sibling));
    }
    function Ou(t) {
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (
            (t.tag !== 22 || t.memoizedState === null) &&
            (Ou(t),
            t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)
          ) {
            var e = t.memoizedProps;
            if (e.name == null || e.name === "auto") throw Error(N(544));
            var n = e.name;
            ((e = xn(e.default, e.share)),
              e !== "none" && (Aa(t, n, e, null, !1) || We(t.child, !1)));
          }
          t = t.sibling;
        }
    }
    function br(t, e) {
      if (t.tag === 30) {
        var n = t.stateNode,
          l = t.memoizedProps,
          a = pn(l, n),
          i = xn(l.default, n.paired ? l.share : l.enter);
        i !== "none"
          ? Aa(t, a, i, null, !1)
            ? (Ou(t), n.paired || e || va(t, l.onEnter))
            : We(t.child, !1)
          : Ou(t);
      } else if ((t.subtreeFlags & 33554432) !== 0)
        for (t = t.child; t !== null; ) (br(t, e), (t = t.sibling));
      else Ou(t);
    }
    function yr(t) {
      if (se !== null && se.size !== 0) {
        var e = se;
        if ((t.subtreeFlags & 18874368) !== 0)
          for (t = t.child; t !== null; ) {
            if (t.tag !== 22 || t.memoizedState === null) {
              if (t.tag === 30 && (t.flags & 18874368) !== 0) {
                var n = t.memoizedProps,
                  l = n.name;
                if (l != null && l !== "auto") {
                  var a = e.get(l);
                  if (a !== void 0) {
                    var i = xn(n.default, n.share);
                    if (
                      (i !== "none" &&
                        (Aa(t, l, i, null, !1)
                          ? ((i = t.stateNode),
                            (a.paired = i),
                            (i.paired = a),
                            va(t, n.onShare))
                          : We(t.child, !1)),
                      e.delete(l),
                      e.size === 0)
                    )
                      break;
                  }
                }
              }
              yr(t);
            }
            t = t.sibling;
          }
      }
    }
    function xr(t) {
      if (t.tag === 30) {
        var e = t.memoizedProps,
          n = pn(e, t.stateNode),
          l = se !== null ? se.get(n) : void 0,
          a = xn(e.default, l !== void 0 ? e.share : e.exit);
        (a !== "none" &&
          (Aa(t, n, a, null, !1)
            ? l !== void 0
              ? ((a = t.stateNode),
                (l.paired = a),
                (a.paired = l),
                se.delete(n),
                va(t, e.onShare))
              : va(t, e.onExit)
            : We(t.child, !1)),
          se !== null && yr(t));
      } else if ((t.subtreeFlags & 33554432) !== 0)
        for (t = t.child; t !== null; ) (xr(t), (t = t.sibling));
      else se !== null && yr(t);
    }
    function bp(t) {
      for (t = t.child; t !== null; ) {
        if (t.tag === 30) {
          var e = t.memoizedProps,
            n = pn(e, t.stateNode);
          ((e = xn(e.default, e.update)),
            (t.flags &= -5),
            e !== "none" && Aa(t, n, e, (t.memoizedState = []), !1));
        } else (t.subtreeFlags & 33554432) !== 0 && bp(t);
        t = t.sibling;
      }
    }
    function Sr(t) {
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var e = t.stateNode;
              e.paired !== null && ((e.paired = null), We(t.child, !1));
            }
            Sr(t);
          }
          t = t.sibling;
        }
    }
    function Cu(t) {
      if (t.tag === 30) ((t.stateNode.paired = null), We(t.child, !1), Sr(t));
      else if ((t.subtreeFlags & 33554432) !== 0)
        for (t = t.child; t !== null; ) (Cu(t), (t = t.sibling));
      else Sr(t);
    }
    function yp(t) {
      for (t = t.child; t !== null; )
        (t.tag === 30
          ? We(t.child, !1)
          : (t.subtreeFlags & 33554432) !== 0 && yp(t),
          (t = t.sibling));
    }
    function As(t, e, n, l, a, i, u) {
      for (var o = !1; e !== null; ) {
        if (e.tag === 5) {
          var f = e.stateNode;
          if (i !== null && ne < i.length) {
            var h = i[ne],
              r = Br(f);
            (h.view || r.view) && (o = !0);
            var s;
            if ((s = (t.flags & 4) === 0))
              if (r.clip) s = !0;
              else {
                s = h.rect;
                var m = r.rect;
                s =
                  s.y !== m.y ||
                  s.x !== m.x ||
                  s.height !== m.height ||
                  s.width !== m.width;
              }
            (s && (t.flags |= 4),
              r.abs
                ? (r = !h.abs)
                : ((h = h.rect),
                  (r = r.rect),
                  (r = h.height !== r.height || h.width !== r.width)),
              r && (t.flags |= 32));
          } else t.flags |= 32;
          ((t.flags & 4) !== 0 && e1(f, ne === 0 ? n : n + "_" + ne, a),
            (o && (t.flags & 4) !== 0) ||
              (Qe === null && (Qe = []),
              Qe.push(f, ne === 0 ? l : l + "_" + ne, e.memoizedProps)),
            ne++);
        } else
          (e.tag !== 22 || e.memoizedState === null) &&
            (e.tag === 30 && u
              ? (t.flags |= e.flags & 32)
              : As(t, e.child, n, l, a, i, u) && (o = !0));
        e = e.sibling;
      }
      return o;
    }
    function xp(t, e) {
      for (t = t.child; t !== null; ) {
        if (t.tag === 30) {
          var n = t.memoizedProps,
            l = t.stateNode,
            a = pn(n, l),
            i = xn(n.default, n.update);
          if (e) {
            l = l.clones;
            var u = l === null ? null : l.map(tb);
          } else ((u = t.memoizedState), (t.memoizedState = null));
          l = t;
          var o = t.child;
          ((ne = 0),
            (a = As(l, o, a, a, i, u, !1)),
            (t.flags & 4) !== 0 && a && (e || va(t, n.onUpdate)));
        } else (t.subtreeFlags & 33554432) !== 0 && xp(t, e);
        t = t.sibling;
      }
    }
    var At = !1,
      P = !1,
      Ge = !1,
      Ec = !1,
      Qd = typeof WeakSet == "function" ? WeakSet : Set,
      Ot = null,
      Le = !1,
      $a = !1,
      ao = !1,
      zr = !1;
    function Mv(t, e, n) {
      if (((t = t.containerInfo), (Ur = Ta), (t = i0(t)), ts(t))) {
        if ("selectionStart" in t)
          var l = { start: t.selectionStart, end: t.selectionEnd };
        else
          t: {
            l = ((l = t.ownerDocument) && l.defaultView) || window;
            var a = l.getSelection && l.getSelection();
            if (a && a.rangeCount !== 0) {
              l = a.anchorNode;
              var i = a.anchorOffset,
                u = a.focusNode;
              a = a.focusOffset;
              try {
                (l.nodeType, u.nodeType);
              } catch {
                l = null;
                break t;
              }
              var o = 0,
                f = -1,
                h = -1,
                r = 0,
                s = 0,
                m = t,
                g = null;
              e: for (;;) {
                for (
                  var S;
                  m !== l || (i !== 0 && m.nodeType !== 3) || (f = o + i),
                    m !== u || (a !== 0 && m.nodeType !== 3) || (h = o + a),
                    m.nodeType === 3 && (o += m.nodeValue.length),
                    (S = m.firstChild) !== null;

                )
                  ((g = m), (m = S));
                for (;;) {
                  if (m === t) break e;
                  if (
                    (g === l && ++r === i && (f = o),
                    g === u && ++s === a && (h = o),
                    (S = m.nextSibling) !== null)
                  )
                    break;
                  ((m = g), (g = m.parentNode));
                }
                m = S;
              }
              l = f === -1 || h === -1 ? null : { start: f, end: h };
            } else l = null;
          }
        l = l || { start: 0, end: 0 };
      } else l = null;
      for (
        Hr = { focusedElem: t, selectionRange: l },
          Ta = !1,
          n = (n & 335544064) === n,
          Ot = e,
          e = n ? 9270 : 1024;
        Ot !== null;

      ) {
        if (((t = Ot), n && ((l = t.deletions), l !== null)))
          for (i = 0; i < l.length; i++) n && xr(l[i]);
        if (t.alternate === null && (t.flags & 2) !== 0) (n && Vd(t), du(n));
        else {
          if (t.tag === 22) {
            if (((l = t.alternate), t.memoizedState !== null)) {
              (l !== null && l.memoizedState === null && n && xr(l), du(n));
              continue;
            } else if (l !== null && l.memoizedState !== null) {
              (n && Vd(t), du(n));
              continue;
            }
          }
          ((l = t.child),
            (t.subtreeFlags & e) !== 0 && l !== null
              ? ((l.return = t), (Ot = l))
              : (n && bp(t), du(n)));
        }
      }
      se = null;
    }
    function du(t) {
      for (; Ot !== null; ) {
        var e = Ot,
          n = t,
          l = e.alternate,
          a = e.flags;
        switch (e.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if ((a & 1024) !== 0 && l !== null) {
              ((n = void 0), (a = l.memoizedProps), (l = l.memoizedState));
              var i = e.stateNode;
              try {
                var u = El(e.type, a);
                ((n = i.getSnapshotBeforeUpdate(u, l)),
                  (i.__reactInternalSnapshotBeforeUpdate = n));
              } catch (o) {
                at(e, e.return, o);
              }
            }
            break;
          case 3:
            if ((a & 1024) !== 0) {
              if (((l = e.stateNode.containerInfo), (n = l.nodeType), n === 9))
                Yr(l);
              else if (n === 1)
                switch (l.nodeName) {
                  case "HEAD":
                  case "HTML":
                  case "BODY":
                    Yr(l);
                    break;
                  default:
                    l.textContent = "";
                }
            }
            break;
          case 5:
          case 26:
          case 27:
          case 6:
          case 4:
          case 17:
            break;
          case 30:
            n &&
              l !== null &&
              ((n = pn(l.memoizedProps, l.stateNode)),
              (a = e.memoizedProps),
              (a = xn(a.default, a.update)),
              a !== "none" && Aa(l, n, a, (l.memoizedState = []), !0));
            break;
          default:
            if ((a & 1024) !== 0) throw Error(N(163));
        }
        if (((l = e.sibling), l !== null)) {
          ((l.return = e.return), (Ot = l));
          break;
        }
        Ot = e.return;
      }
    }
    function Sp(t, e, n) {
      var l = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          (Ve(t, n), l & 4 && Ri(5, n));
          break;
        case 1:
          if ((Ve(t, n), l & 4))
            if (((t = n.stateNode), e === null))
              try {
                t.componentDidMount();
              } catch (u) {
                at(n, n.return, u);
              }
            else {
              var a = El(n.type, e.memoizedProps);
              e = e.memoizedState;
              try {
                t.componentDidUpdate(
                  a,
                  e,
                  t.__reactInternalSnapshotBeforeUpdate,
                );
              } catch (u) {
                at(n, n.return, u);
              }
            }
          (l & 64 && mp(n), l & 512 && Xe(n, n.return));
          break;
        case 3:
          if ((Ve(t, n), l & 64 && ((t = n.updateQueue), t !== null))) {
            if (((e = null), n.child !== null))
              switch (n.child.tag) {
                case 27:
                case 5:
                  e = n.child.stateNode;
                  break;
                case 1:
                  e = n.child.stateNode;
              }
            try {
              T0(t, e);
            } catch (u) {
              at(n, n.return, u);
            }
          }
          break;
        case 27:
          e === null && l & 4 && gp(n);
        case 26:
        case 5:
          (Ve(t, n), e === null && l & 4 && gr(n), l & 512 && Xe(n, n.return));
          break;
        case 12:
          Ve(t, n);
          break;
        case 31:
          (Ve(t, n), l & 4 && Mp(t, n));
          break;
        case 13:
          (Ve(t, n),
            l & 4 && Np(t, n),
            l & 64 &&
              ((t = n.memoizedState),
              t !== null &&
                ((t = t.dehydrated),
                t !== null && ((n = Bv.bind(null, n)), gb(t, n)))));
          break;
        case 22:
          if (((l = n.memoizedState !== null || At), !l)) {
            var i = (e !== null && e.memoizedState !== null) || P;
            ((e = At),
              (a = P),
              (At = l),
              (P = i) && !a
                ? ((l = 2),
                  (n.subtreeFlags & 8772) !== 0 && (l |= 1),
                  Oe(t, n, l))
                : Ve(t, n),
              (At = e),
              (P = a));
          }
          break;
        case 30:
          (Ve(t, n), l & 512 && Xe(n, n.return));
          break;
        case 7:
          l & 512 && Xe(n, n.return);
        default:
          Ve(t, n);
      }
    }
    function Tr(t, e) {
      for (t = t.child; t !== null; ) (zp(t, e), (t = t.sibling));
    }
    function zp(t, e) {
      switch (t.tag) {
        case 5:
        case 26:
          try {
            var n = t.stateNode;
            if (e) {
              var l = n.style;
              typeof l.setProperty == "function"
                ? l.setProperty("display", "none", "important")
                : (l.display = "none");
            } else {
              var a = t.stateNode,
                i = t.memoizedProps.style,
                u = i != null && i.hasOwnProperty("display") ? i.display : null;
              a.style.display =
                u == null || typeof u == "boolean" ? "" : ("" + u).trim();
            }
          } catch (f) {
            at(t, t.return, f);
          }
          Er(t, e);
          break;
        case 6:
          try {
            ((t.stateNode.nodeValue = e ? "" : t.memoizedProps), (J = !0));
          } catch (f) {
            at(t, t.return, f);
          }
          break;
        case 18:
          try {
            var o = t.stateNode;
            e ? um(o, !0) : um(t.stateNode, !1);
          } catch (f) {
            at(t, t.return, f);
          }
          break;
        case 22:
        case 23:
          t.memoizedState === null && Tr(t, e);
          break;
        default:
          Tr(t, e);
      }
    }
    function Er(t, e) {
      if (t.subtreeFlags & 67108864)
        for (t = t.child; t !== null; ) {
          t: {
            var n = t,
              l = e;
            switch (n.tag) {
              case 4:
                zp(n, l);
                break t;
              case 22:
                n.memoizedState === null && Er(n, l);
                break t;
              default:
                Er(n, l);
            }
          }
          t = t.sibling;
        }
    }
    function Tp(t) {
      var e = t.alternate;
      (e !== null && ((t.alternate = null), Tp(e)),
        (t.child = null),
        (t.deletions = null),
        (t.sibling = null),
        t.tag === 5 && ((e = t.stateNode), e !== null && ho(e)),
        (t.stateNode = null),
        (t.return = null),
        (t.dependencies = null),
        (t.memoizedProps = null),
        (t.memoizedState = null),
        (t.pendingProps = null),
        (t.stateNode = null),
        (t.updateQueue = null));
    }
    var mt = null,
      te = !1;
    function Ae(t, e, n) {
      for (n = n.child; n !== null; ) (Ep(t, e, n), (n = n.sibling));
    }
    function Ep(t, e, n) {
      if (me && typeof me.onCommitFiberUnmount == "function")
        try {
          me.onCommitFiberUnmount(Ni, n);
        } catch {}
      switch (n.tag) {
        case 26:
          (P || Dt(n, e),
            Ae(t, e, n),
            n.memoizedState
              ? n.memoizedState.count--
              : n.stateNode &&
                !P &&
                ((n = n.stateNode), n.parentNode.removeChild(n)));
          break;
        case 27:
          (P || Dt(n, e), ii(n));
          var l = mt,
            a = te;
          (el(n.type) && ((mt = n.stateNode), (te = !1)),
            Ae(t, e, n),
            f1(n.stateNode, n.type, n.memoizedProps),
            (mt = l),
            (te = a));
          break;
        case 5:
          (P || Dt(n, e), ii(n));
        case 6:
          if (
            (n.tag === 6 && ii(n),
            (l = mt),
            (a = te),
            (mt = null),
            Ae(t, e, n),
            (mt = l),
            (te = a),
            mt !== null)
          )
            if (te)
              try {
                ((mt.nodeType === 9
                  ? mt.body
                  : mt.nodeName === "HTML"
                    ? mt.ownerDocument.body
                    : mt
                ).removeChild(n.stateNode),
                  (J = !0));
              } catch (i) {
                at(n, e, i);
              }
            else
              try {
                (mt.removeChild(n.stateNode), (J = !0));
              } catch (i) {
                at(n, e, i);
              }
          break;
        case 18:
          mt !== null &&
            (te
              ? ((t = mt),
                im(
                  t.nodeType === 9
                    ? t.body
                    : t.nodeName === "HTML"
                      ? t.ownerDocument.body
                      : t,
                  n.stateNode,
                ),
                Ea(t))
              : im(mt, n.stateNode));
          break;
        case 4:
          ((l = mt),
            (a = te),
            (mt = n.stateNode.containerInfo),
            (te = !0),
            Ae(t, e, n),
            (mt = l),
            (te = a));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (In(2, n, e), P || In(4, n, e), Ae(t, e, n));
          break;
        case 1:
          (P ||
            (Dt(n, e),
            (l = n.stateNode),
            typeof l.componentWillUnmount == "function" && pp(n, e, l)),
            Ae(t, e, n));
          break;
        case 21:
          Ae(t, e, n);
          break;
        case 22:
          ((P = (l = P) || n.memoizedState !== null), Ae(t, e, n), (P = l));
          break;
        case 30:
          (Dt(n, e), Ae(t, e, n));
          break;
        case 7:
          (P || Dt(n, e), Ae(t, e, n));
          break;
        default:
          Ae(t, e, n);
      }
    }
    function Mp(t, e) {
      if (
        e.memoizedState === null &&
        ((t = e.alternate), t !== null && ((t = t.memoizedState), t !== null))
      ) {
        t = t.dehydrated;
        try {
          Ea(t);
        } catch (n) {
          at(e, e.return, n);
        }
      }
    }
    function Np(t, e) {
      if (
        e.memoizedState === null &&
        ((t = e.alternate),
        t !== null &&
          ((t = t.memoizedState),
          t !== null && ((t = t.dehydrated), t !== null)))
      )
        try {
          Ea(t);
        } catch (n) {
          at(e, e.return, n);
        }
    }
    function Nv(t) {
      switch (t.tag) {
        case 31:
        case 13:
        case 19:
          var e = t.stateNode;
          return (e === null && (e = t.stateNode = new Qd()), e);
        case 22:
          return (
            (t = t.stateNode),
            (e = t._retryCache),
            e === null && (e = t._retryCache = new Qd()),
            e
          );
        default:
          throw Error(N(435, t.tag));
      }
    }
    function mu(t, e) {
      var n = Nv(t);
      e.forEach(function (l) {
        if (!n.has(l)) {
          n.add(l);
          var a = Yv.bind(null, t, l);
          l.then(a, a);
        }
      });
    }
    function kt(t, e, n) {
      var l = e.deletions;
      if (l !== null)
        for (var a = 0; a < l.length; a++) {
          var i = l[a],
            u = t,
            o = e,
            f = o;
          t: for (; f !== null; ) {
            switch (f.tag) {
              case 27:
                if (el(f.type)) {
                  ((mt = f.stateNode), (te = !1));
                  break t;
                }
                break;
              case 5:
                ((mt = f.stateNode), (te = !1));
                break t;
              case 3:
              case 4:
                ((mt = f.stateNode.containerInfo), (te = !0));
                break t;
            }
            f = f.return;
          }
          if (mt === null) throw Error(N(160));
          (Ep(u, o, i),
            (mt = null),
            (te = !1),
            (u = i.alternate),
            u !== null && (u.return = null),
            (i.return = null));
        }
      if (e.subtreeFlags & 13886)
        for (e = e.child; e !== null; ) (wp(e, t, n), (e = e.sibling));
    }
    var Ce = null;
    function wp(t, e, n) {
      var l = t.alternate,
        a = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if (
            a & 4 &&
            ((l = t.updateQueue),
            (l = l !== null ? l.events : null),
            l !== null)
          )
            for (var i = 0; i < l.length; i++) {
              var u = l[i];
              u.ref.impl = u.nextImpl;
            }
          (kt(e, t, n),
            Kt(t),
            a & 4 && (In(3, t, t.return), Ri(3, t), In(5, t, t.return)));
          break;
        case 1:
          (kt(e, t, n),
            Kt(t),
            a & 512 && (P || l === null || Dt(l, l.return)),
            a & 64 &&
              At &&
              ((t = t.updateQueue),
              t !== null &&
                ((e = t.callbacks),
                e !== null &&
                  ((n = t.shared.hiddenCallbacks),
                  (t.shared.hiddenCallbacks = n === null ? e : n.concat(e))))));
          break;
        case 26:
          if (
            ((i = Ce),
            kt(e, t, n),
            Kt(t),
            a & 512 && (P || l === null || Dt(l, l.return)),
            a & 4)
          )
            if (
              ((a = l !== null ? l.memoizedState : null),
              (n = t.memoizedState),
              l === null)
            )
              if (n === null)
                if (t.stateNode === null)
                  if (At)
                    t.stateNode = t1(
                      t.type,
                      t.memoizedProps,
                      e.containerInfo,
                      t,
                    );
                  else {
                    t: {
                      ((e = t.type),
                        (n = t.memoizedProps),
                        (a = i.ownerDocument || i));
                      e: switch (e) {
                        case "title":
                          ((l = a.getElementsByTagName("title")[0]),
                            (!l ||
                              l[Oi] ||
                              l[Rt] ||
                              l.namespaceURI === "http://www.w3.org/2000/svg" ||
                              l.hasAttribute("itemprop")) &&
                              ((l = a.createElement(e)),
                              a.head.insertBefore(
                                l,
                                a.querySelector("head > title"),
                              )),
                            Bt(l, e, n),
                            (l[Rt] = t),
                            Ct(l),
                            (e = l));
                          break t;
                        case "link":
                          if (
                            (i = pm("link", "href", a).get(e + (n.href || "")))
                          ) {
                            for (u = 0; u < i.length; u++)
                              if (
                                ((l = i[u]),
                                l.getAttribute("href") ===
                                  (n.href == null || n.href === ""
                                    ? null
                                    : n.href) &&
                                  l.getAttribute("rel") ===
                                    (n.rel == null ? null : n.rel) &&
                                  l.getAttribute("title") ===
                                    (n.title == null ? null : n.title) &&
                                  l.getAttribute("crossorigin") ===
                                    (n.crossOrigin == null
                                      ? null
                                      : n.crossOrigin))
                              ) {
                                i.splice(u, 1);
                                break e;
                              }
                          }
                          ((l = a.createElement(e)),
                            Bt(l, e, n),
                            a.head.appendChild(l));
                          break;
                        case "meta":
                          if (
                            (i = pm("meta", "content", a).get(
                              e + (n.content || ""),
                            ))
                          ) {
                            for (u = 0; u < i.length; u++)
                              if (
                                ((l = i[u]),
                                l.getAttribute("content") ===
                                  (n.content == null ? null : "" + n.content) &&
                                  l.getAttribute("name") ===
                                    (n.name == null ? null : n.name) &&
                                  l.getAttribute("property") ===
                                    (n.property == null ? null : n.property) &&
                                  l.getAttribute("http-equiv") ===
                                    (n.httpEquiv == null
                                      ? null
                                      : n.httpEquiv) &&
                                  l.getAttribute("charset") ===
                                    (n.charSet == null ? null : n.charSet))
                              ) {
                                i.splice(u, 1);
                                break e;
                              }
                          }
                          ((l = a.createElement(e)),
                            Bt(l, e, n),
                            a.head.appendChild(l));
                          break;
                        default:
                          throw Error(N(468, e));
                      }
                      ((l[Rt] = t), Ct(l), (e = l));
                    }
                    t.stateNode = e;
                  }
                else At || Lr(i, t.type, t.stateNode);
              else t.stateNode = mm(i, n, t.memoizedProps);
            else
              a !== n
                ? (a === null
                    ? ((e = l.stateNode),
                      e === null || P || e.parentNode.removeChild(e))
                    : a.count--,
                  n === null
                    ? At || Lr(i, t.type, t.stateNode)
                    : mm(i, n, t.memoizedProps))
                : n === null &&
                  t.stateNode !== null &&
                  zc(t, t.memoizedProps, l.memoizedProps);
          break;
        case 27:
          (kt(e, t, n),
            Kt(t),
            a & 512 && (P || l === null || Dt(l, l.return)),
            l !== null && a & 4 && zc(t, t.memoizedProps, l.memoizedProps));
          break;
        case 5:
          if (
            ((i = Ge),
            (Ge = !1),
            kt(e, t, n),
            (Ge = i),
            Kt(t),
            a & 512 && (P || l === null || Dt(l, l.return)),
            t.flags & 32)
          ) {
            e = t.stateNode;
            try {
              (pa(e, ""), (J = !0));
            } catch (r) {
              at(t, t.return, r);
            }
          }
          (a & 4 &&
            t.stateNode != null &&
            ((e = t.memoizedProps), zc(t, e, l !== null ? l.memoizedProps : e)),
            a & 1024 && (Ec = !0));
          break;
        case 6:
          if ((kt(e, t, n), Kt(t), a & 4)) {
            if (t.stateNode === null) throw Error(N(162));
            ((e = t.memoizedProps), (n = t.stateNode));
            try {
              ((n.nodeValue = e), (J = !0));
            } catch (r) {
              at(t, t.return, r);
            }
          }
          break;
        case 3:
          if (
            ((J = !1),
            (Uu = null),
            (i = Ce),
            (Ce = Si(e.containerInfo)),
            kt(e, t, n),
            (Ce = i),
            Kt(t),
            a & 4 && l !== null && l.memoizedState.isDehydrated)
          )
            try {
              Ea(e.containerInfo);
            } catch (r) {
              at(t, t.return, r);
            }
          (Ec && ((Ec = !1), Ap(t)), (J = !1));
          break;
        case 4:
          ((a = Ge),
            (Ge = At),
            (l = Ff()),
            (i = Ce),
            (Ce = Si(t.stateNode.containerInfo)),
            kt(e, t, n),
            Kt(t),
            (Ce = i),
            J && $a && (ao = !0),
            (J = l),
            (Ge = a));
          break;
        case 12:
          (kt(e, t, n), Kt(t));
          break;
        case 31:
          (kt(e, t, n),
            Kt(t),
            a & 4 &&
              ((e = t.updateQueue),
              e !== null && ((t.updateQueue = null), mu(t, e))));
          break;
        case 13:
          (kt(e, t, n),
            Kt(t),
            t.child.flags & 8192 &&
              (t.memoizedState !== null) !=
                (l !== null && l.memoizedState !== null) &&
              (Ao = de()),
            a & 4 &&
              ((e = t.updateQueue),
              e !== null && ((t.updateQueue = null), mu(t, e))));
          break;
        case 22:
          ((i = t.memoizedState !== null),
            (u = l !== null && l.memoizedState !== null));
          var o = At,
            f = P,
            h = Ge;
          ((At = o || i),
            (Ge = h || i),
            (P = f || u),
            kt(e, t, n),
            (P = f),
            (Ge = h),
            (At = o),
            Kt(t),
            a & 8192 &&
              ((e = t.stateNode),
              (e._visibility = i ? e._visibility & -2 : e._visibility | 1),
              !i ||
                l === null ||
                u ||
                At ||
                P ||
                ((e = u || P),
                (n = At),
                (l = P),
                (At = i || At),
                (P = e),
                On(t, 2),
                (At = n),
                (P = l)),
              (!i && Ge) || Tr(t, i)),
            a & 4 &&
              ((e = t.updateQueue),
              e !== null &&
                ((n = e.retryQueue),
                n !== null && ((e.retryQueue = null), mu(t, n)))));
          break;
        case 19:
          (kt(e, t, n),
            Kt(t),
            a & 4 &&
              ((e = t.updateQueue),
              e !== null && ((t.updateQueue = null), mu(t, e))));
          break;
        case 30:
          (a & 512 && (P || l === null || Dt(l, l.return)),
            (a = Ff()),
            (i = $a),
            (u = (n & 335544064) === n),
            (o = t.memoizedProps),
            ($a = u && xn(o.default, o.update) !== "none"),
            kt(e, t, n),
            Kt(t),
            u && l !== null && J && (t.flags |= 4),
            ($a = i),
            (J = a));
          break;
        case 21:
          break;
        case 7:
          (a & 512 && (P || l === null || Dt(l, l.return)),
            l && l.stateNode !== null && (l.stateNode._fragmentFiber = t));
        default:
          (kt(e, t, n), Kt(t));
      }
    }
    function Kt(t) {
      var e = t.flags;
      if (e & 2) {
        try {
          for (var n, l = t.return; l !== null; ) {
            if (hp(l)) {
              n = l;
              break;
            }
            l = l.return;
          }
          l = null;
          for (var a = t.return; a !== null; ) {
            if (ws(a)) {
              var i = a.stateNode;
              l === null ? (l = [i]) : l.push(i);
            }
            if (Ns(a)) break;
            a = a.return;
          }
          var u = l;
          if (n == null) throw Error(N(160));
          switch (n.tag) {
            case 27:
              var o = n.stateNode,
                f = Tc(t);
              no(t, f, o, u);
              break;
            case 5:
              var h = n.stateNode;
              n.flags & 32 && (pa(h, ""), (n.flags &= -33));
              var r = Tc(t);
              no(t, r, h, u);
              break;
            case 3:
            case 4:
              var s = n.stateNode.containerInfo,
                m = Tc(t);
              vr(t, m, s, u);
              break;
            default:
              throw Error(N(161));
          }
        } catch (g) {
          at(t, t.return, g);
        }
        t.flags &= -3;
      }
      e & 4096 && (t.flags &= -4097);
    }
    function Ap(t) {
      if (t.subtreeFlags & 1024)
        for (t = t.child; t !== null; ) {
          var e = t;
          (Ap(e),
            e.tag === 5 &&
              e.flags & 1024 &&
              ((e = e.stateNode), (Ta = !0), e.reset(), (Ta = !1)),
            (t = t.sibling));
        }
    }
    function Gl(t, e) {
      if (e.subtreeFlags & 9270)
        for (e = e.child; e !== null; ) (Op(e, t), (e = e.sibling));
      else xp(e, !1);
    }
    function Op(t, e) {
      var n = t.alternate;
      if (n === null) br(t, !1);
      else
        switch (t.tag) {
          case 3:
            if (((zr = Le = !1), Xd(), Gl(e, t), !Le && !ao)) {
              if (((t = Qe), t !== null))
                for (var l = 0; l < t.length; l += 3) {
                  n = t[l];
                  var a = t[l + 1];
                  (n1(n, t[l + 2]),
                    (n = n.ownerDocument.documentElement),
                    n !== null &&
                      n.animate(
                        { opacity: [0, 0], pointerEvents: ["none", "none"] },
                        {
                          duration: 0,
                          fill: "forwards",
                          pseudoElement: "::view-transition-group(" + a + ")",
                        },
                      ));
                }
              ((t = e.containerInfo),
                (t =
                  t.nodeType === 9
                    ? t.documentElement
                    : t.ownerDocument.documentElement),
                t !== null &&
                  t.style.viewTransitionName === "" &&
                  ((t.style.viewTransitionName = "none"),
                  t.animate(
                    { opacity: [0, 0], pointerEvents: ["none", "none"] },
                    {
                      duration: 0,
                      fill: "forwards",
                      pseudoElement: "::view-transition-group(root)",
                    },
                  ),
                  t.animate(
                    { width: [0, 0], height: [0, 0] },
                    {
                      duration: 0,
                      fill: "forwards",
                      pseudoElement: "::view-transition",
                    },
                  )),
                (zr = !0));
            }
            Qe = null;
            break;
          case 5:
            Gl(e, t);
            break;
          case 4:
            ((l = Le), (Le = !1), Gl(e, t), Le && (ao = !0), (Le = l));
            break;
          case 22:
            t.memoizedState === null &&
              (n.memoizedState !== null ? br(t, !1) : Gl(e, t));
            break;
          case 30:
            ((l = Le), (a = Xd()), (Le = !1), Gl(e, t), Le && (t.flags |= 4));
            var i = t.memoizedProps,
              u = t.stateNode;
            ((e = pn(i, u)), (u = pn(n.memoizedProps, u)));
            var o = xn(i.default, i.update);
            (o === "none"
              ? (e = !1)
              : ((i = n.memoizedState),
                (n.memoizedState = null),
                (n = t.child),
                (ne = 0),
                (e = As(t, n, e, u, o, i, !0)),
                ne !== (i === null ? 0 : i.length) && (t.flags |= 32)),
              (t.flags & 4) !== 0 && e
                ? (va(t, t.memoizedProps.onUpdate), (Qe = a))
                : a !== null && (a.push.apply(a, Qe), (Qe = a)),
              (Le = (t.flags & 32) !== 0 ? !0 : l));
            break;
          default:
            Gl(e, t);
        }
    }
    function Ve(t, e) {
      if (e.subtreeFlags & 8772)
        for (e = e.child; e !== null; )
          (Sp(t, e.alternate, e), (e = e.sibling));
    }
    function On(t, e) {
      for (t = t.child; t !== null; ) {
        var n = t,
          l = e;
        switch (n.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (In(4, n, n.return), On(n, l));
            break;
          case 1:
            Dt(n, n.return);
            var a = n.stateNode;
            (typeof a.componentWillUnmount == "function" && pp(n, n.return, a),
              On(n, l));
            break;
          case 27:
            (l & 2) !== 0 && f1(n.stateNode, n.type, n.memoizedProps);
          case 5:
            (Dt(n, n.return), (n.tag !== 5 && n.tag !== 27) || ii(n), On(n, l));
            break;
          case 6:
            ii(n);
            break;
          case 26:
            (Dt(n, n.return),
              (a = n.stateNode),
              n.memoizedState !== null ||
                a === null ||
                P ||
                a.parentNode.removeChild(a),
              On(n, l));
            break;
          case 22:
            n.memoizedState === null && On(n, l);
            break;
          case 30:
            (Dt(n, n.return), On(n, l));
            break;
          case 7:
            Dt(n, n.return);
          default:
            On(n, l);
        }
        t = t.sibling;
      }
    }
    function Oe(t, e, n) {
      for (
        n = (e.subtreeFlags & 8772) !== 0 ? n : n & -2, e = e.child;
        e !== null;

      ) {
        var l = e.alternate,
          a = t,
          i = e,
          u = i.flags,
          o = (n & 1) !== 0;
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            (Oe(a, i, n), Ri(4, i));
            break;
          case 1:
            if (
              (Oe(a, i, n),
              (l = i),
              (a = l.stateNode),
              typeof a.componentDidMount == "function")
            )
              try {
                a.componentDidMount();
              } catch (r) {
                at(l, l.return, r);
              }
            if (((l = i), (a = l.updateQueue), a !== null)) {
              var f = l.stateNode;
              try {
                var h = a.shared.hiddenCallbacks;
                if (h !== null)
                  for (
                    a.shared.hiddenCallbacks = null, a = 0;
                    a < h.length;
                    a++
                  )
                    z0(h[a], f);
              } catch (r) {
                at(l, l.return, r);
              }
            }
            (o && u & 64 && mp(i), Xe(i, i.return));
            break;
          case 27:
            (n & 2) !== 0 && gp(i);
          case 5:
            ((i.tag !== 5 && i.tag !== 27) || Ld(i),
              Oe(a, i, n),
              o && l === null && u & 4 && gr(i),
              Xe(i, i.return));
            break;
          case 6:
            Ld(i);
            break;
          case 26:
            ((f = i.stateNode),
              i.memoizedState !== null ||
                f === null ||
                At ||
                Lr(Si(f.ownerDocument), i.type, f),
              Oe(a, i, n),
              o && l === null && u & 4 && gr(i),
              Xe(i, i.return));
            break;
          case 12:
            Oe(a, i, n);
            break;
          case 31:
            (Oe(a, i, n), o && u & 4 && Mp(a, i));
            break;
          case 13:
            (Oe(a, i, n), o && u & 4 && Np(a, i));
            break;
          case 22:
            (i.memoizedState === null && Oe(a, i, n), Xe(i, i.return));
            break;
          case 30:
            (Oe(a, i, n), Xe(i, i.return));
            break;
          case 7:
            Xe(i, i.return);
          default:
            Oe(a, i, n);
        }
        e = e.sibling;
      }
    }
    function Os(t, e) {
      var n = null;
      (t !== null &&
        t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (n = t.memoizedState.cachePool.pool),
        (t = null),
        e.memoizedState !== null &&
          e.memoizedState.cachePool !== null &&
          (t = e.memoizedState.cachePool.pool),
        t !== n && (t != null && t.refCount++, n != null && _i(n)));
    }
    function Cs(t, e) {
      ((t = null),
        e.alternate !== null && (t = e.alternate.memoizedState.cache),
        (e = e.memoizedState.cache),
        e !== t && (e.refCount++, t != null && _i(t)));
    }
    function ye(t, e, n, l) {
      var a = (n & 335544064) === n;
      if (e.subtreeFlags & (a ? 10262 : 10256))
        for (e = e.child; e !== null; ) (Cp(t, e, n, l), (e = e.sibling));
      else a && yp(e);
    }
    function Cp(t, e, n, l) {
      var a = (n & 335544064) === n;
      a &&
        e.alternate === null &&
        e.return !== null &&
        e.return.alternate !== null &&
        Cu(e);
      var i = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          (ye(t, e, n, l), i & 2048 && Ri(9, e));
          break;
        case 1:
          ye(t, e, n, l);
          break;
        case 3:
          (ye(t, e, n, l),
            a &&
              zr &&
              ((t = t.containerInfo),
              (t =
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                    ? t.ownerDocument.body
                    : t),
              t.style.viewTransitionName === "root" &&
                (t.style.viewTransitionName = ""),
              (t = t.ownerDocument.documentElement),
              t !== null &&
                t.style.viewTransitionName === "none" &&
                (t.style.viewTransitionName = "")),
            i & 2048 &&
              ((i = null),
              e.alternate !== null && (i = e.alternate.memoizedState.cache),
              (e = e.memoizedState.cache),
              e !== i && (e.refCount++, i != null && _i(i))));
          break;
        case 12:
          if (i & 2048) {
            (ye(t, e, n, l), (i = e.stateNode));
            try {
              var u = e.memoizedProps,
                o = u.id,
                f = u.onPostCommit;
              typeof f == "function" &&
                f(
                  o,
                  e.alternate === null ? "mount" : "update",
                  i.passiveEffectDuration,
                  -0,
                );
            } catch (h) {
              at(e, e.return, h);
            }
          } else ye(t, e, n, l);
          break;
        case 31:
          ye(t, e, n, l);
          break;
        case 13:
          ye(t, e, n, l);
          break;
        case 23:
          break;
        case 22:
          ((u = e.stateNode),
            (o = e.alternate),
            e.memoizedState !== null
              ? (a && o !== null && o.memoizedState === null && Cu(o),
                u._visibility & 2 ? ye(t, e, n, l) : ui(t, e))
              : (a && o !== null && o.memoizedState !== null && Cu(e),
                u._visibility & 2
                  ? ye(t, e, n, l)
                  : ((u._visibility |= 2),
                    Vl(t, e, n, l, (e.subtreeFlags & 10256) !== 0 || !1))),
            i & 2048 && Os(o, e));
          break;
        case 24:
          (ye(t, e, n, l), i & 2048 && Cs(e.alternate, e));
          break;
        case 30:
          (a &&
            ((i = e.alternate),
            i !== null && (We(i.child, !0), We(e.child, !0))),
            ye(t, e, n, l));
          break;
        default:
          ye(t, e, n, l);
      }
    }
    function Vl(t, e, n, l, a) {
      for (
        a = a && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child;
        e !== null;

      ) {
        var i = t,
          u = e,
          o = n,
          f = l,
          h = u.flags;
        switch (u.tag) {
          case 0:
          case 11:
          case 15:
            (Vl(i, u, o, f, a), Ri(8, u));
            break;
          case 23:
            break;
          case 22:
            var r = u.stateNode;
            (u.memoizedState !== null
              ? r._visibility & 2
                ? Vl(i, u, o, f, a)
                : ui(i, u)
              : ((r._visibility |= 2), Vl(i, u, o, f, a)),
              a && h & 2048 && Os(u.alternate, u));
            break;
          case 24:
            (Vl(i, u, o, f, a), a && h & 2048 && Cs(u.alternate, u));
            break;
          default:
            Vl(i, u, o, f, a);
        }
        e = e.sibling;
      }
    }
    function ui(t, e) {
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; ) {
          var n = t,
            l = e,
            a = l.flags;
          switch (l.tag) {
            case 22:
              (ui(n, l), a & 2048 && Os(l.alternate, l));
              break;
            case 24:
              (ui(n, l), a & 2048 && Cs(l.alternate, l));
              break;
            default:
              ui(n, l);
          }
          e = e.sibling;
        }
    }
    var sl = 8192;
    function ol(t, e, n) {
      if (t.subtreeFlags & sl)
        for (t = t.child; t !== null; ) (_p(t, e, n), (t = t.sibling));
    }
    function _p(t, e, n) {
      switch (t.tag) {
        case 26:
          (ol(t, e, n),
            t.flags & sl &&
              (t.memoizedState !== null
                ? Cb(n, Ce, t.memoizedState, t.memoizedProps)
                : ((t = t.stateNode), (e & 335544128) === e && gm(n, t))));
          break;
        case 5:
          (ol(t, e, n),
            t.flags & sl &&
              ((t = t.stateNode), (e & 335544128) === e && gm(n, t)));
          break;
        case 3:
        case 4:
          var l = Ce;
          ((Ce = Si(t.stateNode.containerInfo)), ol(t, e, n), (Ce = l));
          break;
        case 22:
          t.memoizedState === null &&
            ((l = t.alternate),
            l !== null && l.memoizedState !== null
              ? ((l = sl), (sl = 16777216), ol(t, e, n), (sl = l))
              : ol(t, e, n));
          break;
        case 30:
          if (
            (t.flags & sl) !== 0 &&
            ((l = t.memoizedProps.name), l != null && l !== "auto")
          ) {
            var a = t.stateNode;
            ((a.paired = null), se === null && (se = new Map()), se.set(l, a));
          }
          ol(t, e, n);
          break;
        default:
          ol(t, e, n);
      }
    }
    function Dp(t) {
      var e = t.alternate;
      if (e !== null && ((t = e.child), t !== null)) {
        e.child = null;
        do ((e = t.sibling), (t.sibling = null), (t = e));
        while (t !== null);
      }
    }
    function Va(t) {
      var e = t.deletions;
      if ((t.flags & 16) !== 0) {
        if (e !== null)
          for (var n = 0; n < e.length; n++) {
            var l = e[n];
            ((Ot = l), Up(l, t));
          }
        Dp(t);
      }
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null; ) (Rp(t), (t = t.sibling));
    }
    function Rp(t) {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          (Va(t), t.flags & 2048 && In(9, t, t.return));
          break;
        case 3:
          Va(t);
          break;
        case 12:
          Va(t);
          break;
        case 22:
          var e = t.stateNode;
          t.memoizedState !== null &&
          e._visibility & 2 &&
          (t.return === null || t.return.tag !== 13)
            ? ((e._visibility &= -3), _u(t))
            : Va(t);
          break;
        default:
          Va(t);
      }
    }
    function _u(t) {
      var e = t.deletions;
      if ((t.flags & 16) !== 0) {
        if (e !== null)
          for (var n = 0; n < e.length; n++) {
            var l = e[n];
            ((Ot = l), Up(l, t));
          }
        Dp(t);
      }
      for (t = t.child; t !== null; ) {
        switch (((e = t), e.tag)) {
          case 0:
          case 11:
          case 15:
            (In(8, e, e.return), _u(e));
            break;
          case 22:
            ((n = e.stateNode),
              n._visibility & 2 && ((n._visibility &= -3), _u(e)));
            break;
          default:
            _u(e);
        }
        t = t.sibling;
      }
    }
    function Up(t, e) {
      for (; Ot !== null; ) {
        var n = Ot;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            In(8, n, e);
            break;
          case 23:
          case 22:
            if (
              n.memoizedState !== null &&
              n.memoizedState.cachePool !== null
            ) {
              var l = n.memoizedState.cachePool.pool;
              l != null && l.refCount++;
            }
            break;
          case 24:
            _i(n.memoizedState.cache);
        }
        if (((l = n.child), l !== null)) ((l.return = n), (Ot = l));
        else
          t: for (n = t; Ot !== null; ) {
            l = Ot;
            var a = l.sibling,
              i = l.return;
            if ((Tp(l), l === n)) {
              Ot = null;
              break t;
            }
            if (a !== null) {
              ((a.return = i), (Ot = a));
              break t;
            }
            Ot = i;
          }
      }
    }
    var wv = {
        getCacheForType: function (t) {
          var e = Ut(zt),
            n = e.data.get(t);
          return (n === void 0 && ((n = t()), e.data.set(t, n)), n);
        },
        cacheSignal: function () {
          return Ut(zt).controller.signal;
        },
      },
      Av = typeof WeakMap == "function" ? WeakMap : Map,
      $ = 0,
      ut = null,
      Z = null,
      K = 0,
      nt = 0,
      oe = null,
      qn = !1,
      Oa = !1,
      _s = !1,
      bn = 0,
      vt = 0,
      Pn = 0,
      vl = 0,
      io = 0,
      fe = 0,
      ga = 0,
      oi = null,
      ee = null,
      Mr = !1,
      Ao = 0,
      Hp = 0,
      uo = 1 / 0,
      oo = null,
      Zn = null,
      pt = 0,
      De = null,
      Ml = null,
      Fe = 0,
      Nr = 0,
      wr = null,
      qp = null,
      ra = null,
      sa = null,
      fa = null,
      ci = 0,
      Du = null;
    function he() {
      return ($ & 2) !== 0 && K !== 0 ? K & -K : B.T !== null ? Rs() : Gm();
    }
    function Bp() {
      if (fe === 0)
        if ((K & 536870912) === 0 || V) {
          var t = tu;
          ((tu <<= 1), (tu & 3932160) === 0 && (tu = 262144), (fe = t));
        } else fe = 536870912;
      return ((t = Yt.current), t !== null && (t.flags |= 32), fe);
    }
    function va(t, e) {
      if (e != null) {
        var n = t.stateNode,
          l = n.ref;
        (l === null && (l = n.ref = a1(pn(t.memoizedProps, n))),
          sa === null && (sa = []),
          sa.push(e.bind(null, l)));
      }
    }
    function ae(t, e, n) {
      (((t === ut && (nt === 2 || nt === 9)) ||
        t.cancelPendingCommit !== null) &&
        (ba(t, 0), Bn(t, K, fe, !1)),
        Ai(t, n),
        (($ & 2) === 0 || t !== ut) &&
          (t === ut &&
            (($ & 2) === 0 && (vl |= n), vt === 4 && Bn(t, K, fe, !1)),
          Pe(t)));
    }
    function Yp(t, e, n) {
      if (($ & 6) !== 0) throw Error(N(327));
      var l = (!n && (e & 127) === 0 && (e & t.expiredLanes) === 0) || wi(t, e),
        a = l ? _v(t, e) : Mc(t, e, !0),
        i = l;
      do {
        if (a === 0) {
          Oa && !l && Bn(t, e, 0, !1);
          break;
        } else {
          if (((n = t.current.alternate), i && !Ov(n))) {
            ((a = Mc(t, e, !1)), (i = !1));
            continue;
          }
          if (a === 2) {
            if (((i = e), t.errorRecoveryDisabledLanes & i)) var u = 0;
            else
              ((u = t.pendingLanes & -536870913),
                (u = u !== 0 ? u : u & 536870912 ? 536870912 : 0));
            if (u !== 0) {
              e = u;
              t: {
                var o = t;
                a = oi;
                var f = o.current.memoizedState.isDehydrated;
                if (
                  (f && (ba(o, u).flags |= 256),
                  (u = Mc(o, u, !1)),
                  u !== 2 && u !== 6)
                ) {
                  if (_s && !f) {
                    ((o.errorRecoveryDisabledLanes |= i), (vl |= i), (a = 4));
                    break t;
                  }
                  ((i = ee),
                    (ee = a),
                    i !== null &&
                      (ee === null ? (ee = i) : ee.push.apply(ee, i)));
                }
                a = u;
              }
              if (((i = !1), a !== 2)) continue;
            }
          }
          if (a === 1) {
            (ba(t, 0), Bn(t, e, 0, !0));
            break;
          }
          t: {
            switch (((l = t), (i = a), i)) {
              case 0:
              case 1:
                throw Error(N(345));
              case 4:
                if ((e & 4194048) !== e && (e & 62914560) !== e) break;
              case 6:
                Bn(l, e, fe, !qn);
                break t;
              case 2:
                ee = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(N(329));
            }
            if ((e & 62914560) === e && ((a = Ao + 300 - de()), 10 < a)) {
              if ((Bn(l, e, fe, !qn), po(l, 0, !0) !== 0)) break t;
              ((Fe = e),
                (l.timeoutHandle = Hs(
                  Zd.bind(
                    null,
                    l,
                    n,
                    ee,
                    oo,
                    Mr,
                    e,
                    fe,
                    vl,
                    ga,
                    qn,
                    i,
                    "Throttled",
                    -0,
                    0,
                  ),
                  a,
                )));
              break t;
            }
            Zd(l, n, ee, oo, Mr, e, fe, vl, ga, qn, i, null, -0, 0);
          }
        }
        break;
      } while (!0);
      Pe(t);
    }
    function Zd(t, e, n, l, a, i, u, o, f, h, r, s, m, g) {
      t.timeoutHandle = -1;
      var S = e.subtreeFlags,
        T = (i & 335544064) === i;
      if (
        ((s = null),
        (T || S & 8192 || (S & 16785408) === 16785408) &&
          ((s = {
            stylesheets: null,
            count: 0,
            imgCount: 0,
            imgBytes: 0,
            suspenseyImages: [],
            waitingForImages: !0,
            waitingForViewTransition: !1,
            unsuspend: ke,
          }),
          (se = null),
          _p(e, i, s),
          T &&
            ((S = s),
            (T = t.containerInfo),
            (T = (T.nodeType === 9 ? T : T.ownerDocument)
              .__reactViewTransition),
            T != null &&
              (S.count++,
              (S.waitingForViewTransition = !0),
              (S = zi.bind(S)),
              T.finished.then(S, S))),
          (S =
            (i & 62914560) === i
              ? Ao - de()
              : (i & 4194048) === i
                ? Hp - de()
                : 0),
          (S = _b(s, S)),
          S !== null))
      ) {
        ((Fe = i),
          (t.cancelPendingCommit = S(
            Kd.bind(null, t, e, i, n, l, a, u, o, f, h, r, s, null, m, g),
          )),
          Bn(t, i, u, !h));
        return;
      }
      Kd(t, e, i, n, l, a, u, o, f, h, r, s);
    }
    function Ov(t) {
      for (var e = t; ; ) {
        var n = e.tag;
        if (
          (n === 0 || n === 11 || n === 15) &&
          e.flags & 16384 &&
          ((n = e.updateQueue), n !== null && ((n = n.stores), n !== null))
        )
          for (var l = 0; l < n.length; l++) {
            var a = n[l],
              i = a.getSnapshot;
            a = a.value;
            try {
              if (!ge(i(), a)) return !1;
            } catch {
              return !1;
            }
          }
        if (((n = e.child), e.subtreeFlags & 16384 && n !== null))
          ((n.return = e), (e = n));
        else {
          if (e === t) break;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) return !0;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      }
      return !0;
    }
    function Bn(t, e, n, l) {
      ((e = Hm(t, e)),
        (e &= ~io),
        (e &= ~vl),
        (t.suspendedLanes |= e),
        (t.pingedLanes &= ~e),
        l && (t.warmLanes |= e),
        (l = t.expirationTimes));
      for (var a = e; 0 < a; ) {
        var i = 31 - pe(a),
          u = 1 << i;
        ((l[i] = -1), (a &= ~u));
      }
      n !== 0 && Bm(t, n, e);
    }
    function Oo() {
      return ($ & 6) === 0 ? (Ui(0, !1), !1) : !0;
    }
    function Ds() {
      if (Z !== null) {
        if (nt === 0) var t = Z.return;
        else ((t = Z), (sn = Cl = null), hs(t), (ua = null), (hi = 0), (t = Z));
        for (; t !== null; ) (dp(t.alternate, t), (t = t.return));
        Z = null;
      }
    }
    function ba(t, e) {
      var n = t.timeoutHandle;
      return (
        n !== -1 && ((t.timeoutHandle = -1), Wv(n)),
        (n = t.cancelPendingCommit),
        n !== null && ((t.cancelPendingCommit = null), n()),
        (Fe = 0),
        Ds(),
        (ut = t),
        (Z = n = fn(t.current, null)),
        (K = e),
        (nt = 0),
        (oe = null),
        (qn = !1),
        (Oa = wi(t, e)),
        (_s = !1),
        (ga = fe = io = vl = Pn = vt = 0),
        (ee = oi = null),
        (Mr = !1),
        (bn = Hm(t, e)),
        yo(),
        n
      );
    }
    function jp(t, e) {
      ((j = null),
        (B.H = Pu),
        e === wa || e === zo
          ? ((e = bd()), (nt = 3))
          : e === os
            ? ((e = bd()), (nt = 4))
            : (nt =
                e === Ts
                  ? 8
                  : e !== null &&
                      typeof e == "object" &&
                      typeof e.then == "function"
                    ? 6
                    : 1),
        (oe = e),
        Z === null && ((vt = 1), to(t, Ee(e, t.current))));
    }
    function Gp() {
      var t = Yt.current;
      return t === null
        ? !0
        : (K & 4194048) === K
          ? Vt === null
          : (K & 62914560) === K || (K & 536870912) !== 0
            ? t === Vt
            : !1;
    }
    function Lp() {
      var t = B.H;
      return ((B.H = Pu), t === null ? Pu : t);
    }
    function Vp() {
      var t = B.A;
      return ((B.A = wv), t);
    }
    function co() {
      ((vt = 4),
        qn || ((K & 4194048) !== K && Yt.current !== null) || (Oa = !0),
        ((Pn & 134217727) === 0 && (vl & 134217727) === 0) ||
          ut === null ||
          Bn(ut, K, fe, !1));
    }
    function Mc(t, e, n) {
      var l = $;
      $ |= 2;
      var a = Lp(),
        i = Vp();
      ((ut !== t || K !== e) && ((oo = null), ba(t, e)), (e = !1));
      var u = vt;
      t: do
        try {
          if (nt !== 0 && Z !== null) {
            var o = Z,
              f = oe;
            switch (nt) {
              case 8:
                (Ds(), (u = 6));
                break t;
              case 3:
              case 2:
              case 9:
              case 6:
                Yt.current === null && (e = !0);
                var h = nt;
                if (((nt = 0), (oe = null), ea(t, o, f, h), n && Oa)) {
                  u = 0;
                  break t;
                }
                break;
              default:
                ((h = nt), (nt = 0), (oe = null), ea(t, o, f, h));
            }
          }
          (Cv(), (u = vt));
          break;
        } catch (r) {
          jp(t, r);
        }
      while (!0);
      return (
        e && t.shellSuspendCounter++,
        (sn = Cl = null),
        ($ = l),
        (B.H = a),
        (B.A = i),
        Z === null && ((ut = null), (K = 0), yo()),
        u
      );
    }
    function Cv() {
      for (; Z !== null; ) Xp(Z);
    }
    function _v(t, e) {
      var n = $;
      $ |= 2;
      var l = Lp(),
        a = Vp();
      ut !== t || K !== e
        ? ((oo = null), (uo = de() + 500), ba(t, e))
        : (Oa = wi(t, e));
      t: do
        try {
          if (nt !== 0 && Z !== null) {
            e = Z;
            var i = oe;
            e: switch (nt) {
              case 1:
                ((nt = 0), (oe = null), ea(t, e, i, 1));
                break;
              case 2:
              case 9:
                if (vd(i)) {
                  ((nt = 0), (oe = null), kd(e));
                  break;
                }
                ((e = function () {
                  ((nt !== 2 && nt !== 9) || ut !== t || (nt = 7), Pe(t));
                }),
                  i.then(e, e));
                break t;
              case 3:
                nt = 7;
                break t;
              case 4:
                nt = 5;
                break t;
              case 7:
                vd(i)
                  ? ((nt = 0), (oe = null), kd(e))
                  : ((nt = 0), (oe = null), ea(t, e, i, 7));
                break;
              case 5:
                var u = null;
                switch (Z.tag) {
                  case 26:
                    u = Z.memoizedState;
                  case 5:
                  case 27:
                    var o = Z;
                    if (u ? p1(u) : o.stateNode.complete) {
                      ((nt = 0), (oe = null));
                      var f = o.sibling;
                      if (f !== null) Z = f;
                      else {
                        var h = o.return;
                        h !== null ? ((Z = h), Co(h)) : (Z = null);
                      }
                      break e;
                    }
                }
                ((nt = 0), (oe = null), ea(t, e, i, 5));
                break;
              case 6:
                ((nt = 0), (oe = null), ea(t, e, i, 6));
                break;
              case 8:
                (Ds(), (vt = 6));
                break t;
              default:
                throw Error(N(462));
            }
          }
          Dv();
          break;
        } catch (r) {
          jp(t, r);
        }
      while (!0);
      return (
        (sn = Cl = null),
        (B.H = l),
        (B.A = a),
        ($ = n),
        Z !== null ? 0 : ((ut = null), (K = 0), yo(), vt)
      );
    }
    function Dv() {
      for (; Z !== null && !$h(); ) Xp(Z);
    }
    function Xp(t) {
      var e = fp(t.alternate, t, bn);
      ((t.memoizedProps = t.pendingProps), e === null ? Co(t) : (Z = e));
    }
    function kd(t) {
      var e = t,
        n = e.alternate;
      switch (e.tag) {
        case 15:
        case 0:
          e = Ud(n, e, e.pendingProps, e.type, void 0, K);
          break;
        case 11:
          e = Ud(n, e, e.pendingProps, e.type.render, e.ref, K);
          break;
        case 5:
          hs(e);
          var l = e;
          l === _t &&
            (V
              ? (ku(l),
                l.tag === 5 && l.stateNode != null && (st = l.stateNode))
              : (ku(l), (V = !0)));
        default:
          (dp(n, e), (e = Z = m0(e, bn)), (e = fp(n, e, bn)));
      }
      ((t.memoizedProps = t.pendingProps), e === null ? Co(t) : (Z = e));
    }
    function ea(t, e, n, l) {
      ((sn = Cl = null), hs(e), (ua = null), (hi = 0));
      var a = e.return;
      try {
        if (yv(t, a, e, n, K)) {
          ((vt = 1), to(t, Ee(n, t.current)), (Z = null));
          return;
        }
      } catch (i) {
        if (a !== null) throw ((Z = a), i);
        ((vt = 1), to(t, Ee(n, t.current)), (Z = null));
        return;
      }
      e.flags & 32768
        ? (V || l === 1
            ? (t = !0)
            : Oa || (K & 536870912) !== 0
              ? (t = !1)
              : ((qn = t = !0),
                (l === 2 || l === 9 || l === 3 || l === 6) &&
                  ((l = Yt.current),
                  l !== null && l.tag === 13 && (l.flags |= 16384))),
          Qp(e, t))
        : Co(e);
    }
    function Co(t) {
      var e = t;
      do {
        if ((e.flags & 32768) !== 0) {
          Qp(e, qn);
          return;
        }
        t = e.return;
        var n = Tv(e.alternate, e, bn);
        if (n !== null) {
          Z = n;
          return;
        }
        if (((e = e.sibling), e !== null)) {
          Z = e;
          return;
        }
        Z = e = t;
      } while (e !== null);
      vt === 0 && (vt = 5);
    }
    function Qp(t, e) {
      do {
        var n = Ev(t.alternate, t);
        if (n !== null) {
          ((n.flags &= 32767), (Z = n));
          return;
        }
        if (
          ((n = t.return),
          n !== null &&
            ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
          !e && ((t = t.sibling), t !== null))
        ) {
          Z = t;
          return;
        }
        Z = t = n;
      } while (t !== null);
      ((vt = 6), (Z = null));
    }
    function Kd(t, e, n, l, a, i, u, o, f, h, r, s) {
      t.cancelPendingCommit = null;
      do _o();
      while (pt !== 0);
      if (($ & 6) !== 0) throw Error(N(327));
      if (e !== null) {
        if (e === t.current) throw Error(N(177));
        (t === ut && ((Z = ut = null), (K = 0)),
          (Ml = e),
          (De = t),
          (Fe = n),
          (wr = a),
          (qp = l),
          Rv(t, e, n, u, o, f, s));
      }
    }
    function Rv(t, e, n, l, a, i, u) {
      var o = e.lanes | e.childLanes;
      if (
        ((Nr = o),
        (o |= es),
        ig(t, n, o, l, a, i),
        (sa = null),
        (n & 335544064) === n
          ? ((fa = ov(t)), (l = 10262))
          : ((fa = null), (l = 10256)),
        (e.subtreeFlags & l) !== 0 || (e.flags & l) !== 0
          ? ((t.callbackNode = null),
            (t.callbackPriority = 0),
            jv(Lu, function () {
              return (_r(), null);
            }))
          : ((t.callbackNode = null), (t.callbackPriority = 0)),
        (lo = !1),
        (l = (e.flags & 13878) !== 0),
        (e.subtreeFlags & 13878) !== 0 || l)
      ) {
        ((l = B.T), (B.T = null), (a = F.p), (F.p = 2), (i = $), ($ |= 4));
        try {
          Mv(t, e, n);
        } finally {
          (($ = i), (F.p = a), (B.T = l));
        }
      }
      ((pt = 1),
        lo
          ? (ra = lb(
              u,
              t.containerInfo,
              fa,
              Ar,
              Or,
              Hv,
              Cr,
              _r,
              Uv,
              null,
              null,
            ))
          : (Ar(), Or(), Cr()));
    }
    function Uv(t) {
      if (pt !== 0) {
        var e = De.onRecoverableError;
        e(t, { componentStack: null });
      }
    }
    function Hv() {
      pt === 3 && ((pt = 0), Op(Ml, De), (pt = 4));
    }
    function Ar() {
      if (pt === 1) {
        pt = 0;
        var t = De,
          e = Ml,
          n = Fe,
          l = (e.flags & 13878) !== 0;
        if ((e.subtreeFlags & 13878) !== 0 || l) {
          ((l = B.T), (B.T = null));
          var a = F.p;
          F.p = 2;
          var i = $;
          $ |= 4;
          try {
            (($a = ao = !1), wp(e, t, n), (n = Hr));
            var u = i0(t.containerInfo),
              o = n.focusedElem,
              f = n.selectionRange;
            if (
              u !== o &&
              o &&
              o.ownerDocument &&
              a0(o.ownerDocument.documentElement, o)
            ) {
              if (f !== null && ts(o)) {
                var h = f.start,
                  r = f.end;
                if ((r === void 0 && (r = h), "selectionStart" in o))
                  ((o.selectionStart = h),
                    (o.selectionEnd = Math.min(r, o.value.length)));
                else {
                  var s = o.ownerDocument || document,
                    m = (s && s.defaultView) || window;
                  if (m.getSelection) {
                    var g = m.getSelection(),
                      S = o.textContent.length,
                      T = Math.min(f.start, S),
                      C = f.end === void 0 ? T : Math.min(f.end, S);
                    !g.extend && T > C && ((u = C), (C = T), (T = u));
                    var v = rd(o, T),
                      c = rd(o, C);
                    if (
                      v &&
                      c &&
                      (g.rangeCount !== 1 ||
                        g.anchorNode !== v.node ||
                        g.anchorOffset !== v.offset ||
                        g.focusNode !== c.node ||
                        g.focusOffset !== c.offset)
                    ) {
                      var p = s.createRange();
                      (p.setStart(v.node, v.offset),
                        g.removeAllRanges(),
                        T > C
                          ? (g.addRange(p), g.extend(c.node, c.offset))
                          : (p.setEnd(c.node, c.offset), g.addRange(p)));
                    }
                  }
                }
              }
              for (s = [], g = o; (g = g.parentNode); )
                g.nodeType === 1 &&
                  s.push({ element: g, left: g.scrollLeft, top: g.scrollTop });
              for (
                typeof o.focus == "function" && o.focus(), o = 0;
                o < s.length;
                o++
              ) {
                var b = s[o];
                ((b.element.scrollLeft = b.left),
                  (b.element.scrollTop = b.top));
              }
            }
            ((Ta = !!Ur), (Hr = Ur = null));
          } finally {
            (($ = i), (F.p = a), (B.T = l));
          }
        }
        ((t.current = e), (pt = 2));
      }
    }
    function Or() {
      if (pt === 2) {
        pt = 0;
        var t = De,
          e = Ml,
          n = (e.flags & 8772) !== 0;
        if ((e.subtreeFlags & 8772) !== 0 || n) {
          ((n = B.T), (B.T = null));
          var l = F.p;
          F.p = 2;
          var a = $;
          $ |= 4;
          try {
            Sp(t, e.alternate, e);
          } finally {
            (($ = a), (F.p = l), (B.T = n));
          }
        }
        pt = 3;
      }
    }
    function Cr() {
      if (pt === 4 || pt === 3) {
        pt = 0;
        var t = ra;
        ((ra = null), Fh());
        var e = De,
          n = Ml,
          l = Fe,
          a = qp,
          i = (l & 335544064) === l ? 10262 : 10256;
        if (
          ((n.subtreeFlags & i) !== 0 || (n.flags & i) !== 0
            ? (pt = 5)
            : ((pt = 0), (Ml = De = null), Zp(e, e.pendingLanes)),
          (i = e.pendingLanes),
          i === 0 && (Zn = null),
          Jr(l),
          (n = n.stateNode),
          me && typeof me.onCommitFiberRoot == "function")
        )
          try {
            me.onCommitFiberRoot(
              Ni,
              n,
              void 0,
              (n.current.flags & 128) === 128,
            );
          } catch {}
        if (a !== null) {
          ((n = B.T), (i = F.p), (F.p = 2), (B.T = null));
          try {
            for (var u = e.onRecoverableError, o = 0; o < a.length; o++) {
              var f = a[o];
              u(f.value, { componentStack: f.stack });
            }
          } finally {
            ((B.T = n), (F.p = i));
          }
        }
        if (
          ((a = sa),
          (u = fa),
          (fa = null),
          a !== null && ((sa = null), u === null && (u = []), t !== null))
        )
          for (f = 0; f < a.length; f++)
            ((n = (0, a[f])(u)), n !== void 0 && t.finished.finally(n));
        ((Fe & 3) !== 0 && _o(),
          Pe(e),
          (i = e.pendingLanes),
          (l & 261930) !== 0 && (i & 42) !== 0
            ? e === Du
              ? ci++
              : ((ci = 0), (Du = e))
            : ((ci = 0), (Du = null)),
          Ui(0, !1));
      }
    }
    function Zp(t, e) {
      (t.pooledCacheLanes &= e) === 0 &&
        ((e = t.pooledCache), e != null && ((t.pooledCache = null), _i(e)));
    }
    function _o() {
      return (
        ra !== null && (ra.skipTransition(), (ra = null)),
        Ar(),
        Or(),
        Cr(),
        _r()
      );
    }
    function _r() {
      if (pt !== 5) return !1;
      var t = De,
        e = Nr;
      Nr = 0;
      var n = Jr(Fe),
        l = B.T,
        a = F.p;
      try {
        ((F.p = 32 > n ? 32 : n), (B.T = null), (n = wr), (wr = null));
        var i = De,
          u = Fe;
        if (((pt = 0), (Ml = De = null), (Fe = 0), ($ & 6) !== 0))
          throw Error(N(331));
        var o = $;
        if (
          (($ |= 4),
          Rp(i.current),
          Cp(i, i.current, u, n),
          ($ = o),
          Ui(0, !1),
          me && typeof me.onPostCommitFiberRoot == "function")
        )
          try {
            me.onPostCommitFiberRoot(Ni, i);
          } catch {}
        return !0;
      } finally {
        ((F.p = a), (B.T = l), Zp(t, e));
      }
    }
    function Jd(t, e, n) {
      ((e = Ee(n, e)),
        (e = sr(t.stateNode, e, 2)),
        (t = Vn(t, e, 2)),
        t !== null && (Ai(t, 2), Pe(t)));
    }
    function at(t, e, n) {
      if (t.tag === 3) Jd(t, t, n);
      else
        for (; e !== null; ) {
          if (e.tag === 3) {
            Jd(e, t, n);
            break;
          } else if (e.tag === 1) {
            var l = e.stateNode;
            if (
              typeof e.type.getDerivedStateFromError == "function" ||
              (typeof l.componentDidCatch == "function" &&
                (Zn === null || !Zn.has(l)))
            ) {
              ((t = Ee(n, t)),
                (n = up(2)),
                (l = Vn(e, n, 2)),
                l !== null && (op(n, l, e, t), Ai(l, 2), Pe(l)));
              break;
            }
          }
          e = e.return;
        }
    }
    function Nc(t, e, n) {
      var l = t.pingCache;
      if (l === null) {
        l = t.pingCache = new Av();
        var a = new Set();
        l.set(e, a);
      } else ((a = l.get(e)), a === void 0 && ((a = new Set()), l.set(e, a)));
      a.has(n) ||
        ((_s = !0), a.add(n), (t = qv.bind(null, t, e, n)), e.then(t, t));
    }
    function qv(t, e, n) {
      var l = t.pingCache;
      (l !== null && l.delete(e),
        (t.pingedLanes |= t.suspendedLanes & n),
        (t.warmLanes &= ~n),
        ut === t &&
          (K & n) === n &&
          ((vt === 4 ||
            (vt === 3 && (K & 62914560) === K && 300 > de() - Ao)) &&
          ($ & 2) === 0
            ? ba(t, 0)
            : (io |= n),
          ga === K && (ga = 0)),
        Pe(t));
    }
    function kp(t, e) {
      (e === 0 && (e = qm()), (t = Ol(t, e)), t !== null && (Ai(t, e), Pe(t)));
    }
    function Bv(t) {
      var e = t.memoizedState,
        n = 0;
      (e !== null && (n = e.retryLane), kp(t, n));
    }
    function Yv(t, e) {
      var n = 0;
      switch (t.tag) {
        case 31:
        case 13:
          var l = t.stateNode,
            a = t.memoizedState;
          a !== null && (n = a.retryLane);
          break;
        case 19:
          l = t.stateNode;
          break;
        case 22:
          l = t.stateNode._retryCache;
          break;
        default:
          throw Error(N(314));
      }
      (l !== null && l.delete(e), kp(t, n));
    }
    function jv(t, e) {
      return kr(t, e);
    }
    var ya = null,
      Xl = null,
      Dr = !1,
      ro = !1,
      wc = !1,
      Yn = 0;
    function Pe(t) {
      (t !== Xl &&
        t.next === null &&
        (Xl === null ? (ya = Xl = t) : (Xl = Xl.next = t)),
        (ro = !0),
        Dr || ((Dr = !0), Lv()));
    }
    function Ui(t, e) {
      if (!wc && ro) {
        wc = !0;
        do
          for (var n = !1, l = ya; l !== null; ) {
            if (!e)
              if (t !== 0) {
                var a = l.pendingLanes;
                if (a === 0) var i = 0;
                else {
                  var u = l.suspendedLanes,
                    o = l.pingedLanes;
                  ((i = (1 << (31 - pe(42 | t) + 1)) - 1),
                    (i &= a & ~(u & ~o)),
                    (i = i & 201326741 ? (i & 201326741) | 1 : i ? i | 2 : 0));
                }
                i !== 0 && ((n = !0), $d(l, i));
              } else
                ((i = K),
                  (i = po(
                    l,
                    l === ut ? i : 0,
                    l.cancelPendingCommit !== null || l.timeoutHandle !== -1,
                  )),
                  (i & 3) === 0 || wi(l, i) || ((n = !0), $d(l, i)));
            l = l.next;
          }
        while (n);
        wc = !1;
      }
    }
    function Gv() {
      Kp();
    }
    function Kp() {
      ro = Dr = !1;
      var t = 0;
      Yn !== 0 && Fv() && (t = Yn);
      for (var e = de(), n = null, l = ya; l !== null; ) {
        var a = l.next,
          i = Jp(l, e);
        (i === 0
          ? ((l.next = null),
            n === null ? (ya = a) : (n.next = a),
            a === null && (Xl = n))
          : ((n = l), (t !== 0 || (i & 3) !== 0) && (ro = !0)),
          (l = a));
      }
      ((pt !== 0 && pt !== 5) || Ui(t, !1), Yn !== 0 && (Yn = 0));
    }
    function Jp(t, e) {
      for (
        var n = t.suspendedLanes,
          l = t.pingedLanes,
          a = t.expirationTimes,
          i = t.pendingLanes & -62914561;
        0 < i;

      ) {
        var u = 31 - pe(i),
          o = 1 << u,
          f = a[u];
        (f === -1
          ? ((o & n) === 0 || (o & l) !== 0) && (a[u] = ag(o, e))
          : f <= e && (t.expiredLanes |= o),
          (i &= ~o));
      }
      if (
        ((e = ut),
        (n = K),
        (n = po(
          t,
          t === e ? n : 0,
          t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
        )),
        (l = t.callbackNode),
        n === 0 ||
          (t === e && (nt === 2 || nt === 9)) ||
          t.cancelPendingCommit !== null)
      )
        return (
          l !== null && l !== null && ic(l),
          (t.callbackNode = null),
          (t.callbackPriority = 0)
        );
      if ((n & 3) === 0 || wi(t, n)) {
        if (((e = n & -n), e === t.callbackPriority)) return e;
        switch ((l !== null && ic(l), Jr(n))) {
          case 2:
          case 8:
            n = Rm;
            break;
          case 32:
            n = Lu;
            break;
          case 268435456:
            n = Um;
            break;
          default:
            n = Lu;
        }
        return (
          (l = $p.bind(null, t)),
          (n = kr(n, l)),
          (t.callbackPriority = e),
          (t.callbackNode = n),
          e
        );
      }
      return (
        l !== null && l !== null && ic(l),
        (t.callbackPriority = 2),
        (t.callbackNode = null),
        2
      );
    }
    function $p(t, e) {
      if (pt !== 0 && pt !== 5)
        return ((t.callbackNode = null), (t.callbackPriority = 0), null);
      var n = t.callbackNode;
      if (_o() && t.callbackNode !== n) return null;
      var l = K;
      return (
        (l = po(
          t,
          t === ut ? l : 0,
          t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
        )),
        l === 0
          ? null
          : (Yp(t, l, e),
            Jp(t, de()),
            t.callbackNode != null && t.callbackNode === n
              ? $p.bind(null, t)
              : null)
      );
    }
    function $d(t, e) {
      if (_o()) return null;
      Yp(t, e, !0);
    }
    function Lv() {
      Iv(function () {
        ($ & 6) !== 0 ? kr(Dm, Gv) : Kp();
      });
    }
    function Rs() {
      if (Yn === 0) {
        var t = Sl;
        (t === 0 && ((t = Pi), (Pi <<= 1), (Pi & 261888) === 0 && (Pi = 256)),
          (Yn = t));
      }
      return Yn;
    }
    function Fd(t) {
      return t == null || typeof t == "symbol" || typeof t == "boolean"
        ? null
        : typeof t == "function"
          ? t
          : xu(t);
    }
    function Vv(t, e, n, l, a) {
      if (e === "submit" && n && n.stateNode === a) {
        var i = Fd((a[ue] || null).action),
          u = l.submitter;
        u &&
          ((e = (e = u[ue] || null)
            ? Fd(e.formAction)
            : u.getAttribute("formAction")),
          e !== null && ((i = e), (u = null)));
        var o = new go("action", "action", null, l, a);
        t.push({
          event: o,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (l.defaultPrevented) {
                  if (Yn !== 0) {
                    var f = new FormData(a, u);
                    cr(
                      n,
                      { pending: !0, data: f, method: a.method, action: i },
                      null,
                      f,
                    );
                  }
                } else
                  typeof i == "function" &&
                    (o.preventDefault(),
                    (f = new FormData(a, u)),
                    cr(
                      n,
                      { pending: !0, data: f, method: a.method, action: i },
                      i,
                      f,
                    ));
              },
              currentTarget: a,
            },
          ],
        });
      }
    }
    for (pu = 0; pu < Wc.length; pu++)
      ((hu = Wc[pu]),
        (Wd = hu.toLowerCase()),
        (Id = hu[0].toUpperCase() + hu.slice(1)),
        Re(Wd, "on" + Id));
    var hu, Wd, Id, pu;
    Re(o0, "onAnimationEnd");
    Re(c0, "onAnimationIteration");
    Re(r0, "onAnimationStart");
    Re("dblclick", "onDoubleClick");
    Re("focusin", "onFocus");
    Re("focusout", "onBlur");
    Re(Pg, "onTransitionRun");
    Re(tv, "onTransitionStart");
    Re(ev, "onTransitionCancel");
    Re(s0, "onTransitionEnd");
    ma("onMouseEnter", ["mouseout", "mouseover"]);
    ma("onMouseLeave", ["mouseout", "mouseover"]);
    ma("onPointerEnter", ["pointerout", "pointerover"]);
    ma("onPointerLeave", ["pointerout", "pointerover"]);
    wl(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    );
    wl(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    );
    wl("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    wl(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    );
    wl(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    );
    wl(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    );
    var bi =
        "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
          " ",
        ),
      Xv = new Set(
        "beforetoggle cancel close invalid load scroll scrollend toggle"
          .split(" ")
          .concat(bi),
      );
    function Fp(t, e) {
      e = (e & 4) !== 0;
      for (var n = 0; n < t.length; n++) {
        var l = t[n],
          a = l.event;
        l = l.listeners;
        t: {
          var i = void 0;
          if (e)
            for (var u = l.length - 1; 0 <= u; u--) {
              var o = l[u],
                f = o.instance,
                h = o.currentTarget;
              if (((o = o.listener), f !== i && a.isPropagationStopped()))
                break t;
              ((i = o), (a.currentTarget = h));
              try {
                i(a);
              } catch (r) {
                Xu(r);
              }
              ((a.currentTarget = null), (i = f));
            }
          else
            for (u = 0; u < l.length; u++) {
              if (
                ((o = l[u]),
                (f = o.instance),
                (h = o.currentTarget),
                (o = o.listener),
                f !== i && a.isPropagationStopped())
              )
                break t;
              ((i = o), (a.currentTarget = h));
              try {
                i(a);
              } catch (r) {
                Xu(r);
              }
              ((a.currentTarget = null), (i = f));
            }
        }
      }
    }
    function Q(t, e) {
      var n = e[kf];
      n === void 0 && (n = e[kf] = new Set());
      var l = t + "__bubble";
      n.has(l) || (Wp(e, t, 2, !1), n.add(l));
    }
    function Ac(t, e, n) {
      var l = 0;
      (e && (l |= 4), Wp(n, t, l, e));
    }
    var gu = "_reactListening" + Math.random().toString(36).slice(2);
    function Us(t) {
      if (!t[gu]) {
        ((t[gu] = !0),
          Vm.forEach(function (n) {
            n !== "selectionchange" &&
              (Xv.has(n) || Ac(n, !1, t), Ac(n, !0, t));
          }));
        var e = t.nodeType === 9 ? t : t.ownerDocument;
        e === null || e[gu] || ((e[gu] = !0), Ac("selectionchange", !1, e));
      }
    }
    function Wp(t, e, n, l) {
      switch (S1(e)) {
        case 2:
          var a = Hb;
          break;
        case 8:
          a = qb;
          break;
        default:
          a = Ls;
      }
      ((n = a.bind(null, e, n, t)),
        (a = void 0),
        !Kc ||
          (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
          (a = !0),
        l
          ? a !== void 0
            ? t.addEventListener(e, n, { capture: !0, passive: a })
            : t.addEventListener(e, n, !0)
          : a !== void 0
            ? t.addEventListener(e, n, { passive: a })
            : t.addEventListener(e, n, !1));
    }
    function Oc(t, e, n, l, a) {
      var i = l;
      if ((e & 1) === 0 && (e & 2) === 0 && l !== null)
        t: for (;;) {
          if (l === null) return;
          var u = l.tag;
          if (u === 3 || u === 4) {
            var o = l.stateNode.containerInfo;
            if (o === a) break;
            if (u === 4)
              for (u = l.return; u !== null; ) {
                var f = u.tag;
                if ((f === 3 || f === 4) && u.stateNode.containerInfo === a)
                  return;
                u = u.return;
              }
            for (; o !== null; ) {
              if (((u = fl(o)), u === null)) return;
              if (((f = u.tag), f === 5 || f === 6 || f === 26 || f === 27)) {
                l = i = u;
                continue t;
              }
              o = o.parentNode;
            }
          }
          l = l.return;
        }
      Fm(function () {
        var h = i,
          r = Fr(n),
          s = [];
        t: {
          var m = f0.get(t);
          if (m !== void 0) {
            var g = go,
              S = t;
            switch (t) {
              case "keypress":
                if (zu(n) === 0) break t;
              case "keydown":
              case "keyup":
                g = Og;
                break;
              case "focusin":
                ((S = "focus"), (g = fc));
                break;
              case "focusout":
                ((S = "blur"), (g = fc));
                break;
              case "beforeblur":
              case "afterblur":
                g = fc;
                break;
              case "click":
                if (n.button === 2) break t;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                g = td;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                g = vg;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                g = Ug;
                break;
              case o0:
              case c0:
              case r0:
                g = xg;
                break;
              case s0:
                g = qg;
                break;
              case "scroll":
              case "scrollend":
                g = hg;
                break;
              case "wheel":
                g = Yg;
                break;
              case "copy":
              case "cut":
              case "paste":
                g = zg;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                g = nd;
                break;
              case "submit":
                g = Dg;
                break;
              case "toggle":
              case "beforetoggle":
                g = Gg;
            }
            var T = (e & 4) !== 0,
              C = !T && (t === "scroll" || t === "scrollend"),
              v = T ? (m !== null ? m + "Capture" : null) : m;
            T = [];
            for (var c = h, p; c !== null; ) {
              var b = c;
              if (
                ((p = b.stateNode),
                (b = b.tag),
                (b !== 5 && b !== 26 && b !== 27) ||
                  p === null ||
                  v === null ||
                  ((b = si(c, v)), b != null && T.push(yi(c, b, p))),
                C)
              )
                break;
              c = c.return;
            }
            0 < T.length &&
              ((m = new g(m, S, null, n, r)),
              s.push({ event: m, listeners: T }));
          }
        }
        if ((e & 7) === 0) {
          t: {
            if (
              ((g = t === "mouseover" || t === "pointerover"),
              (m = t === "mouseout" || t === "pointerout"),
              g &&
                n !== kc &&
                (S = n.relatedTarget || n.fromElement) &&
                (fl(S) || S[Ma]))
            )
              break t;
            (m || g) &&
              ((S =
                r.window === r
                  ? r
                  : (g = r.ownerDocument)
                    ? g.defaultView || g.parentWindow
                    : window),
              m
                ? ((g = n.relatedTarget || n.toElement),
                  (m = h),
                  (g = g ? fl(g) : null),
                  g !== null &&
                    ((C = Mi(g)),
                    (T = g.tag),
                    g !== C || (T !== 5 && T !== 27 && T !== 6)) &&
                    (g = null))
                : ((m = null), (g = h)),
              m !== g &&
                ((T = td),
                (b = "onMouseLeave"),
                (v = "onMouseEnter"),
                (c = "mouse"),
                (t === "pointerout" || t === "pointerover") &&
                  ((T = nd),
                  (b = "onPointerLeave"),
                  (v = "onPointerEnter"),
                  (c = "pointer")),
                (C = m == null ? S : Ka(m)),
                (p = g == null ? S : Ka(g)),
                (S = new T(b, c + "leave", m, n, r)),
                (S.target = C),
                (S.relatedTarget = p),
                (b = null),
                fl(r) === h &&
                  ((T = new T(v, c + "enter", g, n, r)),
                  (T.target = p),
                  (T.relatedTarget = C),
                  (b = T)),
                (C = b),
                (T = m && g ? Uc(m, g, Qv) : null),
                m !== null && Pd(s, S, m, T, !1),
                g !== null && C !== null && Pd(s, C, g, T, !0)));
          }
          t: {
            if (
              ((m = h ? Ka(h) : window),
              (g = m.nodeName && m.nodeName.toLowerCase()),
              g === "select" || (g === "input" && m.type === "file"))
            )
              var z = ud;
            else if (id(m))
              if (n0) z = Fg;
              else {
                z = Jg;
                var w = Kg;
              }
            else
              ((g = m.nodeName),
                !g ||
                g.toLowerCase() !== "input" ||
                (m.type !== "checkbox" && m.type !== "radio")
                  ? h && $r(h.elementType) && (z = ud)
                  : (z = $g));
            if (z && (z = z(t, h))) {
              e0(s, z, n, r);
              break t;
            }
            w && w(t, m, h);
          }
          switch (((w = h ? Ka(h) : window), t)) {
            case "focusin":
              (id(w) || w.contentEditable === "true") &&
                (($l = w), ($c = h), (Ia = null));
              break;
            case "focusout":
              Ia = $c = $l = null;
              break;
            case "mousedown":
              Fc = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              ((Fc = !1), sd(s, n, r));
              break;
            case "selectionchange":
              if (Ig) break;
            case "keydown":
            case "keyup":
              sd(s, n, r);
          }
          var O;
          if (Pr)
            t: {
              switch (t) {
                case "compositionstart":
                  var x = "onCompositionStart";
                  break t;
                case "compositionend":
                  x = "onCompositionEnd";
                  break t;
                case "compositionupdate":
                  x = "onCompositionUpdate";
                  break t;
              }
              x = void 0;
            }
          else
            Jl
              ? Pm(t, n) && (x = "onCompositionEnd")
              : t === "keydown" &&
                n.keyCode === 229 &&
                (x = "onCompositionStart");
          (x &&
            (Im &&
              n.locale !== "ko" &&
              (Jl || x !== "onCompositionStart"
                ? x === "onCompositionEnd" && Jl && (O = Wm())
                : ((Un = r),
                  (Wr = "value" in Un ? Un.value : Un.textContent),
                  (Jl = !0))),
            (w = so(h, x)),
            0 < w.length &&
              ((x = new ed(x, t, null, n, r)),
              s.push({ event: x, listeners: w }),
              O ? (x.data = O) : ((O = t0(n)), O !== null && (x.data = O)))),
            (O = Vg ? Xg(t, n) : Qg(t, n)) &&
              ((x = so(h, "onBeforeInput")),
              0 < x.length &&
                ((w = new ed("onBeforeInput", "beforeinput", null, n, r)),
                s.push({ event: w, listeners: x }),
                (w.data = O))),
            Vv(s, t, h, n, r));
        }
        Fp(s, e);
      });
    }
    function yi(t, e, n) {
      return { instance: t, listener: e, currentTarget: n };
    }
    function so(t, e) {
      for (var n = e + "Capture", l = []; t !== null; ) {
        var a = t,
          i = a.stateNode;
        if (
          ((a = a.tag),
          (a !== 5 && a !== 26 && a !== 27) ||
            i === null ||
            ((a = si(t, n)),
            a != null && l.unshift(yi(t, a, i)),
            (a = si(t, e)),
            a != null && l.push(yi(t, a, i))),
          t.tag === 3)
        )
          return l;
        t = t.return;
      }
      return [];
    }
    function Qv(t) {
      if (t === null) return null;
      do t = t.return;
      while (t && t.tag !== 5 && t.tag !== 27);
      return t || null;
    }
    function Pd(t, e, n, l, a) {
      for (var i = e._reactName, u = []; n !== null && n !== l; ) {
        var o = n,
          f = o.alternate,
          h = o.stateNode;
        if (((o = o.tag), f !== null && f === l)) break;
        ((o !== 5 && o !== 26 && o !== 27) ||
          h === null ||
          ((f = h),
          a
            ? ((h = si(n, i)), h != null && u.unshift(yi(n, h, f)))
            : a || ((h = si(n, i)), h != null && u.push(yi(n, h, f)))),
          (n = n.return));
      }
      u.length !== 0 && t.push({ event: e, listeners: u });
    }
    var Zv = /\r\n?/g,
      kv = /\u0000|\uFFFD/g;
    function tm(t) {
      return (typeof t == "string" ? t : "" + t)
        .replace(
          Zv,
          `
`,
        )
        .replace(kv, "");
    }
    function Ip(t, e) {
      return ((e = tm(e)), tm(t) === e);
    }
    function lt(t, e, n, l, a, i) {
      switch (n) {
        case "children":
          if (typeof l == "string")
            e === "body" || (e === "textarea" && l === "") || pa(t, l);
          else if (typeof l == "number" || typeof l == "bigint")
            e !== "body" && pa(t, "" + l);
          else return;
          break;
        case "className":
          nu(t, "class", l);
          break;
        case "tabIndex":
          nu(t, "tabindex", l);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          nu(t, n, l);
          break;
        case "style":
          $m(t, l, i);
          return;
        case "data":
          if (e !== "object") {
            nu(t, "data", l);
            break;
          }
        case "src":
        case "href":
          if (l === "" && (e !== "a" || n !== "href")) {
            t.removeAttribute(n);
            break;
          }
          if (
            l == null ||
            typeof l == "function" ||
            typeof l == "symbol" ||
            typeof l == "boolean"
          ) {
            t.removeAttribute(n);
            break;
          }
          ((l = xu(l)), t.setAttribute(n, l));
          break;
        case "action":
        case "formAction":
          if (typeof l == "function") {
            t.setAttribute(
              n,
              "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
            );
            break;
          } else
            typeof i == "function" &&
              (n === "formAction"
                ? (e !== "input" && lt(t, e, "name", a.name, a, null),
                  lt(t, e, "formEncType", a.formEncType, a, null),
                  lt(t, e, "formMethod", a.formMethod, a, null),
                  lt(t, e, "formTarget", a.formTarget, a, null))
                : (lt(t, e, "encType", a.encType, a, null),
                  lt(t, e, "method", a.method, a, null),
                  lt(t, e, "target", a.target, a, null)));
          if (l == null || typeof l == "symbol" || typeof l == "boolean") {
            t.removeAttribute(n);
            break;
          }
          ((l = xu(l)), t.setAttribute(n, l));
          break;
        case "onClick":
          l != null && (t.onclick = ke);
          return;
        case "onScroll":
          l != null && Q("scroll", t);
          return;
        case "onScrollEnd":
          l != null && Q("scrollend", t);
          return;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l)) throw Error(N(61));
            if (((n = l.__html), n != null)) {
              if (a.children != null) throw Error(N(60));
              i?.__html !== n && (t.innerHTML = n);
            }
          }
          break;
        case "multiple":
          t.multiple = l && typeof l != "function" && typeof l != "symbol";
          break;
        case "muted":
          t.muted = l && typeof l != "function" && typeof l != "symbol";
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          break;
        case "autoFocus":
          break;
        case "xlinkHref":
          if (
            l == null ||
            typeof l == "function" ||
            typeof l == "boolean" ||
            typeof l == "symbol"
          ) {
            t.removeAttribute("xlink:href");
            break;
          }
          ((n = xu(l)),
            t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n));
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          l != null && typeof l != "function" && typeof l != "symbol"
            ? t.setAttribute(n, l)
            : t.removeAttribute(n);
          break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "credentialless":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
          l && typeof l != "function" && typeof l != "symbol"
            ? t.setAttribute(n, "")
            : t.removeAttribute(n);
          break;
        case "capture":
        case "download":
          l === !0
            ? t.setAttribute(n, "")
            : l !== !1 &&
                l != null &&
                typeof l != "function" &&
                typeof l != "symbol"
              ? t.setAttribute(n, l)
              : t.removeAttribute(n);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          l != null &&
          typeof l != "function" &&
          typeof l != "symbol" &&
          !isNaN(l) &&
          1 <= l
            ? t.setAttribute(n, l)
            : t.removeAttribute(n);
          break;
        case "rowSpan":
        case "start":
          l == null ||
          typeof l == "function" ||
          typeof l == "symbol" ||
          isNaN(l)
            ? t.removeAttribute(n)
            : t.setAttribute(n, l);
          break;
        case "popover":
          (Q("beforetoggle", t), Q("toggle", t), yu(t, "popover", l));
          break;
        case "xlinkActuate":
          on(t, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
          break;
        case "xlinkArcrole":
          on(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
          break;
        case "xlinkRole":
          on(t, "http://www.w3.org/1999/xlink", "xlink:role", l);
          break;
        case "xlinkShow":
          on(t, "http://www.w3.org/1999/xlink", "xlink:show", l);
          break;
        case "xlinkTitle":
          on(t, "http://www.w3.org/1999/xlink", "xlink:title", l);
          break;
        case "xlinkType":
          on(t, "http://www.w3.org/1999/xlink", "xlink:type", l);
          break;
        case "xmlBase":
          on(t, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
          break;
        case "xmlLang":
          on(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
          break;
        case "xmlSpace":
          on(t, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
          break;
        case "is":
          yu(t, "is", l);
          break;
        case "innerText":
        case "textContent":
          return;
        default:
          if (
            !(2 < n.length) ||
            (n[0] !== "o" && n[0] !== "O") ||
            (n[1] !== "n" && n[1] !== "N")
          )
            ((n = mg.get(n) || n), yu(t, n, l));
          else return;
      }
      J = !0;
    }
    function Rr(t, e, n, l, a, i) {
      switch (n) {
        case "style":
          $m(t, l, i);
          return;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l)) throw Error(N(61));
            if (((n = l.__html), n != null)) {
              if (a.children != null) throw Error(N(60));
              i?.__html !== n && (t.innerHTML = n);
            }
          }
          break;
        case "children":
          if (typeof l == "string") pa(t, l);
          else if (typeof l == "number" || typeof l == "bigint") pa(t, "" + l);
          else return;
          break;
        case "onScroll":
          l != null && Q("scroll", t);
          return;
        case "onScrollEnd":
          l != null && Q("scrollend", t);
          return;
        case "onClick":
          l != null && (t.onclick = ke);
          return;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
          return;
        case "innerText":
        case "textContent":
          return;
        default:
          if (!Xm.hasOwnProperty(n))
            t: {
              if (
                n[0] === "o" &&
                n[1] === "n" &&
                ((a = n.endsWith("Capture")),
                (i = n.slice(2, a ? n.length - 7 : void 0)),
                (e = t[ue] || null),
                (e = e != null ? e[n] : null),
                typeof e == "function" && t.removeEventListener(i, e, a),
                typeof l == "function")
              ) {
                (typeof e != "function" &&
                  e !== null &&
                  (n in t
                    ? (t[n] = null)
                    : t.hasAttribute(n) && t.removeAttribute(n)),
                  t.addEventListener(i, l, a));
                break t;
              }
              ((J = !0),
                n in t
                  ? (t[n] = l)
                  : l === !0
                    ? t.setAttribute(n, "")
                    : yu(t, n, l));
            }
          return;
      }
      J = !0;
    }
    function Bt(t, e, n) {
      switch (e) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "img":
          (Q("error", t), Q("load", t));
          var l = !1,
            a = !1,
            i;
          for (i in n)
            if (n.hasOwnProperty(i)) {
              var u = n[i];
              if (u != null)
                switch (i) {
                  case "src":
                    l = !0;
                    break;
                  case "srcSet":
                    a = !0;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    throw Error(N(137, e));
                  default:
                    lt(t, e, i, u, n, null);
                }
            }
          (a && lt(t, e, "srcSet", n.srcSet, n, null),
            l && lt(t, e, "src", n.src, n, null));
          return;
        case "input":
          Q("invalid", t);
          var o = (i = u = a = null),
            f = null,
            h = null;
          for (l in n)
            if (n.hasOwnProperty(l)) {
              var r = n[l];
              if (r != null)
                switch (l) {
                  case "name":
                    a = r;
                    break;
                  case "type":
                    u = r;
                    break;
                  case "checked":
                    f = r;
                    break;
                  case "defaultChecked":
                    h = r;
                    break;
                  case "value":
                    i = r;
                    break;
                  case "defaultValue":
                    o = r;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (r != null) throw Error(N(137, e));
                    break;
                  default:
                    lt(t, e, l, r, n, null);
                }
            }
          km(t, i, o, f, h, u, a, !1);
          return;
        case "select":
          (Q("invalid", t), (l = u = i = null));
          for (a in n)
            if (n.hasOwnProperty(a) && ((o = n[a]), o != null))
              switch (a) {
                case "value":
                  i = o;
                  break;
                case "defaultValue":
                  u = o;
                  break;
                case "multiple":
                  l = o;
                default:
                  lt(t, e, a, o, n, null);
              }
          ((e = i),
            (n = u),
            (t.multiple = !!l),
            e != null ? la(t, !!l, e, !1) : n != null && la(t, !!l, n, !0));
          return;
        case "textarea":
          (Q("invalid", t), (i = a = l = null));
          for (u in n)
            if (n.hasOwnProperty(u) && ((o = n[u]), o != null))
              switch (u) {
                case "value":
                  l = o;
                  break;
                case "defaultValue":
                  a = o;
                  break;
                case "children":
                  i = o;
                  break;
                case "dangerouslySetInnerHTML":
                  if (o != null) throw Error(N(91));
                  break;
                default:
                  lt(t, e, u, o, n, null);
              }
          Jm(t, l, a, i);
          return;
        case "option":
          for (f in n)
            n.hasOwnProperty(f) &&
              ((l = n[f]), l != null) &&
              (f === "selected"
                ? (t.selected =
                    l && typeof l != "function" && typeof l != "symbol")
                : lt(t, e, f, l, n, null));
          return;
        case "dialog":
          (Q("beforetoggle", t), Q("toggle", t), Q("cancel", t), Q("close", t));
          break;
        case "iframe":
        case "object":
          Q("load", t);
          break;
        case "video":
        case "audio":
          for (l = 0; l < bi.length; l++) Q(bi[l], t);
          break;
        case "image":
          (Q("error", t), Q("load", t));
          break;
        case "details":
          Q("toggle", t);
          break;
        case "embed":
        case "source":
        case "link":
          (Q("error", t), Q("load", t));
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
          for (h in n)
            if (n.hasOwnProperty(h) && ((l = n[h]), l != null))
              switch (h) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(N(137, e));
                default:
                  lt(t, e, h, l, n, null);
              }
          return;
        default:
          if ($r(e)) {
            for (r in n)
              n.hasOwnProperty(r) &&
                ((l = n[r]), l !== void 0 && Rr(t, e, r, l, n, void 0));
            return;
          }
      }
      for (o in n)
        n.hasOwnProperty(o) &&
          ((l = n[o]), l != null && lt(t, e, o, l, n, null));
    }
    var Kv = {};
    function Jv(t, e, n, l) {
      switch (e) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "input":
          var a = null,
            i = null,
            u = null,
            o = null,
            f = null,
            h = null,
            r = null;
          for (g in n) {
            var s = n[g];
            if (n.hasOwnProperty(g) && s != null)
              switch (g) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  f = s;
                default:
                  l.hasOwnProperty(g) || lt(t, e, g, null, l, s);
              }
          }
          for (var m in l) {
            var g = l[m];
            if (((s = n[m]), l.hasOwnProperty(m) && (g != null || s != null)))
              switch (m) {
                case "type":
                  (g !== s && (J = !0), (i = g));
                  break;
                case "name":
                  (g !== s && (J = !0), (a = g));
                  break;
                case "checked":
                  (g !== s && (J = !0), (h = g));
                  break;
                case "defaultChecked":
                  (g !== s && (J = !0), (r = g));
                  break;
                case "value":
                  (g !== s && (J = !0), (u = g));
                  break;
                case "defaultValue":
                  (g !== s && (J = !0), (o = g));
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (g != null) throw Error(N(137, e));
                  break;
                default:
                  g !== s && lt(t, e, m, g, l, s);
              }
          }
          Zc(t, u, o, f, h, r, i, a);
          return;
        case "select":
          g = u = o = m = null;
          for (i in n)
            if (((f = n[i]), n.hasOwnProperty(i) && f != null))
              switch (i) {
                case "value":
                  break;
                case "multiple":
                  g = f;
                default:
                  l.hasOwnProperty(i) || lt(t, e, i, null, l, f);
              }
          for (a in l)
            if (
              ((i = l[a]),
              (f = n[a]),
              l.hasOwnProperty(a) && (i != null || f != null))
            )
              switch (a) {
                case "value":
                  (i !== f && (J = !0), (m = i));
                  break;
                case "defaultValue":
                  (i !== f && (J = !0), (o = i));
                  break;
                case "multiple":
                  (i !== f && (J = !0), (u = i));
                default:
                  i !== f && lt(t, e, a, i, l, f);
              }
          ((e = o),
            (n = u),
            (l = g),
            m != null
              ? la(t, !!n, m, !1)
              : !!l != !!n &&
                (e != null ? la(t, !!n, e, !0) : la(t, !!n, n ? [] : "", !1)));
          return;
        case "textarea":
          g = m = null;
          for (o in n)
            if (
              ((a = n[o]),
              n.hasOwnProperty(o) && a != null && !l.hasOwnProperty(o))
            )
              switch (o) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  lt(t, e, o, null, l, a);
              }
          for (u in l)
            if (
              ((a = l[u]),
              (i = n[u]),
              l.hasOwnProperty(u) && (a != null || i != null))
            )
              switch (u) {
                case "value":
                  (a !== i && (J = !0), (m = a));
                  break;
                case "defaultValue":
                  (a !== i && (J = !0), (g = a));
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (a != null) throw Error(N(91));
                  break;
                default:
                  a !== i && lt(t, e, u, a, l, i);
              }
          Km(t, m, g);
          return;
        case "option":
          for (var S in n)
            ((m = n[S]),
              n.hasOwnProperty(S) &&
                m != null &&
                !l.hasOwnProperty(S) &&
                (S === "selected"
                  ? (t.selected = !1)
                  : lt(t, e, S, null, l, m)));
          for (f in l)
            ((m = l[f]),
              (g = n[f]),
              l.hasOwnProperty(f) &&
                m !== g &&
                (m != null || g != null) &&
                (f === "selected"
                  ? (m !== g && (J = !0),
                    (t.selected =
                      m && typeof m != "function" && typeof m != "symbol"))
                  : lt(t, e, f, m, l, g)));
          return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
          for (var T in n)
            ((m = n[T]),
              n.hasOwnProperty(T) &&
                m != null &&
                !l.hasOwnProperty(T) &&
                lt(t, e, T, null, l, m));
          for (h in l)
            if (
              ((m = l[h]),
              (g = n[h]),
              l.hasOwnProperty(h) && m !== g && (m != null || g != null))
            )
              switch (h) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (m != null) throw Error(N(137, e));
                  break;
                default:
                  lt(t, e, h, m, l, g);
              }
          return;
        default:
          if ($r(e)) {
            for (var C in n)
              ((m = n[C]),
                n.hasOwnProperty(C) &&
                  m !== void 0 &&
                  !l.hasOwnProperty(C) &&
                  Rr(t, e, C, void 0, l, m));
            for (r in l)
              ((m = l[r]),
                (g = n[r]),
                !l.hasOwnProperty(r) ||
                  m === g ||
                  (m === void 0 && g === void 0) ||
                  Rr(t, e, r, m, l, g));
            return;
          }
      }
      for (var v in n)
        ((m = n[v]),
          n.hasOwnProperty(v) &&
            m != null &&
            !l.hasOwnProperty(v) &&
            lt(t, e, v, null, l, m));
      for (s in l)
        ((m = l[s]),
          (g = n[s]),
          !l.hasOwnProperty(s) ||
            m === g ||
            (m == null && g == null) ||
            lt(t, e, s, m, l, g));
    }
    function em(t) {
      switch (t) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return !0;
        default:
          return !1;
      }
    }
    function $v() {
      if (typeof performance.getEntriesByType == "function") {
        for (
          var t = 0, e = 0, n = performance.getEntriesByType("resource"), l = 0;
          l < n.length;
          l++
        ) {
          var a = n[l],
            i = a.transferSize,
            u = a.initiatorType,
            o = a.duration;
          if (i && o && em(u)) {
            for (u = 0, o = a.responseEnd, l += 1; l < n.length; l++) {
              var f = n[l],
                h = f.startTime;
              if (h > o) break;
              var r = f.transferSize,
                s = f.initiatorType;
              r &&
                em(s) &&
                ((f = f.responseEnd),
                (u += r * (f < o ? 1 : (o - h) / (f - h))));
            }
            if ((--l, (e += (8 * (i + u)) / (a.duration / 1e3)), t++, 10 < t))
              break;
          }
        }
        if (0 < t) return e / t / 1e6;
      }
      return navigator.connection &&
        ((t = navigator.connection.downlink), typeof t == "number")
        ? t
        : 5;
    }
    var Ur = null,
      Hr = null;
    function xi(t) {
      return t.nodeType === 9 ? t : t.ownerDocument;
    }
    function nm(t) {
      switch (t) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function Pp(t, e) {
      if (t === 0)
        switch (e) {
          case "svg":
            return 1;
          case "math":
            return 2;
          default:
            return 0;
        }
      return t === 1 && e === "foreignObject" ? 0 : t;
    }
    function t1(t, e, n, l) {
      return (
        (n = xi(n).createElement(t)),
        (n[Rt] = l),
        (n[ue] = e),
        Bt(n, t, e),
        Ct(n),
        n
      );
    }
    function qr(t, e) {
      return (
        t === "textarea" ||
        t === "noscript" ||
        typeof e.children == "string" ||
        typeof e.children == "number" ||
        typeof e.children == "bigint" ||
        (typeof e.dangerouslySetInnerHTML == "object" &&
          e.dangerouslySetInnerHTML !== null &&
          e.dangerouslySetInnerHTML.__html != null)
      );
    }
    var Cc = null;
    function Fv() {
      var t = window.event;
      return t && t.type === "popstate"
        ? t === Cc
          ? !1
          : ((Cc = t), !0)
        : ((Cc = null), !1);
    }
    var Hs = typeof setTimeout == "function" ? setTimeout : void 0,
      Wv = typeof clearTimeout == "function" ? clearTimeout : void 0,
      lm = typeof Promise == "function" ? Promise : void 0,
      am =
        typeof requestAnimationFrame == "function" ? requestAnimationFrame : Hs,
      Iv =
        typeof queueMicrotask == "function"
          ? queueMicrotask
          : typeof lm < "u"
            ? function (t) {
                return lm.resolve(null).then(t).catch(Pv);
              }
            : Hs;
    function Pv(t) {
      setTimeout(function () {
        throw t;
      });
    }
    function el(t) {
      return t === "head";
    }
    function im(t, e) {
      var n = e,
        l = 0;
      do {
        var a = n.nextSibling;
        if ((t.removeChild(n), a && a.nodeType === 8))
          if (((n = a.data), n === "/$" || n === "/&")) {
            if (l === 0) {
              (t.removeChild(a), Ea(e));
              return;
            }
            l--;
          } else if (
            n === "$" ||
            n === "$?" ||
            n === "$~" ||
            n === "$!" ||
            n === "&"
          )
            l++;
          else if (n === "html") Dc(t.ownerDocument.documentElement);
          else if (n === "head") {
            ((n = t.ownerDocument.head), Dc(n));
            for (var i = n.firstChild; i; ) {
              var u = i.nextSibling,
                o = i.nodeName;
              (i[Oi] ||
                o === "SCRIPT" ||
                o === "STYLE" ||
                (o === "LINK" && i.rel.toLowerCase() === "stylesheet") ||
                n.removeChild(i),
                (i = u));
            }
          } else n === "body" && Dc(t.ownerDocument.body);
        n = a;
      } while (n);
      Ea(e);
    }
    function um(t, e) {
      var n = t;
      t = 0;
      do {
        var l = n.nextSibling;
        if (
          (n.nodeType === 1
            ? e
              ? ((n._stashedDisplay = n.style.display),
                (n.style.display = "none"))
              : ((n.style.display = n._stashedDisplay || ""),
                n.getAttribute("style") === "" && n.removeAttribute("style"))
            : n.nodeType === 3 &&
              (e
                ? ((n._stashedText = n.nodeValue), (n.nodeValue = ""))
                : (n.nodeValue = n._stashedText || "")),
          l && l.nodeType === 8)
        )
          if (((n = l.data), n === "/$")) {
            if (t === 0) break;
            t--;
          } else (n !== "$" && n !== "$?" && n !== "$~" && n !== "$!") || t++;
        n = l;
      } while (n);
    }
    function e1(t, e, n) {
      if (
        ((e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e),
        (t.style.viewTransitionName = e),
        n != null && (t.style.viewTransitionClass = n),
        (n = getComputedStyle(t)),
        n.display === "inline")
      ) {
        if (((e = t.getClientRects()), e.length === 1)) var l = 1;
        else
          for (var a = (l = 0); a < e.length; a++) {
            var i = e[a];
            0 < i.width && 0 < i.height && l++;
          }
        l === 1 &&
          ((t = t.style),
          (t.display = e.length === 1 ? "inline-block" : "block"),
          (t.marginTop = "-" + n.paddingTop),
          (t.marginBottom = "-" + n.paddingBottom));
      }
    }
    function n1(t, e) {
      ((t = t.style), (e = e.style));
      var n =
        e != null
          ? e.hasOwnProperty("viewTransitionName")
            ? e.viewTransitionName
            : e.hasOwnProperty("view-transition-name")
              ? e["view-transition-name"]
              : null
          : null;
      ((t.viewTransitionName =
        n == null || typeof n == "boolean" ? "" : ("" + n).trim()),
        (n =
          e != null
            ? e.hasOwnProperty("viewTransitionClass")
              ? e.viewTransitionClass
              : e.hasOwnProperty("view-transition-class")
                ? e["view-transition-class"]
                : null
            : null),
        (t.viewTransitionClass =
          n == null || typeof n == "boolean" ? "" : ("" + n).trim()),
        t.display === "inline-block" &&
          (e == null
            ? (t.display = t.margin = "")
            : ((n = e.display),
              (t.display = n == null || typeof n == "boolean" ? "" : n),
              (n = e.margin),
              n != null
                ? (t.margin = n)
                : ((n = e.hasOwnProperty("marginTop")
                    ? e.marginTop
                    : e["margin-top"]),
                  (t.marginTop = n == null || typeof n == "boolean" ? "" : n),
                  (e = e.hasOwnProperty("marginBottom")
                    ? e.marginBottom
                    : e["margin-bottom"]),
                  (t.marginBottom =
                    e == null || typeof e == "boolean" ? "" : e)))));
    }
    function l1(t, e, n) {
      return (
        (n = n.ownerDocument.defaultView),
        {
          rect: t,
          abs: e.position === "absolute" || e.position === "fixed",
          clip:
            e.clipPath !== "none" ||
            e.overflow !== "visible" ||
            e.filter !== "none" ||
            e.mask !== "none" ||
            e.mask !== "none" ||
            e.borderRadius !== "0px",
          view:
            0 <= t.bottom &&
            0 <= t.right &&
            t.top <= n.innerHeight &&
            t.left <= n.innerWidth,
        }
      );
    }
    function Br(t) {
      var e = t.getBoundingClientRect(),
        n = getComputedStyle(t);
      return l1(e, n, t);
    }
    function tb(t) {
      var e = t.getBoundingClientRect();
      e = new DOMRect(e.x + 2e4, e.y + 2e4, e.width, e.height);
      var n = getComputedStyle(t);
      return l1(e, n, t);
    }
    function eb(t) {
      return t.documentElement.clientHeight;
    }
    function nb(t) {
      (this.addEventListener("load", t), this.addEventListener("error", t));
    }
    function lb(t, e, n, l, a, i, u, o, f) {
      var h = e.nodeType === 9 ? e : e.ownerDocument;
      try {
        var r = h.startViewTransition({
          update: function () {
            var m = h.defaultView,
              g = m.navigation && m.navigation.transition,
              S = h.fonts.status;
            l();
            var T = [];
            if (
              (S === "loaded" &&
                (eb(h), h.fonts.status === "loading" && T.push(h.fonts.ready)),
              (S = T.length),
              t !== null)
            )
              for (var C = t.suspenseyImages, v = 0, c = 0; c < C.length; c++) {
                var p = C[c];
                if (!p.complete) {
                  var b = p.getBoundingClientRect();
                  if (
                    0 < b.bottom &&
                    0 < b.right &&
                    b.top < m.innerHeight &&
                    b.left < m.innerWidth
                  ) {
                    if (((v += h1(p)), v > Hu)) {
                      T.length = S;
                      break;
                    }
                    ((p = new Promise(nb.bind(p))), T.push(p));
                  }
                }
              }
            if (0 < T.length)
              return (
                (m = Promise.race([
                  Promise.all(T),
                  new Promise(function (z) {
                    return setTimeout(z, 500);
                  }),
                ]).then(a, a)),
                (g ? Promise.allSettled([g.finished, m]) : m).then(i, i)
              );
            if ((a(), g)) return g.finished.then(i, i);
            i();
          },
          types: n,
        });
        h.__reactViewTransition = r;
        var s = [];
        return (
          r.ready.then(
            function () {
              for (
                var m = h.documentElement.getAnimations({ subtree: !0 }), g = 0;
                g < m.length;
                g++
              ) {
                var S = m[g],
                  T = S.effect,
                  C = T.pseudoElement;
                if (C != null && C.startsWith("::view-transition")) {
                  (s.push(S), (S = T.getKeyframes()));
                  for (var v = (C = void 0), c = !0, p = 0; p < S.length; p++) {
                    var b = S[p],
                      z = b.width;
                    if (C === void 0) C = z;
                    else if (C !== z) {
                      c = !1;
                      break;
                    }
                    if (((z = b.height), v === void 0)) v = z;
                    else if (v !== z) {
                      c = !1;
                      break;
                    }
                    (delete b.width,
                      delete b.height,
                      b.transform === "none" && delete b.transform);
                  }
                  c &&
                    C !== void 0 &&
                    v !== void 0 &&
                    (T.setKeyframes(S),
                    (c = getComputedStyle(T.target, T.pseudoElement)),
                    c.width !== C || c.height !== v) &&
                    ((c = S[0]),
                    (c.width = C),
                    (c.height = v),
                    (c = S[S.length - 1]),
                    (c.width = C),
                    (c.height = v),
                    T.setKeyframes(S));
                }
              }
              u();
            },
            function (m) {
              h.__reactViewTransition === r && (h.__reactViewTransition = null);
              try {
                (typeof m == "object" &&
                  m !== null &&
                  m.name === "InvalidStateError" &&
                  (m.message ===
                    "View transition was skipped because document visibility state is hidden." ||
                    m.message ===
                      "Skipping view transition because document visibility state has become hidden." ||
                    m.message ===
                      "Skipping view transition because viewport size changed." ||
                    m.message ===
                      "Transition was aborted because of invalid state") &&
                  (m = null),
                  m !== null && f(m));
              } finally {
                (l(), a(), u());
              }
            },
          ),
          r.finished.finally(function () {
            for (var m = 0; m < s.length; m++) s[m].cancel();
            (h.__reactViewTransition === r && (h.__reactViewTransition = null),
              o());
          }),
          r
        );
      } catch {
        return (l(), a(), u(), null);
      }
    }
    function dl(t, e) {
      ((this._scope = document.documentElement),
        (this._selector = "::view-transition-" + t + "(" + e + ")"));
    }
    dl.prototype.animate = function (t, e) {
      return (
        (e = typeof e == "number" ? { duration: e } : ot({}, e)),
        (e.pseudoElement = this._selector),
        this._scope.animate(t, e)
      );
    };
    dl.prototype.getAnimations = function () {
      for (
        var t = this._scope,
          e = this._selector,
          n = t.getAnimations({ subtree: !0 }),
          l = [],
          a = 0;
        a < n.length;
        a++
      ) {
        var i = n[a].effect;
        i !== null && i.target === t && i.pseudoElement === e && l.push(n[a]);
      }
      return l;
    };
    dl.prototype.getComputedStyle = function () {
      return getComputedStyle(this._scope, this._selector);
    };
    function a1(t) {
      return {
        name: t,
        group: new dl("group", t),
        imagePair: new dl("image-pair", t),
        old: new dl("old", t),
        new: new dl("new", t),
      };
    }
    function ve(t) {
      ((this._fragmentFiber = t),
        (this._observers = this._eventListeners = null));
    }
    ve.prototype.addEventListener = function (t, e, n) {
      var l = null,
        a = null;
      if (
        !(
          n != null &&
          typeof n != "boolean" &&
          ((l = n.signal || null), l !== null && l.aborted)
        )
      ) {
        this._eventListeners === null && (this._eventListeners = []);
        var i = this._eventListeners;
        if (i1(i, t, e, n) === -1) {
          var u = this,
            o = e;
          (n != null &&
            typeof n != "boolean" &&
            n.once === !0 &&
            (o = function (f) {
              (u.removeEventListener(t, e, n),
                typeof e == "function" ? e.call(this, f) : e.handleEvent(f));
            }),
            l !== null &&
              ((a = u.removeEventListener.bind(u, t, e, n)),
              l.addEventListener("abort", a, { once: !0 }),
              (a = l.removeEventListener.bind(l, "abort", a))),
            (l = xa(n)),
            i.push({
              type: t,
              listener: e,
              optionsOrUseCapture: n,
              attachedListener: o,
              cleanup: a,
            }),
            ie(this._fragmentFiber.child, !1, ab, t, o, l));
        }
        this._eventListeners = i;
      }
    };
    function ab(t, e, n, l) {
      return (Nt(t).addEventListener(e, n, l), !1);
    }
    ve.prototype.removeEventListener = function (t, e, n) {
      var l = this._eventListeners;
      if (l !== null && ((e = i1(l, t, e, n)), e !== -1)) {
        var a = l[e];
        n = a.attachedListener;
        var i = a.cleanup;
        ((a = xa(a.optionsOrUseCapture)),
          ie(this._fragmentFiber.child, !1, ib, t, n, a),
          l.splice(e, 1),
          i !== null && i());
      }
    };
    function ib(t, e, n, l) {
      return (Nt(t).removeEventListener(e, n, l), !1);
    }
    function xa(t) {
      return t != null &&
        typeof t != "boolean" &&
        (t.once === !0 || t.signal instanceof AbortSignal)
        ? { capture: t.capture, passive: t.passive }
        : t;
    }
    function om(t) {
      return t == null
        ? "c=0"
        : typeof t == "boolean"
          ? "c=" + (t ? "1" : "0")
          : "c=" + (t.capture ? "1" : "0");
    }
    function i1(t, e, n, l) {
      if (t.length === 0) return -1;
      l = om(l);
      for (var a = 0; a < t.length; a++) {
        var i = t[a];
        if (i.type === e && i.listener === n && om(i.optionsOrUseCapture) === l)
          return a;
      }
      return -1;
    }
    ve.prototype.dispatchEvent = function (t) {
      var e = Nl(this._fragmentFiber);
      if (e === null) return !0;
      e = Nt(e);
      var n = this._eventListeners;
      if ((n !== null && 0 < n.length) || !t.bubbles) {
        var l =
          e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
        if (n)
          for (var a = 0; a < n.length; a++) {
            var i = n[a];
            l.addEventListener(
              i.type,
              i.attachedListener,
              xa(i.optionsOrUseCapture),
            );
          }
        if ((e.appendChild(l), (t = l.dispatchEvent(t)), n))
          for (a = 0; a < n.length; a++)
            ((i = n[a]),
              l.removeEventListener(
                i.type,
                i.attachedListener,
                xa(i.optionsOrUseCapture),
              ));
        return (e.removeChild(l), t);
      }
      return e.dispatchEvent(t);
    };
    ve.prototype.focus = function (t) {
      ie(this._fragmentFiber.child, !0, u1, t, void 0, void 0);
    };
    function u1(t, e) {
      return t.tag === 6 ? !1 : ((t = Nt(t)), vb(t, e));
    }
    ve.prototype.focusLast = function (t) {
      var e = [];
      ie(this._fragmentFiber.child, !0, qs, e, void 0, void 0);
      for (var n = e.length - 1; 0 <= n && !u1(e[n], t); n--);
    };
    function qs(t, e) {
      return (e.push(t), !1);
    }
    ve.prototype.blur = function () {
      var t = Nl(this._fragmentFiber);
      t !== null &&
        ((t = Nt(t)),
        (t = xi(t).activeElement),
        t !== null && ie(this._fragmentFiber.child, !1, ub, t, void 0, void 0));
    };
    function ub(t, e) {
      return t.tag === 6
        ? !1
        : ((t = Nt(t)), t === e || t.contains(e) ? (e.blur(), !0) : !1);
    }
    ve.prototype.observeUsing = function (t) {
      (this._observers === null && (this._observers = new Set()),
        this._observers.add(t),
        ie(this._fragmentFiber.child, !1, ob, t, void 0, void 0));
    };
    function ob(t, e) {
      return (t.tag === 6 || ((t = Nt(t)), e.observe(t)), !1);
    }
    ve.prototype.unobserveUsing = function (t) {
      var e = this._observers;
      if (e !== null && e.has(t)) {
        (e.delete(t), ie(this._fragmentFiber.child, !1, cb, t, void 0, void 0));
        for (var n = (e = 0); n < _e.length; n++) {
          var l = _e[n];
          l.fragmentInstance === this && l.observer === t
            ? t.unobserve(l.instance)
            : (_e[e++] = l);
        }
        _e.length = e;
      }
    };
    function cb(t, e) {
      return (t.tag === 6 || ((t = Nt(t)), e.unobserve(t)), !1);
    }
    var _e = [],
      _c = !1;
    function rb(t, e, n) {
      (_e.push({ fragmentInstance: t, observer: e, instance: n }),
        _c ||
          ((_c = !0),
          bb(function () {
            _c = !1;
            var l = _e;
            _e = [];
            for (var a = 0; a < l.length; a++) {
              var i = l[a];
              i.observer.unobserve(i.instance);
            }
          })));
    }
    ve.prototype.getClientRects = function () {
      var t = [];
      return (ie(this._fragmentFiber.child, !1, sb, t, void 0, void 0), t);
    };
    function sb(t, e) {
      if (t.tag === 6) {
        t = t.stateNode;
        var n = t.ownerDocument.createRange();
        (n.selectNodeContents(t), e.push.apply(e, n.getClientRects()));
      } else ((t = Nt(t)), e.push.apply(e, t.getClientRects()));
      return !1;
    }
    ve.prototype.getRootNode = function (t) {
      var e = Nl(this._fragmentFiber);
      return e === null ? this : Nt(e).getRootNode(t);
    };
    ve.prototype.compareDocumentPosition = function (t) {
      var e = Nl(this._fragmentFiber);
      if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      var n = [];
      ie(this._fragmentFiber.child, !1, qs, n, void 0, void 0);
      var l = Nt(e);
      if (n.length === 0) {
        if (((n = l), Gf(this._fragmentFiber))) {
          t: {
            for (e = this._fragmentFiber.return; e !== null; ) {
              if (e.tag === 4) {
                e = e.stateNode.containerInfo;
                break t;
              }
              if (e.tag === 3 || e.tag === 5 || e.tag === 27) break;
              e = e.return;
            }
            e = null;
          }
          e != null && (n = e);
        }
        e = this._fragmentFiber;
        var a = (l = n.compareDocumentPosition(t));
        return (
          n === t
            ? (a = Node.DOCUMENT_POSITION_CONTAINS)
            : l & Node.DOCUMENT_POSITION_CONTAINED_BY &&
              ((n = Am(e)[1]),
              n === null
                ? (a = Node.DOCUMENT_POSITION_PRECEDING)
                : ((t = Nt(n).compareDocumentPosition(t)),
                  (a =
                    t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING
                      ? Node.DOCUMENT_POSITION_FOLLOWING
                      : Node.DOCUMENT_POSITION_PRECEDING))),
          (a |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
        );
      }
      ((e = Nt(n[0])), (a = Nt(n[n.length - 1])));
      var i = Gf(this._fragmentFiber) ? e.parentElement : l;
      if (i == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      ((l = i.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY),
        (i =
          i.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY));
      var u = e.compareDocumentPosition(t),
        o = a.compareDocumentPosition(t),
        f =
          u & Node.DOCUMENT_POSITION_CONTAINED_BY ||
          o & Node.DOCUMENT_POSITION_CONTAINED_BY;
      return (
        (o =
          l &&
          i &&
          u & Node.DOCUMENT_POSITION_FOLLOWING &&
          o & Node.DOCUMENT_POSITION_PRECEDING),
        (e =
          (l && e === t) || (i && a === t) || f || o
            ? Node.DOCUMENT_POSITION_CONTAINED_BY
            : (!l && e === t) || (!i && a === t)
              ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
              : u),
        e & Node.DOCUMENT_POSITION_DISCONNECTED ||
        e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
        fb(e, this._fragmentFiber, n[0], n[n.length - 1], t)
          ? e
          : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
      );
    };
    function fb(t, e, n, l, a) {
      var i = fl(a);
      if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        if ((n = !!i))
          t: {
            for (; i !== null; ) {
              if (i.tag === 7 && (i === e || i.alternate === e)) {
                n = !0;
                break t;
              }
              i = i.return;
            }
            n = !1;
          }
        return n;
      }
      if (t & Node.DOCUMENT_POSITION_CONTAINS) {
        if (i === null)
          return (
            (i = a.ownerDocument),
            a === i || a === i.documentElement || a === i.body
          );
        t: {
          for (i = e, e = Nl(e); i !== null; ) {
            if (
              !(
                (i.tag !== 5 && i.tag !== 3 && i.tag !== 27) ||
                (i !== e && i.alternate !== e)
              )
            ) {
              i = !0;
              break t;
            }
            i = i.return;
          }
          i = !1;
        }
        return i;
      }
      return t & Node.DOCUMENT_POSITION_PRECEDING
        ? ((e = !!i) &&
            !(e = i === n) &&
            ((e = Uc(n, i, Lf)),
            e === null
              ? (e = !1)
              : (ie(e, !0, Lh, i, n), (i = Ql), (Ql = null), (e = i !== null))),
          e)
        : t & Node.DOCUMENT_POSITION_FOLLOWING
          ? ((e = !!i) &&
              !(e = i === l) &&
              ((e = Uc(l, i, Lf)),
              e === null
                ? (e = !1)
                : (ie(e, !0, Vh, i, l),
                  (i = Ql),
                  (Rc = Ql = null),
                  (e = i !== null))),
            e)
          : !1;
    }
    function cm(t, e) {
      var n = t.ownerDocument.createRange();
      (n.selectNodeContents(t),
        (t = n.getBoundingClientRect()),
        window.scrollTo(
          window.scrollX + t.left,
          e
            ? window.scrollY + t.top
            : window.scrollY + t.bottom - window.innerHeight,
        ));
    }
    ve.prototype.scrollIntoView = function (t) {
      if (typeof t == "object") throw Error(N(566));
      var e = [];
      ie(this._fragmentFiber.child, !1, qs, e, void 0, void 0);
      var n = t !== !1;
      if (e.length === 0) {
        var l = Am(this._fragmentFiber);
        if (
          ((l = n ? l[1] || l[0] || Nl(this._fragmentFiber) : l[0] || l[1]),
          l === null)
        )
          return;
        if (l.tag === 6) {
          ((t = Nt(l)), cm(t, n));
          return;
        }
        if (((l = Nt(l)), l.nodeType !== 9)) {
          if (l.nodeType === 11) {
            ((n = "host" in l ? l.host : null),
              n !== null && n.scrollIntoView(t));
            return;
          }
          l.scrollIntoView(t);
        }
      }
      for (l = n ? e.length - 1 : 0; l !== (n ? -1 : e.length); ) {
        var a = e[l];
        (a.tag === 6 ? ((a = Nt(a)), cm(a, n)) : Nt(a).scrollIntoView(t),
          (l += n ? -1 : 1));
      }
    };
    function db(t, e) {
      return ((t = Nt(t)), o1(t, e), !1);
    }
    function o1(t, e) {
      (t.reactFragments == null && (t.reactFragments = new Set()),
        t.reactFragments.add(e));
    }
    function c1(t, e) {
      var n = e._eventListeners;
      if (n !== null)
        for (var l = 0; l < n.length; l++) {
          var a = n[l];
          t.addEventListener(
            a.type,
            a.attachedListener,
            xa(a.optionsOrUseCapture),
          );
        }
      t.nodeType !== 3 &&
        ((n = e._observers),
        n !== null &&
          n.forEach(function (i) {
            for (var u = 0, o = 0; o < _e.length; o++) {
              var f = _e[o];
              (f.fragmentInstance !== e ||
                f.observer !== i ||
                f.instance !== t) &&
                (_e[u++] = f);
            }
            ((_e.length = u), i.observe(t));
          }),
        o1(t, e));
    }
    function mb(t, e) {
      var n = e._eventListeners;
      if (n !== null)
        for (var l = 0; l < n.length; l++) {
          var a = n[l];
          t.removeEventListener(
            a.type,
            a.attachedListener,
            xa(a.optionsOrUseCapture),
          );
        }
      t.nodeType !== 3 &&
        ((n = e._observers),
        n !== null &&
          n.forEach(function (i) {
            typeof i.rootMargin == "string" ? rb(e, i, t) : i.unobserve(t);
          }),
        t.reactFragments != null && t.reactFragments.delete(e));
    }
    function Yr(t) {
      var e = t.firstChild;
      for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
        var n = e;
        switch (((e = e.nextSibling), n.nodeName)) {
          case "HTML":
          case "HEAD":
          case "BODY":
            (Yr(n), ho(n));
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (n.rel.toLowerCase() === "stylesheet") continue;
        }
        t.removeChild(n);
      }
    }
    function pb(t, e, n, l) {
      for (; t.nodeType === 1; ) {
        var a = n;
        if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
          if (!l && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
        } else if (l) {
          if (!t[Oi])
            switch (e) {
              case "meta":
                if (!t.hasAttribute("itemprop")) break;
                return t;
              case "link":
                if (
                  ((i = t.getAttribute("rel")),
                  i === "stylesheet" && t.hasAttribute("data-precedence"))
                )
                  break;
                if (
                  i !== a.rel ||
                  t.getAttribute("href") !==
                    (a.href == null || a.href === "" ? null : a.href) ||
                  t.getAttribute("crossorigin") !==
                    (a.crossOrigin == null ? null : a.crossOrigin) ||
                  t.getAttribute("title") !== (a.title == null ? null : a.title)
                )
                  break;
                return t;
              case "style":
                if (t.hasAttribute("data-precedence")) break;
                return t;
              case "script":
                if (
                  ((i = t.getAttribute("src")),
                  (i !== (a.src == null ? null : a.src) ||
                    t.getAttribute("type") !==
                      (a.type == null ? null : a.type) ||
                    t.getAttribute("crossorigin") !==
                      (a.crossOrigin == null ? null : a.crossOrigin)) &&
                    i &&
                    t.hasAttribute("async") &&
                    !t.hasAttribute("itemprop"))
                )
                  break;
                return t;
              default:
                return t;
            }
        } else if (e === "input" && t.type === "hidden") {
          var i = a.name == null ? null : "" + a.name;
          if (a.type === "hidden" && t.getAttribute("name") === i) return t;
        } else return t;
        if (((t = Ne(t.nextSibling)), t === null)) break;
      }
      return null;
    }
    function hb(t, e, n) {
      if (e === "") return null;
      for (; t.nodeType !== 3; )
        if (
          ((t.nodeType !== 1 ||
            t.nodeName !== "INPUT" ||
            t.type !== "hidden") &&
            !n) ||
          ((t = Ne(t.nextSibling)), t === null)
        )
          return null;
      return t;
    }
    function r1(t, e) {
      for (; t.nodeType !== 8; )
        if (
          ((t.nodeType !== 1 ||
            t.nodeName !== "INPUT" ||
            t.type !== "hidden") &&
            !e) ||
          ((t = Ne(t.nextSibling)), t === null)
        )
          return null;
      return t;
    }
    function jr(t) {
      return t.data === "$?" || t.data === "$~";
    }
    function Bs(t) {
      return (
        t.data === "$!" ||
        (t.data === "$?" && t.ownerDocument.readyState !== "loading")
      );
    }
    function gb(t, e) {
      var n = t.ownerDocument;
      if (t.data === "$~") t._reactRetry = e;
      else if (t.data !== "$?" || n.readyState !== "loading") e();
      else {
        var l = function () {
          (e(), n.removeEventListener("DOMContentLoaded", l));
        };
        (n.addEventListener("DOMContentLoaded", l), (t._reactRetry = l));
      }
    }
    function Ne(t) {
      for (; t != null; t = t.nextSibling) {
        var e = t.nodeType;
        if (e === 1 || e === 3) break;
        if (e === 8) {
          if (
            ((e = t.data),
            e === "$" ||
              e === "$!" ||
              e === "$?" ||
              e === "$~" ||
              e === "&" ||
              e === "F!" ||
              e === "F")
          )
            break;
          if (e === "/$" || e === "/&") return null;
        }
      }
      return t;
    }
    var Gr = null;
    function rm(t) {
      t = t.nextSibling;
      for (var e = 0; t; ) {
        if (t.nodeType === 8) {
          var n = t.data;
          if (n === "/$" || n === "/&") {
            if (e === 0) return Ne(t.nextSibling);
            e--;
          } else
            (n !== "$" &&
              n !== "$!" &&
              n !== "$?" &&
              n !== "$~" &&
              n !== "&") ||
              e++;
        }
        t = t.nextSibling;
      }
      return null;
    }
    function sm(t) {
      t = t.previousSibling;
      for (var e = 0; t; ) {
        if (t.nodeType === 8) {
          var n = t.data;
          if (
            n === "$" ||
            n === "$!" ||
            n === "$?" ||
            n === "$~" ||
            n === "&"
          ) {
            if (e === 0) return t;
            e--;
          } else (n !== "/$" && n !== "/&") || e++;
        }
        t = t.previousSibling;
      }
      return null;
    }
    function vb(t, e) {
      function n() {
        l = !0;
      }
      if (t.ownerDocument.activeElement === t) return !0;
      var l = !1;
      try {
        (t.ownerDocument.addEventListener("focus", n, !0),
          (t.focus || HTMLElement.prototype.focus).call(t, e));
      } finally {
        t.ownerDocument.removeEventListener("focus", n, !0);
      }
      return l;
    }
    function bb(t) {
      am(function () {
        am(function (e) {
          return t(e);
        });
      });
    }
    function s1(t, e, n) {
      switch (((e = xi(n)), t)) {
        case "html":
          if (((t = e.documentElement), !t)) throw Error(N(452));
          return t;
        case "head":
          if (((t = e.head), !t)) throw Error(N(453));
          return t;
        case "body":
          if (((t = e.body), !t)) throw Error(N(454));
          return t;
        default:
          throw Error(N(451));
      }
    }
    function f1(t, e, n) {
      for (var l in n) {
        var a = n[l];
        n.hasOwnProperty(l) && a != null && lt(t, e, l, null, Kv, a);
      }
      (n.dangerouslySetInnerHTML != null && (t.textContent = ""),
        t.onclick === ke && (t.onclick = null),
        ho(t));
    }
    function Dc(t) {
      for (var e = t.attributes; e.length; ) t.removeAttributeNode(e[0]);
      ho(t);
    }
    var we = new Map(),
      fm = new Set();
    function Si(t) {
      if (typeof t.getRootNode == "function") {
        var e = t.getRootNode();
        if (e.nodeType === 9 || e.nodeType === 11) return e;
      }
      return t.nodeType === 9 ? t : t.ownerDocument;
    }
    var Sn = F.d;
    F.d = { f: yb, r: xb, D: Sb, C: zb, L: Tb, m: Eb, X: Nb, S: Mb, M: wb };
    function yb() {
      var t = Sn.f(),
        e = Oo();
      return t || e;
    }
    function xb(t) {
      var e = Na(t);
      e !== null && e.tag === 5 && e.type === "form" ? $0(e) : Sn.r(t);
    }
    var Ca = typeof document > "u" ? null : document;
    function d1(t, e, n) {
      var l = Ca;
      if (l && typeof e == "string" && e) {
        var a = Te(e);
        ((a = 'link[rel="' + t + '"][href="' + a + '"]'),
          typeof n == "string" && (a += '[crossorigin="' + n + '"]'),
          fm.has(a) ||
            (fm.add(a),
            (t = { rel: t, crossOrigin: n, href: e }),
            l.querySelector(a) === null &&
              ((e = l.createElement("link")),
              Bt(e, "link", t),
              Ct(e),
              l.head.appendChild(e))));
      }
    }
    function Sb(t) {
      (Sn.D(t), d1("dns-prefetch", t, null));
    }
    function zb(t, e) {
      (Sn.C(t, e), d1("preconnect", t, e));
    }
    function Tb(t, e, n) {
      Sn.L(t, e, n);
      var l = Ca;
      if (l && t && e) {
        var a = 'link[rel="preload"][as="' + Te(e) + '"]';
        e === "image" && n && n.imageSrcSet
          ? ((a += '[imagesrcset="' + Te(n.imageSrcSet) + '"]'),
            typeof n.imageSizes == "string" &&
              (a += '[imagesizes="' + Te(n.imageSizes) + '"]'))
          : (a += '[href="' + Te(t) + '"]');
        var i = a;
        switch (e) {
          case "style":
            i = Sa(t);
            break;
          case "script":
            i = _a(t);
        }
        if (
          !(
            we.has(i) ||
            ((t = ot(
              {
                rel: "preload",
                href: e === "image" && n && n.imageSrcSet ? void 0 : t,
                as: e,
              },
              n,
            )),
            we.set(i, t),
            l.querySelector(a) !== null ||
              (e === "style" && l.querySelector(Hi(i))) ||
              (e === "script" && l.querySelector(qi(i))))
          )
        ) {
          var u = l.createElement("link");
          (Bt(u, "link", t),
            e === "style" &&
              ((u[Vu] = !0),
              (u.onload = u.onerror =
                function () {
                  Lm(u);
                })),
            Ct(u),
            l.head.appendChild(u));
        }
      }
    }
    function Eb(t, e) {
      Sn.m(t, e);
      var n = Ca;
      if (n && t) {
        var l = e && typeof e.as == "string" ? e.as : "script",
          a =
            'link[rel="modulepreload"][as="' +
            Te(l) +
            '"][href="' +
            Te(t) +
            '"]',
          i = a;
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            i = _a(t);
        }
        if (
          !we.has(i) &&
          ((t = ot({ rel: "modulepreload", href: t }, e)),
          we.set(i, t),
          n.querySelector(a) === null)
        ) {
          switch (l) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (n.querySelector(qi(i))) return;
          }
          ((l = n.createElement("link")),
            Bt(l, "link", t),
            Ct(l),
            n.head.appendChild(l));
        }
      }
    }
    function Mb(t, e, n) {
      Sn.S(t, e, n);
      var l = Ca;
      if (l && t) {
        var a = na(l).hoistableStyles,
          i = Sa(t);
        e = e || "default";
        var u = a.get(i);
        if (!u) {
          var o = { loading: 0, preload: null };
          if ((u = l.querySelector(Hi(i)))) o.loading = 5;
          else {
            ((t = ot({ rel: "stylesheet", href: t, "data-precedence": e }, n)),
              (n = we.get(i)) && Ys(t, n));
            var f = (u = l.createElement("link"));
            (Ct(f),
              Bt(f, "link", t),
              (f._p = new Promise(function (h, r) {
                ((f.onload = h), (f.onerror = r));
              })),
              f.addEventListener("load", function () {
                o.loading |= 1;
              }),
              f.addEventListener("error", function () {
                o.loading |= 2;
              }),
              (o.loading |= 4),
              Ru(u, e, l));
          }
          ((u = { type: "stylesheet", instance: u, count: 1, state: o }),
            a.set(i, u));
        }
      }
    }
    function Nb(t, e) {
      Sn.X(t, e);
      var n = Ca;
      if (n && t) {
        var l = na(n).hoistableScripts,
          a = _a(t),
          i = l.get(a);
        i ||
          ((i = n.querySelector(qi(a))),
          i ||
            ((t = ot({ src: t, async: !0 }, e)),
            (e = we.get(a)) && js(t, e),
            (i = n.createElement("script")),
            Ct(i),
            Bt(i, "link", t),
            n.head.appendChild(i)),
          (i = { type: "script", instance: i, count: 1, state: null }),
          l.set(a, i));
      }
    }
    function wb(t, e) {
      Sn.M(t, e);
      var n = Ca;
      if (n && t) {
        var l = na(n).hoistableScripts,
          a = _a(t),
          i = l.get(a);
        i ||
          ((i = n.querySelector(qi(a))),
          i ||
            ((t = ot({ src: t, async: !0, type: "module" }, e)),
            (e = we.get(a)) && js(t, e),
            (i = n.createElement("script")),
            Ct(i),
            Bt(i, "link", t),
            n.head.appendChild(i)),
          (i = { type: "script", instance: i, count: 1, state: null }),
          l.set(a, i));
      }
    }
    function dm(t, e, n, l) {
      var a = (a = jn.current) ? Si(a) : null;
      if (!a) throw Error(N(446));
      switch (t) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof n.precedence == "string" && typeof n.href == "string"
            ? ((n = Sa(n.href)),
              (e = na(a).hoistableStyles),
              (l = e.get(n)),
              l ||
                ((l = { type: "style", instance: null, count: 0, state: null }),
                e.set(n, l)),
              l)
            : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (
            n.rel === "stylesheet" &&
            typeof n.href == "string" &&
            typeof n.precedence == "string"
          ) {
            t = Sa(n.href);
            var i = na(a).hoistableStyles,
              u = i.get(t);
            if (
              (u ||
                ((a = a.ownerDocument || a),
                (u = {
                  type: "stylesheet",
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                i.set(t, u),
                (i = a.querySelector(Hi(t)))
                  ? i._p || ((u.instance = i), (u.state.loading = 5))
                  : ((i = we.get(t)),
                    i ||
                      ((i = {
                        rel: "preload",
                        as: "style",
                        href: n.href,
                        crossOrigin: n.crossOrigin,
                        integrity: n.integrity,
                        media: n.media,
                        hrefLang: n.hrefLang,
                        referrerPolicy: n.referrerPolicy,
                      }),
                      we.set(t, i)),
                    Ab(a, t, i, u.state))),
              e && l === null)
            )
              throw Error(N(528, ""));
            return u;
          }
          if (e && l !== null) throw Error(N(529, ""));
          return null;
        case "script":
          return (
            (e = n.async),
            (n = n.src),
            typeof n == "string" &&
            e &&
            typeof e != "function" &&
            typeof e != "symbol"
              ? ((n = _a(n)),
                (e = na(a).hoistableScripts),
                (l = e.get(n)),
                l ||
                  ((l = {
                    type: "script",
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  e.set(n, l)),
                l)
              : { type: "void", instance: null, count: 0, state: null }
          );
        default:
          throw Error(N(444, t));
      }
    }
    function Sa(t) {
      return 'href="' + Te(t) + '"';
    }
    function Hi(t) {
      return 'link[rel="stylesheet"][' + t + "]";
    }
    function m1(t) {
      return ot({}, t, { "data-precedence": t.precedence, precedence: null });
    }
    function Ab(t, e, n, l) {
      if ((e = t.querySelector('link[rel="preload"][as="style"][' + e + "]"))) {
        if (e[Vu] !== !0) {
          l.loading = 1;
          return;
        }
      } else
        ((e = t.createElement("link")),
          (e[Vu] = !0),
          (e.onload = e.onerror = Lm.bind(null, e)),
          Bt(e, "link", n),
          Ct(e),
          t.head.appendChild(e));
      ((l.preload = e),
        e.addEventListener("load", function () {
          return (l.loading |= 1);
        }),
        e.addEventListener("error", function () {
          return (l.loading |= 2);
        }));
    }
    function _a(t) {
      return '[src="' + Te(t) + '"]';
    }
    function qi(t) {
      return "script[async]" + t;
    }
    function mm(t, e, n) {
      if ((e.count++, e.instance === null))
        switch (e.type) {
          case "style":
            var l = t.querySelector('style[data-href~="' + Te(n.href) + '"]');
            if (l) return ((e.instance = l), Ct(l), l);
            var a = ot({}, n, {
              "data-href": n.href,
              "data-precedence": n.precedence,
              href: null,
              precedence: null,
            });
            return (
              (l = (t.ownerDocument || t).createElement("style")),
              Ct(l),
              Bt(l, "style", a),
              Ru(l, n.precedence, t),
              (e.instance = l)
            );
          case "stylesheet":
            a = Sa(n.href);
            var i = t.querySelector(Hi(a));
            if (i) return ((e.state.loading |= 4), (e.instance = i), Ct(i), i);
            ((l = m1(n)),
              (a = we.get(a)) && Ys(l, a),
              (i = (t.ownerDocument || t).createElement("link")),
              Ct(i));
            var u = i;
            return (
              (u._p = new Promise(function (o, f) {
                ((u.onload = o), (u.onerror = f));
              })),
              Bt(i, "link", l),
              (e.state.loading |= 4),
              Ru(i, n.precedence, t),
              (e.instance = i)
            );
          case "script":
            return (
              (i = _a(n.src)),
              (a = t.querySelector(qi(i)))
                ? ((e.instance = a), Ct(a), a)
                : ((l = n),
                  (a = we.get(i)) && ((l = ot({}, n)), js(l, a)),
                  (t = t.ownerDocument || t),
                  (a = t.createElement("script")),
                  Ct(a),
                  Bt(a, "link", l),
                  t.head.appendChild(a),
                  (e.instance = a))
            );
          case "void":
            return null;
          default:
            throw Error(N(443, e.type));
        }
      else
        e.type === "stylesheet" &&
          (e.state.loading & 4) === 0 &&
          ((l = e.instance), (e.state.loading |= 4), Ru(l, n.precedence, t));
      return e.instance;
    }
    function Ru(t, e, n) {
      for (
        var l = n.querySelectorAll(
            'link[rel="stylesheet"][data-precedence],style[data-precedence]',
          ),
          a = l.length ? l[l.length - 1] : null,
          i = a,
          u = 0;
        u < l.length;
        u++
      ) {
        var o = l[u];
        if (o.dataset.precedence === e) i = o;
        else if (i !== a) break;
      }
      i
        ? i.parentNode.insertBefore(t, i.nextSibling)
        : ((e = n.nodeType === 9 ? n.head : n),
          e.insertBefore(t, e.firstChild));
    }
    function Ys(t, e) {
      (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
        t.title == null && (t.title = e.title));
    }
    function js(t, e) {
      (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
        t.integrity == null && (t.integrity = e.integrity));
    }
    var Uu = null;
    function pm(t, e, n) {
      if (Uu === null) {
        var l = new Map(),
          a = (Uu = new Map());
        a.set(n, l);
      } else ((a = Uu), (l = a.get(n)), l || ((l = new Map()), a.set(n, l)));
      if (l.has(t)) return l;
      for (
        l.set(t, null), n = n.getElementsByTagName(t), a = 0;
        a < n.length;
        a++
      ) {
        var i = n[a];
        if (
          !(
            i[Oi] ||
            i[Rt] ||
            (t === "link" && i.getAttribute("rel") === "stylesheet")
          ) &&
          i.namespaceURI !== "http://www.w3.org/2000/svg"
        ) {
          var u = i.getAttribute(e) || "";
          u = t + u;
          var o = l.get(u);
          o ? o.push(i) : l.set(u, [i]);
        }
      }
      return l;
    }
    function Lr(t, e, n) {
      ((t = t.ownerDocument || t),
        t.head.insertBefore(
          n,
          e === "title" ? t.querySelector("head > title") : null,
        ));
    }
    function Ob(t, e, n) {
      if (n === 1 || e.itemProp != null) return !1;
      switch (t) {
        case "meta":
        case "title":
          return !0;
        case "style":
          if (
            typeof e.precedence != "string" ||
            typeof e.href != "string" ||
            e.href === ""
          )
            break;
          return !0;
        case "link":
          if (
            typeof e.rel != "string" ||
            typeof e.href != "string" ||
            e.href === "" ||
            e.onLoad ||
            e.onError
          )
            break;
          return e.rel === "stylesheet"
            ? ((t = e.disabled), typeof e.precedence == "string" && t == null)
            : !0;
        case "script":
          if (
            e.async &&
            typeof e.async != "function" &&
            typeof e.async != "symbol" &&
            !e.onLoad &&
            !e.onError &&
            e.src &&
            typeof e.src == "string"
          )
            return !0;
      }
      return !1;
    }
    function hm(t, e) {
      return (
        t === "img" &&
        e.src != null &&
        e.src !== "" &&
        e.onLoad == null &&
        e.loading !== "lazy"
      );
    }
    function p1(t) {
      return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
    }
    function h1(t) {
      return (
        (t.width || 100) *
        (t.height || 100) *
        (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) *
        0.25
      );
    }
    function gm(t, e) {
      typeof e.decode == "function" &&
        (t.imgCount++,
        e.complete || ((t.imgBytes += h1(e)), t.suspenseyImages.push(e)),
        (t = Db.bind(t)),
        e.decode().then(t, t));
    }
    function Cb(t, e, n, l) {
      if (
        n.type === "stylesheet" &&
        (typeof l.media != "string" || matchMedia(l.media).matches !== !1) &&
        (n.state.loading & 4) === 0
      ) {
        if (n.instance === null) {
          var a = Sa(l.href),
            i = e.querySelector(Hi(a));
          if (i) {
            ((e = i._p),
              e !== null &&
                typeof e == "object" &&
                typeof e.then == "function" &&
                (t.count++, (t = zi.bind(t)), e.then(t, t)),
              (n.state.loading |= 4),
              (n.instance = i),
              Ct(i));
            return;
          }
          ((i = e.ownerDocument || e),
            (l = m1(l)),
            (a = we.get(a)) && Ys(l, a),
            (i = i.createElement("link")),
            Ct(i));
          var u = i;
          ((u._p = new Promise(function (o, f) {
            ((u.onload = o), (u.onerror = f));
          })),
            Bt(i, "link", l),
            (n.instance = i));
        }
        (t.stylesheets === null && (t.stylesheets = new Map()),
          t.stylesheets.set(n, e),
          (e = n.state.preload) &&
            (n.state.loading & 3) === 0 &&
            (t.count++,
            (n = zi.bind(t)),
            e.addEventListener("load", n),
            e.addEventListener("error", n)));
      }
    }
    var Hu = 0;
    function _b(t, e) {
      return (
        t.stylesheets && t.count === 0 && qu(t, t.stylesheets),
        0 < t.count || 0 < t.imgCount
          ? function (n) {
              var l = setTimeout(function () {
                if ((t.stylesheets && qu(t, t.stylesheets), t.unsuspend)) {
                  var i = t.unsuspend;
                  ((t.unsuspend = null), i());
                }
              }, 6e4 + e);
              0 < t.imgBytes && Hu === 0 && (Hu = 62500 * $v());
              var a = setTimeout(
                function () {
                  if (
                    ((t.waitingForImages = !1),
                    t.count === 0 &&
                      (t.stylesheets && qu(t, t.stylesheets), t.unsuspend))
                  ) {
                    var i = t.unsuspend;
                    ((t.unsuspend = null), i());
                  }
                },
                (t.imgBytes > Hu ? 50 : 800) + e,
              );
              return (
                (t.unsuspend = n),
                function () {
                  ((t.unsuspend = null), clearTimeout(l), clearTimeout(a));
                }
              );
            }
          : null
      );
    }
    function g1(t) {
      if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
        if (t.stylesheets) qu(t, t.stylesheets);
        else if (t.unsuspend) {
          var e = t.unsuspend;
          ((t.unsuspend = null), e());
        }
      }
    }
    function zi() {
      (this.count--, g1(this));
    }
    function Db() {
      (this.imgCount--, g1(this));
    }
    var fo = null;
    function qu(t, e) {
      ((t.stylesheets = null),
        t.unsuspend !== null &&
          (t.count++,
          (fo = new Map()),
          e.forEach(Rb, t),
          (fo = null),
          zi.call(t)));
    }
    function Rb(t, e) {
      if (!(e.state.loading & 4)) {
        var n = fo.get(t);
        if (n) var l = n.get(null);
        else {
          ((n = new Map()), fo.set(t, n));
          for (
            var a = t.querySelectorAll(
                "link[data-precedence],style[data-precedence]",
              ),
              i = 0;
            i < a.length;
            i++
          ) {
            var u = a[i];
            (u.nodeName === "LINK" || u.getAttribute("media") !== "not all") &&
              (n.set(u.dataset.precedence, u), (l = u));
          }
          l && n.set(null, l);
        }
        ((a = e.instance),
          (u = a.getAttribute("data-precedence")),
          (i = n.get(u) || l),
          i === l && n.set(null, a),
          n.set(u, a),
          this.count++,
          (l = zi.bind(this)),
          a.addEventListener("load", l),
          a.addEventListener("error", l),
          i
            ? i.parentNode.insertBefore(a, i.nextSibling)
            : ((t = t.nodeType === 9 ? t.head : t),
              t.insertBefore(a, t.firstChild)),
          (e.state.loading |= 4));
      }
    }
    var za = {
      $$typeof: Ze,
      Provider: null,
      Consumer: null,
      _currentValue: ml,
      _currentValue2: ml,
      _threadCount: 0,
    };
    function Ub(t, e, n, l, a, i, u, o, f) {
      ((this.tag = 1),
        (this.containerInfo = t),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = uc(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = uc(0)),
        (this.hiddenUpdates = uc(null)),
        (this.identifierPrefix = l),
        (this.onUncaughtError = a),
        (this.onCaughtError = i),
        (this.onRecoverableError = u),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = f),
        (this.transitionTypes = null),
        (this.incompleteTransitions = new Map()));
    }
    function v1(t, e, n, l, a, i, u, o, f, h, r, s) {
      return (
        (t = new Ub(t, e, n, u, f, h, r, s, o)),
        (e = 1),
        i === !0 && (e |= 24),
        (i = le(3, null, null, e)),
        (t.current = i),
        (i.stateNode = t),
        (e = is()),
        e.refCount++,
        (t.pooledCache = e),
        e.refCount++,
        (i.memoizedState = { element: l, isDehydrated: n, cache: e }),
        cs(i),
        t
      );
    }
    function b1(t) {
      return t ? ((t = Il), t) : Il;
    }
    function y1(t, e, n, l, a, i) {
      ((a = b1(a)),
        l.context === null ? (l.context = a) : (l.pendingContext = a),
        (l = Ln(e)),
        (l.payload = { element: n }),
        (i = i === void 0 ? null : i),
        i !== null && (l.callback = i),
        (n = Vn(t, l, e)),
        n !== null && (ae(n, t, e), ti(n, t, e)));
    }
    function vm(t, e) {
      if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
        var n = t.retryLane;
        t.retryLane = n !== 0 && n < e ? n : e;
      }
    }
    function Gs(t, e) {
      (vm(t, e), (t = t.alternate) && vm(t, e));
    }
    function x1(t) {
      if (t.tag === 13 || t.tag === 31) {
        var e = Ol(t, 67108864);
        (e !== null && ae(e, t, 67108864), Gs(t, 67108864));
      }
    }
    function bm(t) {
      if (t.tag === 13 || t.tag === 31) {
        var e = he();
        e = Kr(e);
        var n = Ol(t, e);
        (n !== null && ae(n, t, e), Gs(t, e));
      }
    }
    var Ta = !0;
    function Hb(t, e, n, l) {
      var a = B.T;
      B.T = null;
      var i = F.p;
      try {
        ((F.p = 2), Ls(t, e, n, l));
      } finally {
        ((F.p = i), (B.T = a));
      }
    }
    function qb(t, e, n, l) {
      var a = B.T;
      B.T = null;
      var i = F.p;
      try {
        ((F.p = 8), Ls(t, e, n, l));
      } finally {
        ((F.p = i), (B.T = a));
      }
    }
    function Ls(t, e, n, l) {
      if (Ta) {
        var a = Vr(l);
        if (a === null) (Oc(t, e, l, mo, n), ym(t, l));
        else if (Yb(a, t, e, n, l)) l.stopPropagation();
        else if ((ym(t, l), e & 4 && -1 < Bb.indexOf(t))) {
          for (; a !== null; ) {
            var i = Na(a);
            if (i !== null)
              switch (i.tag) {
                case 3:
                  if (
                    ((i = i.stateNode), i.current.memoizedState.isDehydrated)
                  ) {
                    var u = cl(i.pendingLanes);
                    if (u !== 0) {
                      var o = i;
                      for (o.pendingLanes |= 2, o.entangledLanes |= 2; u; ) {
                        var f = 1 << (31 - pe(u));
                        ((o.entanglements[1] |= f), (u &= ~f));
                      }
                      (Pe(i), ($ & 6) === 0 && ((uo = de() + 500), Ui(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((o = Ol(i, 2)), o !== null && ae(o, i, 2), Oo(), Gs(i, 2));
              }
            if (((i = Vr(l)), i === null && Oc(t, e, l, mo, n), i === a)) break;
            a = i;
          }
          a !== null && l.stopPropagation();
        } else Oc(t, e, l, null, n);
      }
    }
    function Vr(t) {
      return ((t = Fr(t)), Vs(t));
    }
    var mo = null;
    function Vs(t) {
      if (((mo = null), (t = fl(t)), t !== null)) {
        var e = Mi(t);
        if (e === null) t = null;
        else {
          var n = e.tag;
          if (n === 13) {
            if (((t = Mm(e)), t !== null)) return t;
            t = null;
          } else if (n === 31) {
            if (((t = Nm(e)), t !== null)) return t;
            t = null;
          } else if (n === 3) {
            if (e.stateNode.current.memoizedState.isDehydrated)
              return e.tag === 3 ? e.stateNode.containerInfo : null;
            t = null;
          } else e !== t && (t = null);
        }
      }
      return ((mo = t), null);
    }
    function S1(t) {
      switch (t) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "fullscreenerror":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "resize":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 8;
        case "message":
          switch (Wh()) {
            case Dm:
              return 2;
            case Rm:
              return 8;
            case Lu:
            case Ih:
              return 32;
            case Um:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Xr = !1,
      kn = null,
      Kn = null,
      Jn = null,
      Ti = new Map(),
      Ei = new Map(),
      Dn = [],
      Bb =
        "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
          " ",
        );
    function ym(t, e) {
      switch (t) {
        case "focusin":
        case "focusout":
          kn = null;
          break;
        case "dragenter":
        case "dragleave":
          Kn = null;
          break;
        case "mouseover":
        case "mouseout":
          Jn = null;
          break;
        case "pointerover":
        case "pointerout":
          Ti.delete(e.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          Ei.delete(e.pointerId);
      }
    }
    function Xa(t, e, n, l, a, i) {
      return t === null || t.nativeEvent !== i
        ? ((t = {
            blockedOn: e,
            domEventName: n,
            eventSystemFlags: l,
            nativeEvent: i,
            targetContainers: [a],
          }),
          e !== null && ((e = Na(e)), e !== null && x1(e)),
          t)
        : ((t.eventSystemFlags |= l),
          (e = t.targetContainers),
          a !== null && e.indexOf(a) === -1 && e.push(a),
          t);
    }
    function Yb(t, e, n, l, a) {
      switch (e) {
        case "focusin":
          return ((kn = Xa(kn, t, e, n, l, a)), !0);
        case "dragenter":
          return ((Kn = Xa(Kn, t, e, n, l, a)), !0);
        case "mouseover":
          return ((Jn = Xa(Jn, t, e, n, l, a)), !0);
        case "pointerover":
          var i = a.pointerId;
          return (Ti.set(i, Xa(Ti.get(i) || null, t, e, n, l, a)), !0);
        case "gotpointercapture":
          return (
            (i = a.pointerId),
            Ei.set(i, Xa(Ei.get(i) || null, t, e, n, l, a)),
            !0
          );
      }
      return !1;
    }
    function z1(t) {
      var e = fl(t.target);
      if (e !== null) {
        var n = Mi(e);
        if (n !== null) {
          if (((e = n.tag), e === 13)) {
            if (((e = Mm(n)), e !== null)) {
              ((t.blockedOn = e),
                Zf(t.priority, function () {
                  bm(n);
                }));
              return;
            }
          } else if (e === 31) {
            if (((e = Nm(n)), e !== null)) {
              ((t.blockedOn = e),
                Zf(t.priority, function () {
                  bm(n);
                }));
              return;
            }
          } else if (
            e === 3 &&
            n.stateNode.current.memoizedState.isDehydrated
          ) {
            t.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
            return;
          }
        }
      }
      t.blockedOn = null;
    }
    function Bu(t) {
      if (t.blockedOn !== null) return !1;
      for (var e = t.targetContainers; 0 < e.length; ) {
        var n = Vr(t.nativeEvent);
        if (n === null) {
          n = t.nativeEvent;
          var l = new n.constructor(n.type, n);
          ((kc = l), n.target.dispatchEvent(l), (kc = null));
        } else return ((e = Na(n)), e !== null && x1(e), (t.blockedOn = n), !1);
        e.shift();
      }
      return !0;
    }
    function xm(t, e, n) {
      Bu(t) && n.delete(e);
    }
    function jb() {
      ((Xr = !1),
        kn !== null && Bu(kn) && (kn = null),
        Kn !== null && Bu(Kn) && (Kn = null),
        Jn !== null && Bu(Jn) && (Jn = null),
        Ti.forEach(xm),
        Ei.forEach(xm));
    }
    function vu(t, e) {
      t.blockedOn === e &&
        ((t.blockedOn = null),
        Xr ||
          ((Xr = !0),
          wt.unstable_scheduleCallback(wt.unstable_NormalPriority, jb)));
    }
    var bu = null;
    function Sm(t) {
      bu !== t &&
        ((bu = t),
        wt.unstable_scheduleCallback(wt.unstable_NormalPriority, function () {
          bu === t && (bu = null);
          for (var e = 0; e < t.length; e += 3) {
            var n = t[e],
              l = t[e + 1],
              a = t[e + 2];
            if (typeof l != "function") {
              if (Vs(l || n) === null) continue;
              break;
            }
            var i = Na(n);
            i !== null &&
              (t.splice(e, 3),
              (e -= 3),
              cr(
                i,
                { pending: !0, data: a, method: n.method, action: l },
                l,
                a,
              ));
          }
        }));
    }
    function Ea(t) {
      function e(f) {
        return vu(f, t);
      }
      (kn !== null && vu(kn, t),
        Kn !== null && vu(Kn, t),
        Jn !== null && vu(Jn, t),
        Ti.forEach(e),
        Ei.forEach(e));
      for (var n = 0; n < Dn.length; n++) {
        var l = Dn[n];
        l.blockedOn === t && (l.blockedOn = null);
      }
      for (; 0 < Dn.length && ((n = Dn[0]), n.blockedOn === null); )
        (z1(n), n.blockedOn === null && Dn.shift());
      if (((n = (t.ownerDocument || t).$$reactFormReplay), n != null))
        for (l = 0; l < n.length; l += 3) {
          var a = n[l],
            i = n[l + 1],
            u = a[ue] || null;
          if (typeof i == "function") u || Sm(n);
          else if (u) {
            var o = null;
            if (i && i.hasAttribute("formAction")) {
              if (((a = i), (u = i[ue] || null))) o = u.formAction;
              else if (Vs(a) !== null) continue;
            } else o = u.action;
            (typeof o == "function"
              ? (n[l + 1] = o)
              : (n.splice(l, 3), (l -= 3)),
              Sm(n));
          }
        }
    }
    function T1() {
      function t(i) {
        i.canIntercept &&
          i.info === "react-transition" &&
          i.intercept({
            handler: function () {
              return new Promise(function (u) {
                return (a = u);
              });
            },
            focusReset: "manual",
            scroll: "manual",
          });
      }
      function e() {
        (a !== null && (a(), (a = null)), l || setTimeout(n, 20));
      }
      function n() {
        if (!l && !navigation.transition) {
          var i = navigation.currentEntry;
          i &&
            i.url != null &&
            navigation.navigate(i.url, {
              state: i.getState(),
              info: "react-transition",
              history: "replace",
            });
        }
      }
      if (typeof navigation == "object") {
        var l = !1,
          a = null;
        return (
          navigation.addEventListener("navigate", t),
          navigation.addEventListener("navigatesuccess", e),
          navigation.addEventListener("navigateerror", e),
          setTimeout(n, 100),
          function () {
            ((l = !0),
              navigation.removeEventListener("navigate", t),
              navigation.removeEventListener("navigatesuccess", e),
              navigation.removeEventListener("navigateerror", e),
              a !== null && (a(), (a = null)));
          }
        );
      }
    }
    function Xs(t) {
      this._internalRoot = t;
    }
    Do.prototype.render = Xs.prototype.render = function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(N(409));
      var n = e.current,
        l = he();
      y1(n, l, t, e, null, null);
    };
    Do.prototype.unmount = Xs.prototype.unmount = function () {
      var t = this._internalRoot;
      if (t !== null) {
        this._internalRoot = null;
        var e = t.containerInfo;
        (y1(t.current, 2, null, t, null, null), Oo(), (e[Ma] = null));
      }
    };
    function Do(t) {
      this._internalRoot = t;
    }
    Do.prototype.unstable_scheduleHydration = function (t) {
      if (t) {
        var e = Gm();
        t = { blockedOn: null, target: t, priority: e };
        for (var n = 0; n < Dn.length && e !== 0 && e < Dn[n].priority; n++);
        (Dn.splice(n, 0, t), n === 0 && z1(t));
      }
    };
    var zm = Tm.version;
    if (zm !== "19.3.1") throw Error(N(527, zm, "19.3.1"));
    F.findDOMNode = function (t) {
      var e = t._reactInternals;
      if (e === void 0)
        throw typeof t.render == "function"
          ? Error(N(188))
          : ((t = Object.keys(t).join(",")), Error(N(268, t)));
      return (
        (t = Gh(e)),
        (t = t !== null ? wm(t) : null),
        (t = t === null ? null : t.stateNode),
        t
      );
    };
    var Gb = {
      bundleType: 0,
      version: "19.3.1",
      rendererPackageName: "react-dom",
      currentDispatcherRef: B,
      reconcilerVersion: "19.3.1",
    };
    if (
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" &&
      ((Qa = __REACT_DEVTOOLS_GLOBAL_HOOK__),
      !Qa.isDisabled && Qa.supportsFiber)
    )
      try {
        ((Ni = Qa.inject(Gb)), (me = Qa));
      } catch {}
    var Qa;
    Ro.createRoot = function (t, e) {
      if (!Em(t)) throw Error(N(299));
      var n = !1,
        l = "",
        a = lp,
        i = ap,
        u = ip;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (n = !0),
          e.identifierPrefix !== void 0 && (l = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (a = e.onUncaughtError),
          e.onCaughtError !== void 0 && (i = e.onCaughtError),
          e.onRecoverableError !== void 0 && (u = e.onRecoverableError)),
        (e = v1(t, 1, !1, null, null, n, l, null, a, i, u, T1)),
        (t[Ma] = e.current),
        Us(t),
        new Xs(e)
      );
    };
    Ro.hydrateRoot = function (t, e, n) {
      if (!Em(t)) throw Error(N(299));
      var l = !1,
        a = "",
        i = lp,
        u = ap,
        o = ip,
        f = null;
      return (
        n != null &&
          (n.unstable_strictMode === !0 && (l = !0),
          n.identifierPrefix !== void 0 && (a = n.identifierPrefix),
          n.onUncaughtError !== void 0 && (i = n.onUncaughtError),
          n.onCaughtError !== void 0 && (u = n.onCaughtError),
          n.onRecoverableError !== void 0 && (o = n.onRecoverableError),
          n.formState !== void 0 && (f = n.formState)),
        (e = v1(t, 1, !0, e, n ?? null, l, a, f, i, u, o, T1)),
        (e.context = b1(null)),
        (n = e.current),
        (l = he()),
        (l = Kr(l)),
        (a = Ln(l)),
        (a.callback = null),
        Vn(n, a, l),
        (n = l),
        (e.current.lanes = n),
        Ai(e, n),
        Pe(e),
        (t[Ma] = e.current),
        Us(t),
        new Do(e)
      );
    };
    Ro.version = "19.3.1";
  });
  var w1 = Ye((iy, N1) => {
    "use strict";
    function M1() {
      if (
        !(
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
        )
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(M1);
        } catch (t) {
          console.error(t);
        }
    }
    (M1(), (N1.exports = E1()));
  });
  var q1 = Ye((Uo) => {
    "use strict";
    /**
     * @license React
     * react-jsx-runtime.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ var Qb = Symbol.for("react.transitional.element"),
      Zb = Symbol.for("react.fragment");
    function H1(t, e, n) {
      var l = null;
      if (
        (n !== void 0 && (l = "" + n),
        e.key !== void 0 && (l = "" + e.key),
        "key" in e)
      ) {
        n = {};
        for (var a in e) a !== "key" && (n[a] = e[a]);
      } else n = e;
      return (
        (e = n.ref),
        {
          $$typeof: Qb,
          type: t,
          key: l,
          ref: e !== void 0 ? e : null,
          props: n,
        }
      );
    }
    Uo.Fragment = Zb;
    Uo.jsx = H1;
    Uo.jsxs = H1;
  });
  var He = Ye((yy, B1) => {
    "use strict";
    B1.exports = q1();
  });
  var th = Pt(Hl(), 1),
    eh = Pt(w1(), 1);
  var tt = Pt(Hl(), 1);
  function recessBounds(room) {
    const recess = room.westRecess;
    return recess && {
      x: room.x,
      y: room.y + recess.from,
      width: recess.width,
      depth: recess.to - recess.from,
    };
  }

  function roomArea(room) {
    if (room.outline) {
      return Math.abs(room.outline.reduce((area, [x, y], index, points) => {
        const [nextX, nextY] = points[(index + 1) % points.length];
        return area + x * nextY - y * nextX;
      }, 0)) / 2;
    }
    const recess = recessBounds(room);
    return room.width * room.depth - (recess ? recess.width * recess.depth : 0);
  }

  function roomVolume(room) {
    return roomArea(room) * room.height;
  }

  function roomContains(room, point, margin = 0) {
    if (
      point.x <= room.x + margin || point.x >= room.x + room.width - margin ||
      point.y <= room.y + margin || point.y >= room.y + room.depth - margin
    ) return false;
    if (room.outline) {
      const p = [point.x, point.y];
      let inside = false;
      for (const [start, end] of polygonEdges(room.outline)) {
        const edge = segmentFrame(start, end);
        const { distance, along } = edge.locate(p);
        if (Math.abs(distance) <= Math.max(margin, 1e-7) && along >= -1e-7 &&
            along <= edge.length + 1e-7) return false;
        if ((start[1] > p[1]) !== (end[1] > p[1]) &&
            p[0] < start[0] + (p[1] - start[1]) * (end[0] - start[0]) / (end[1] - start[1]))
          inside = !inside;
      }
      return inside;
    }
    const recess = recessBounds(room);
    return !recess ||
      point.x > recess.x + recess.width + margin ||
      point.y < recess.y - margin ||
      point.y > recess.y + recess.depth + margin;
  }

  function roomOutline(room, inset = 0) {
    if (room.outline) return room.outline;
    const left = room.x + inset;
    const right = room.x + room.width - inset;
    const top = room.y + inset;
    const bottom = room.y + room.depth - inset;
    const recess = recessBounds(room);
    return [
      [left, top], [right, top], [right, bottom], [left, bottom],
      ...(recess ? [
        [left, recess.y + recess.depth + inset],
        [recess.x + recess.width + inset, recess.y + recess.depth + inset],
        [recess.x + recess.width + inset, recess.y - inset],
        [left, recess.y - inset],
      ] : []),
    ];
  }

  function polygonEdges(points) {
    return points.map((point, index) => [point, points[(index + 1) % points.length]]);
  }

  // A room that surrounds other volumes reaches them through two facing edges a
  // few millimetres apart. These edges belong to one space and carry no wall.
  function isOutlineSlit(outline, start, end) {
    const near = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 0.005;
    return polygonEdges(outline).some(([from, to]) => near(start, to) && near(end, from));
  }

  function polygonSpansAt(edges, y) {
    const crossings = edges.flatMap(([[x1, y1], [x2, y2]]) =>
      (y1 > y) !== (y2 > y) ? [x1 + (x2 - x1) * (y - y1) / (y2 - y1)] : [],
    ).sort((a, b) => a - b);
    return crossings.filter((_, index) => index % 2 === 0)
      .map((x, index) => [x, crossings[index * 2 + 1]]);
  }

  function segmentFrame([x, y], [endX, endY]) {
    const length = Math.hypot(endX - x, endY - y);
    const ux = (endX - x) / length;
    const uy = (endY - y) / length;
    return {
      length, ux, uy,
      locate: ([px, py]) => ({
        along: (px - x) * ux + (py - y) * uy,
        distance: (py - y) * ux - (px - x) * uy,
      }),
    };
  }

  function segmentIntersection([a, b], [c, d]) {
    const ab = [b[0] - a[0], b[1] - a[1]];
    const cd = [d[0] - c[0], d[1] - c[1]];
    const ac = [c[0] - a[0], c[1] - a[1]];
    const cross = ([x, y], [u, v]) => x * v - y * u;
    const denominator = cross(ab, cd);
    if (Math.abs(denominator) < 1e-10) return null;
    return [cross(ac, cd) / denominator, cross(ac, ab) / denominator];
  }

  function roomsOverlap(a, b) {
    const left = Math.max(a.x, b.x);
    const right = Math.min(a.x + a.width, b.x + b.width);
    const top = Math.max(a.y, b.y);
    const bottom = Math.min(a.y + a.depth, b.y + b.depth);
    if (right - left <= 1e-6 || bottom - top <= 1e-6) return false;
    if (!(a.outline || b.outline || a.westRecess || b.westRecess)) return true;
    const outlines = [roomOutline(a), roomOutline(b)];
    const [edgesA, edgesB] = outlines.map(polygonEdges);
    const properCrossing = edgesA.some(edge => edgesB.some(other => {
      const crossing = segmentIntersection(edge, other);
      return crossing && crossing.every(value => value > 1e-7 && value < 1 - 1e-7);
    }));
    if (properCrossing) return true;
    const boundaries = [top, ...outlines.flat().map(([, y]) => y).filter(y => y > top && y < bottom), bottom]
      .sort((a, b) => a - b);
    return boundaries.some((y, index) => {
      const next = boundaries[index + 1];
      if (!(next - y > 1e-6)) return false;
      const mid = (y + next) / 2;
      return polygonSpansAt(edgesA, mid).some(([start, end]) =>
        polygonSpansAt(edgesB, mid).some(([otherStart, otherEnd]) =>
          Math.min(end, otherEnd) - Math.max(start, otherStart) > 1e-6,
        ),
      );
    });
  }

  function wallCrossesRoom(wall, room) {
    const { start, end } = wall;
    if (Math.max(start.x, end.x) <= room.x || Math.min(start.x, end.x) >= room.x + room.width ||
        Math.max(start.y, end.y) <= room.y || Math.min(start.y, end.y) >= room.y + room.depth)
      return false;
    const segment = [[start.x, start.y], [end.x, end.y]];
    const breaks = [
      0,
      ...polygonEdges(roomOutline(room)).flatMap(edge => {
        const crossing = segmentIntersection(segment, edge);
        return crossing && crossing[0] > 0 && crossing[0] < 1 && crossing[1] >= 0 && crossing[1] <= 1
          ? [crossing[0]] : [];
      }),
      1,
    ].sort((a, b) => a - b);
    return breaks.some((value, index) => {
      if (!(breaks[index + 1] - value > 1e-7)) return false;
      const mid = (value + breaks[index + 1]) / 2;
      return roomContains(room, {
        x: start.x + mid * (end.x - start.x),
        y: start.y + mid * (end.y - start.y),
      }, 1e-6);
    });
  }

  var tn = (t) => JSON.parse(JSON.stringify(t)),
    R = (t) => t.floor ?? 0,
    Xt = (t) => (t === 0 ? "RDC" : t > 0 ? `R+${t}` : `R${t}`),
    nl = (t) => ["vertical", "roof", "lightwell"].includes(t.kind);
  const hasOwnKey = (record, key) => Object.prototype.hasOwnProperty.call(record, key);
  // A car park ramp is a passage, not an opening that can be set.
  const isRamp = opening => opening.kind === "vertical" && (opening.route === "ramp" || opening.id.startsWith("parking-link-"));
  const isPermanentlyOpen = (opening) =>
    isRamp(opening) || opening.kind === "lightwell" || opening.kind === "partition" || Boolean(opening.route) || opening.permanentlyOpen === true;
  const isLiftDoor = (opening, rooms) => opening.kind === "door" && rooms.some(room =>
    room.role === "shaft" && (room.id === opening.a || room.id === opening.b));

  const kitchenFireSituation = "housing-true-true-fire";
  const failedVentSituation = "housing-true-true-vent-failure";
  const isKitchenExercise = scenario =>
    scenario.situation === kitchenFireSituation || scenario.situation === failedVentSituation;
  function isFailedRoofVent(scenario, opening) {
    return scenario.situation === failedVentSituation && opening.id === "roof" && opening.kind === "roof";
  }

  function normalizeOpeningStates(scenario) {
    const { openings, rooms } = scenario.building;
    for (const opening of openings) {
      if (isFailedRoofVent(scenario, opening)) opening.fraction = 0;
      if (opening.fraction > 0 && opening.fraction < 1 && isLiftDoor(opening, rooms)) opening.fraction = 1;
    }
    return scenario;
  }

  const isListedOpening = opening => opening.kind !== "partition" && !opening.permanentlyOpen && !isRamp(opening);
  function A1(t) {
    const kitchenWidth = 2.8;
    const kitchenDepth = 4;
    let e = t.building.rooms.filter(
      (n) => /^((west)|(east))-[012]$/.test(n.id) && n.role === "room",
    );
    for (let n of e) {
      let openKitchen = n.id.startsWith("east-"),
        a = R(n),
        i = openKitchen ? "B" : "A",
        u = (b) => n.x + (openKitchen ? 6 - b : b),
        o = n.y,
        f = [
          { key: "bed", name: `Chambre ${i}`, x: kitchenWidth, y: 0, w: 3.2, d: kitchenDepth },
          ...(!openKitchen ? [{ key: "kitchen", name: "Cuisine A", x: 0, y: 0, w: kitchenWidth, d: kitchenDepth }] : []),
          {
            key: "hall", name: openKitchen ? "Séjour et cuisine B" : "Séjour et hall A",
            x: 0, y: openKitchen ? 0 : kitchenDepth, w: 6, d: openKitchen ? 8 : 4,
            outline: [
              ...(openKitchen ? [[0, 0], [kitchenWidth, 0], [kitchenWidth, kitchenDepth]] : [[0, kitchenDepth]]),
              [6, kitchenDepth], [6, 6], [4, 6], [4, 8], [0, 8],
            ],
          },
          { key: "bath", name: `Salle d’eau ${i}`, x: 4, y: 6, w: 2, d: 2 },
        ],
        h = (b) => (b === "bed" ? n.id : `${n.id}-${b}`),
        r = f.map((b) => ({
          id: h(b.key),
          name: b.name,
          x: u(openKitchen ? b.x + b.w : b.x),
          y: o + b.y,
          width: b.w,
          depth: b.d,
          height: n.height,
          floor: a,
          elevation: n.elevation,
          role: "room",
          ...(b.outline && { outline: b.outline.map(([x, y]) => [u(x), o + y]) }),
        }));
      t.building.rooms.splice(t.building.rooms.indexOf(n), 1, ...r);
      let s = (b, z, w, O, x) => {
          let A = `partition-${n.id}-${b}`;
          return (
            t.building.walls.push({
              id: A,
              floor: a,
              start: { x: u(z), y: o + w },
              end: { x: u(O), y: o + x },
            }),
            A
          );
        },
        m = s("transverse", openKitchen ? kitchenWidth : 0, kitchenDepth, 6, kitchenDepth);
      s("bed-kitchen", kitchenWidth, 0, kitchenWidth, kitchenDepth);
      s("living-bath", 4, 6, 4, 8);
      let S = s("hall-bath", 4, 6, 6, 6),
        T = (b, z, w, O, x, A, E, _, U = 1, q = 0.9) => {
          let X = {
            id: `inside-${n.id}-${b}`,
            name: `Porte ${b === "bed" ? "chambre" : b === "kitchen" ? "cuisine" : "salle d’eau"} ${i} · ${Xt(a)}`,
            kind: "door",
            wallId: z,
            floor: a,
            center: { x: u(w), y: o + O },
            a: h(x),
            b: h(A),
            swingInto: h(b),
            normal: { x: openKitchen ? -E : E, y: _ },
            width: q,
            height: 2.1,
            sill: 0,
            fraction: U,
            leakageArea: 0,
          };
          t.building.openings.push(X);
        };
      if (!openKitchen) T("kitchen", m, kitchenWidth / 2, kitchenDepth, "kitchen", "hall", 0, 1);
      T("bed", m, 5, kitchenDepth, "bed", "hall", 0, 1);
      T("bath", S, 5, 6, "hall", "bath", 0, 1, 0, 0.8);
      let C = t.building.openings.find(
        (b) => b.id === `${openKitchen ? "door-b" : "door-a"}-${a}`,
      );
      C.a === n.id ? (C.a = h("hall")) : (C.b = h("hall"));
      C.swingInto = h("hall");
      let v = t.building.openings.find(
        (b) => b.id === `${openKitchen ? "window-b" : "window-a"}-${a}`,
      );
      ((v.center.x = r[0].x + r[0].width / 2), (v.width = 1.6));
      t.building.openings.push({
        ...v,
        id: `window-kitchen-${n.id}`,
        name: `Fenêtre cuisine ${i} · ${Xt(a)}`,
        a: h(openKitchen ? "hall" : "kitchen"),
        center: { x: u(kitchenWidth / 2), y: o },
        width: 1.2,
      });
      t.building.openings.push({
        ...v,
        id: `window-living-${n.id}`,
        name: `Fenêtre séjour ${i} · ${Xt(a)}`,
        wallId: `wall-${openKitchen ? "east" : "west"}-${a}`,
        a: h("hall"),
        center: { x: u(0), y: o + 6 },
        normal: { x: openKitchen ? 1 : -1, y: 0 },
        width: 1.6,
      });
    }
  }
  function Bi() {
    return {
      version: 1,
      name: "Appartement · foyer dans la chambre",
      building: {
        name: "Appartement de plain-pied",
        rooms: [
          {
            id: "living",
            name: "Séjour",
            x: 4,
            y: 2,
            width: 6,
            depth: 4,
            height: APARTMENT_CEILING_HEIGHT_M,
          },
          {
            id: "kitchen",
            name: "Cuisine",
            x: 4,
            y: 6,
            width: 6,
            depth: 4,
            height: APARTMENT_CEILING_HEIGHT_M,
          },
          {
            id: "hall",
            name: "Couloir",
            x: 10,
            y: 2,
            width: 2,
            depth: 8,
            height: APARTMENT_CEILING_HEIGHT_M,
          },
          {
            id: "bedroom",
            name: "Chambre 1",
            x: 12,
            y: 2,
            width: 6,
            depth: 4,
            height: APARTMENT_CEILING_HEIGHT_M,
          },
          {
            id: "bedroom2",
            name: "Chambre 2",
            x: 12,
            y: 6,
            width: 3.6,
            depth: 4,
            height: APARTMENT_CEILING_HEIGHT_M,
          },
          {
            id: "bath",
            name: "Salle d’eau",
            x: 15.6,
            y: 6,
            width: 2.4,
            depth: 4,
            height: APARTMENT_CEILING_HEIGHT_M,
          },
        ],
        walls: [
          { id: "north", start: { x: 4, y: 2 }, end: { x: 18, y: 2 } },
          { id: "east", start: { x: 18, y: 2 }, end: { x: 18, y: 10 } },
          { id: "south", start: { x: 4, y: 10 }, end: { x: 18, y: 10 } },
          { id: "west", start: { x: 4, y: 2 }, end: { x: 4, y: 10 } },
          { id: "left-hall", start: { x: 10, y: 2 }, end: { x: 10, y: 10 } },
          { id: "right-hall", start: { x: 12, y: 2 }, end: { x: 12, y: 10 } },
          { id: "left-divider", start: { x: 4, y: 6 }, end: { x: 10, y: 6 } },
          { id: "right-divider", start: { x: 12, y: 6 }, end: { x: 18, y: 6 } },
          {
            id: "bath-divider",
            start: { x: 15.6, y: 6 },
            end: { x: 15.6, y: 10 },
          },
        ],
        openings: [
          {
            id: "entry",
            name: "Porte d’entrée",
            kind: "door",
            wallId: "south",
            center: { x: 11, y: 10 },
            width: 1.1,
            height: 2.1,
            sill: 0,
            a: null,
            b: "hall",
            normal: { x: 0, y: -1 },
            fraction: 1,
            leakageArea: 0,
          },
          {
            id: "d-living",
            name: "Porte du séjour",
            kind: "door",
            wallId: "left-hall",
            center: { x: 10, y: 4.6 },
            width: 0.9,
            height: 2.1,
            sill: 0,
            a: "hall",
            b: "living",
            normal: { x: -1, y: 0 },
            fraction: 1,
            leakageArea: 0,
          },
          {
            id: "d-kitchen",
            name: "Porte de la cuisine",
            kind: "door",
            wallId: "left-hall",
            center: { x: 10, y: 8 },
            width: 0.9,
            height: 2.1,
            sill: 0,
            a: "hall",
            b: "kitchen",
            normal: { x: -1, y: 0 },
            fraction: 1,
            leakageArea: 0,
          },
          {
            id: "d-bedroom",
            name: "Porte de la chambre 1",
            kind: "door",
            wallId: "right-hall",
            center: { x: 12, y: 4.6 },
            width: 0.9,
            height: 2.1,
            sill: 0,
            a: "hall",
            b: "bedroom",
            normal: { x: 1, y: 0 },
            fraction: 1,
            leakageArea: 0,
          },
          {
            id: "d-bedroom2",
            name: "Porte de la chambre 2",
            kind: "door",
            wallId: "right-hall",
            center: { x: 12, y: 8 },
            width: 0.9,
            height: 2.1,
            sill: 0,
            a: "hall",
            b: "bedroom2",
            normal: { x: 1, y: 0 },
            fraction: 0,
            leakageArea: 0,
          },
          {
            id: "d-bath",
            name: "Porte de la salle d’eau",
            kind: "door",
            wallId: "bath-divider",
            center: { x: 15.6, y: 8 },
            width: 0.8,
            height: 2.1,
            sill: 0,
            a: "bedroom2",
            b: "bath",
            normal: { x: 1, y: 0 },
            fraction: 0,
            leakageArea: 0,
          },
          {
            id: "w-living",
            name: "Fenêtre du séjour",
            kind: "window",
            wallId: "north",
            center: { x: 6.7, y: 2 },
            width: 1.8,
            height: 1.2,
            sill: 0.9,
            a: "living",
            b: null,
            normal: { x: 0, y: -1 },
            fraction: 0,
            leakageArea: 0,
          },
          {
            id: "w-kitchen",
            name: "Fenêtre de la cuisine",
            kind: "window",
            wallId: "west",
            center: { x: 4, y: 8 },
            width: 1.5,
            height: 1.2,
            sill: 0.9,
            a: "kitchen",
            b: null,
            normal: { x: -1, y: 0 },
            fraction: 0,
            leakageArea: 0,
          },
          {
            id: "w-bedroom",
            name: "Fenêtre de la chambre 1",
            kind: "window",
            wallId: "north",
            center: { x: 15, y: 2 },
            width: 1.8,
            height: 1.2,
            sill: 0.9,
            a: "bedroom",
            b: null,
            normal: { x: 0, y: -1 },
            fraction: 0,
            leakageArea: 0,
          },
          {
            id: "w-bedroom2",
            name: "Fenêtre de la chambre 2",
            kind: "window",
            wallId: "south",
            center: { x: 13.8, y: 10 },
            width: 1.3,
            height: 1.2,
            sill: 0.9,
            a: "bedroom2",
            b: null,
            normal: { x: 0, y: 1 },
            fraction: 0,
            leakageArea: 0,
          },
          {
            id: "w-bath",
            name: "Fenêtre de la salle d’eau",
            kind: "window",
            wallId: "east",
            center: { x: 18, y: 8 },
            width: 0.8,
            height: 0.8,
            sill: 1.2,
            a: "bath",
            b: null,
            normal: { x: 1, y: 0 },
            fraction: 0,
            leakageArea: 0,
          },
        ],
      },
      fires: [
        {
          id: "fire-1",
          roomId: "bedroom",
          position: { x: 15.6, y: 3.5 },
          powerKW: 800,
          smokeGPS: 0.45,
          delay: 0,
          active: !0,
        },
      ],
      fans: [
        {
          id: "fan-1",
          position: { x: 11, y: 11.7 },
          angle: 270,
          nominalM3H: 18e3,
          speed: 0.8,
          cone: 40,
          pressurePa: 80,
          active: false,
        },
      ],
      environment: { temperatureC: 15, indoorC: 20, stack: true, discharge: 0.62, windMPS: 0, windAngle: 0 },
    };
  }
  var O1 = {
    name: "ecasmoke-ventilation",
    private: !0,
    version: "1.2.0",
    type: "module",
    description: "Prototype pédagogique local de ventilation opérationnelle",
    scripts: {
      dev: "vite --host 127.0.0.1",
      check: "tsc --noEmit",
      test: "vitest run",
      "test:watch": "vitest",
      "test:offline": "node scripts/offline-test.mjs",
      build: "npm run check && node scripts/build.mjs",
      "desktop:dev": "tauri dev",
      "desktop:build": "tauri build",
      "desktop:info": "tauri info",
    },
    dependencies: { react: "19.3.1", "react-dom": "19.3.1" },
    devDependencies: {
      "@tauri-apps/cli": "2.12.5",
      "@types/node": "26.6.6",
      "@types/react": "19.3.0",
      "@types/react-dom": "19.3.0",
      esbuild: "0.28.2",
      "playwright-core": "1.65.1",
      typescript: "7.0.2",
      vite: "8.3.8",
      vitest: "5.1.0",
    },
  };
  var en = O1.version,
    Dl = [
      { id: "batfan", name: "BATFAN 2/3 Li+", nominalM3H: 24e3 },
      { id: "mt236", name: "MT236", nominalM3H: 43e3 },
      { id: "rve", name: "RVE", nominalM3H: 85e3 },
      { id: "rvt", name: "RVT", nominalM3H: 418e3 },
    ];
  function _1(t, e) {
    let n = new Set(
        [
          ...t.fires,
          ...t.fans,
          ...(t.detectors ?? []),
          ...t.building.rooms,
          ...t.building.walls,
          ...t.building.openings,
        ].map((a) => a.id),
      ),
      l = 1;
    for (; n.has(`${e}-${l}`); ) l++;
    return `${e}-${l}`;
  }
  var Da = (t, e, n, l = "batfan") => {
      let a = Dl.find((i) => i.id === l) ?? Dl[0];
      return {
        id: _1(t, "fan"),
        position: e,
        floor: n,
        model: a.id,
        nominalM3H: a.nominalM3H,
        angle: 270,
        speed: 0.8,
        cone: 40,
        pressurePa: 80,
        active: false,
      };
    },
    D1 = (t, e, n, l) => ({
      id: _1(t, "fire"),
      position: e,
      roomId: n,
      floor: l,
      powerKW: 800,
      smokeGPS: 0.45,
      delay: 0,
      active: !0,
    }),
    C1 = {
      batfan: {
        diameter: 0.5,
        accessory: "I63.20.025",
        source: "LEADER · catalogue ventilation 09/2020, p. 38–39",
        note: "BATFAN 2 et 3 Li+, variante confirmée par l’utilisateur.",
      },
      mt236: {
        diameter: 0.43,
        accessory: "I60.20.152",
        source: "LEADER · ZCL03.265.FR.9, p. 57",
        note: "Adaptateur I60.20.149 indiqué dans la fiche accessoires.",
      },
    },
    Qs = (t) =>
      typeof t.model == "string" && hasOwnKey(C1, t.model)
        ? C1[t.model]
        : void 0,
    nn = (t) => Qs(t)?.diameter;
  const DEFAULT_DUCT_LENGTH = 10;
  const isDuctPlacementTool = tool => tool === "duct" || tool === "duct-move";
  function zn(t) {
    if (t.duct) {
      let e = nn(t);
      e === void 0 ? delete t.duct.diameter : (t.duct.diameter = e);
    }
  }
  var R1 = (t, e, n) => ({
    version: 1,
    name: t,
    difficulty: e,
    objective: n,
    building: { name: t, rooms: [], walls: [], openings: [] },
    fans: [],
    fires: [],
    environment: { temperatureC: 15, indoorC: 20, stack: true, discharge: 0.62, windMPS: 0, windAngle: 0 },
  });
  function Ue(t, e, n, l, a, i, u) {
    t.building.walls.push({
      id: `wall-${e}-${n}`,
      floor: n,
      start: { x: l, y: a },
      end: { x: i, y: u },
    });
  }
  function ln(t, e, n, l, a, i, u, o, f, h, r, s, m = 1) {
    let g = {
      id: `${e}-${l}`,
      name: `${n} · ${Xt(l)}`,
      floor: l,
      wallId: `wall-${a}-${l}`,
      center: { x: i, y: u },
      a: o,
      b: f,
      normal: { x: h, y: r },
      fraction: s,
      width: m,
      height: 2.1,
      sill: 0,
      leakageArea: 0,
      kind: "door",
    };
    return (t.building.openings.push(g), g);
  }
  function U1(t, e, n, l) {
    t.building.openings.push({
      id: e,
      name: `Escalier / rampe ${Xt(n.floor)} → ${Xt(l.floor)}`,
      floor: n.floor,
      wallId: "",
      center: { x: n.x + n.width / 2, y: n.y + Math.min(n.depth / 2, 1.5) },
      a: n.id,
      b: l.id,
      normal: { x: 0, y: -1 },
      width: 1.5,
      height: 2,
      sill: 0,
      fraction: 1,
      leakageArea: 0,
      kind: "vertical",
      rise: 3,
    });
  }
  const housingTitle = "Immeuble R+2 avec exutoire";
  // Two flights of eight treads, a half landing on the facade and the arrival landing.
  const ENCLOSED_STAIR_DEPTH_M = 4.4;
  function Vb(t, e, n = 3) {
    let l = R1(
      t && e ? housingTitle : `Immeuble · cage ${t ? "cloisonnée" : "ouverte"} · ${e ? "exutoire toiture" : "sans exutoire"}`,
      n,
      t
        ? "Comparer le confinement des fumées portes étanches fermées puis ouvertes, et l’effet de la toiture."
        : "Observer la montée des fumées dans une cage ouverte et comparer avec ou sans exutoire en toiture.",
    );
    for (let a of [0, 1, 2]) {
      for (let [h, r, s, m, g] of [
        ["west", "Appartement A", 4, 6, "room"],
        ["stair", "Cage d’escalier", 10, 3, "stair"],
        ["east", "Appartement B", 13, 6, "room"],
      ])
        l.building.rooms.push({
          id: `${h}-${a}`,
          name: r,
          floor: a,
          elevation: a * 3,
          x: s,
          y: 2,
          width: m,
          depth: 8,
          height: APARTMENT_CEILING_HEIGHT_M,
          role: g,
        });
      (Ue(l, "north", a, 4, 2, 19, 2), Ue(l, "south", a, 4, 10, 19, 10));
      for (let [h, r] of [
        ["west", 4],
        ["split-a", 10],
        ["split-b", 13],
        ["east", 19],
      ])
        Ue(l, h, a, r, 2, r, 10);
      let i = ln(
          l,
          "door-a",
          "Porte appartement A",
          a,
          "split-a",
          10,
          7,
          `west-${a}`,
          `stair-${a}`,
          1,
          0,
          t ? 0 : 1,
        ),
        u = ln(
          l,
          "door-b",
          "Porte appartement B",
          a,
          "split-b",
          13,
          7,
          `stair-${a}`,
          `east-${a}`,
          1,
          0,
          t ? 0 : 1,
        );
      t || ((i.leakageArea = 0.02), (u.leakageArea = 0.02));
      let o = ln(
        l,
        "window-a",
        "Fenêtre A",
        a,
        "north",
        7,
        2,
        `west-${a}`,
        null,
        0,
        -1,
        0,
        1.8,
      );
      ((o.kind = "window"), (o.height = 1.2), (o.sill = 0.9));
      let f = ln(
        l,
        "window-b",
        "Fenêtre B",
        a,
        "north",
        16,
        2,
        `east-${a}`,
        null,
        0,
        -1,
        0,
        1.8,
      );
      ((f.kind = "window"),
        (f.height = 1.2),
        (f.sill = 0.9),
        a === 0 &&
          ln(
            l,
            "entry",
            "Entrée immeuble",
            0,
            "south",
            11.5,
            10,
            null,
            "stair-0",
            0,
            -1,
            1,
            1.5,
          ));
    }
    if ((A1(l), t))
      for (let a of [0, 1]) {
        let i = l.building.rooms.find((u) => u.id === `stair-${a}`);
        ((i.depth = ENCLOSED_STAIR_DEPTH_M),
          l.building.rooms.push({
            ...i,
            id: `landing-${a}`,
            name: "Palier",
            role: "room",
            y: i.y + ENCLOSED_STAIR_DEPTH_M,
            depth: 8 - ENCLOSED_STAIR_DEPTH_M,
          }),
          Ue(l, "stair-front", a, 10, i.y + ENCLOSED_STAIR_DEPTH_M, 13, i.y + ENCLOSED_STAIR_DEPTH_M),
          ln(
            l,
            "stair-door",
            "Porte étanche devant escalier",
            a,
            "stair-front",
            11.5,
            i.y + ENCLOSED_STAIR_DEPTH_M,
            `landing-${a}`,
            `stair-${a}`,
            0,
            -1,
            0,
            1,
          ));
        for (let u of l.building.openings)
          u.floor === a &&
            !u.id.startsWith("stair-door-") &&
            (u.a === i.id && (u.a = `landing-${a}`),
            u.b === i.id && (u.b = `landing-${a}`));
      }
    for (const floor of [1, 2]) {
      const window = ln(l, "stair-window", "Fenêtre de la cage d’escalier", floor, "north",
        11.5, 2, `stair-${floor}`, null, 0, -1, 0, 1.2);
      Object.assign(window, { kind: "window", height: 1.2, sill: 0.9 });
    }
    for (let a = 0; a < 2; a++)
      U1(
        l,
        `stairs-${a}`,
        l.building.rooms.find((i) => i.id === `stair-${a}`),
        l.building.rooms.find((i) => i.id === `stair-${a + 1}`),
      );
    return (
      e &&
        l.building.openings.push({
          id: "roof",
          name: "Exutoire en toiture",
          kind: "roof",
          floor: 2,
          wallId: "",
          center: { x: 11.5, y: 8.6 },
          width: 1,
          height: 1,
          sill: APARTMENT_CEILING_HEIGHT_M - 1,
          a: "stair-2",
          b: null,
          normal: { x: 0, y: -1 },
          fraction: 0,
          leakageArea: 0,
          rise: 1.3,
        }),
      l.fans.push(Da(l, { x: 11.5, y: 11.7 }, 0)),
      l.fires.push({
        id: "fire-1",
        floor: 0,
        roomId: "west-0",
        position: { x: 7, y: 4 },
        powerKW: [500, 800, 1e3, 1200, 1500, 1800][n - 1] ?? 1800,
        smokeGPS:
          Math.round(
            ([500, 800, 1e3, 1200, 1500, 1800][n - 1] ?? 1800) * 6e-4 * 20,
          ) / 20,
        delay: 0,
        active: !0,
      }),
      l
    );
  }
  const PARKING_STALL_WIDTH = 2.5;
  const PARKING_CAGE_DOOR_Y_M = 12; // at the south end of the cage, away from the stair
  // Ramps of scenario 03: one lane facing the garage door, between the two light wells. It leaves the aisle
  // northwards, turns 90° to the west and arrives one storey below. `open` is the last row without a slab above,
  // `drop` the share of the height lost at that row. The centre of the port tells one shape from another.
  const rampShape = ({ centre, top, end, pivot, inner, lane, open, drop, ...shape }) => {
    const rows = [];
    for (let i = 0; i < 4; i++) rows.push([pivot.x, top - (top - pivot.y) * i / 4, 1, 0]);
    for (let i = 0; i <= 12; i++) { const a = Math.PI / 2 * i / 12; rows.push([pivot.x, pivot.y, Math.cos(a), -Math.sin(a)]); }
    for (let i = 1; i <= 4; i++) rows.push([pivot.x - (pivot.x - end) * i / 4, pivot.y, 0, -1]);
    const at = ([x, y, dx, dy], r) => [x + dx * r, y + dy * r];
    const left = rows.map(row => at(row, inner)), right = rows.map(row => at(row, inner + lane)), middle = rows.map(row => at(row, inner + lane / 2));
    let length = 0;
    const along = middle.map(([x, y], i) => length += i ? Math.hypot(x - middle[i - 1][0], y - middle[i - 1][1]) : 0);
    open ??= rows.length - 1;
    const fall = along.map((value, i) => i <= open ? (drop ?? 1) * value / along[open] : drop + (1 - drop) * (value - along[open]) / (length - along[open]));
    return { ...shape, centre, x: end, y: pivot.y - inner - lane, width: pivot.x + inner + lane - end, depth: top - pivot.y + inner + lane,
      path: { left, right, middle, fall, open, covered: open < rows.length - 1 } };
  };
  const parkingRamps = [
    rampShape({ centre: { x: 13, y: 7.6 }, top: 9.5, end: 9.6, pivot: { x: 11, y: 5.7 }, inner: 0.5, lane: 3, open: 4, drop: 2.3 / 3 }),
    // v1.1.2, kept for saved exercises: a 4 m lane, open from end to end.
    rampShape({ centre: { x: 13.18, y: 5.02 }, top: 9, end: 8, pivot: { x: 11.2, y: 7 }, inner: 0.8, lane: 4 }),
  ];
  const rampShapeOf = port => port.kind === "vertical" && port.id.startsWith("parking-link-") &&
    parkingRamps.find(({ centre }) => port.center.x === centre.x && port.center.y === centre.y) || null;
  function rampPiece(scenario, room) {
    const ramps = scenario.building.openings.filter(port => rampShapeOf(port) && [port.a, port.b].includes(room.id));
    if (!ramps.length) return;
    const { x, y, width, depth, path } = rampShapeOf(ramps[0]);
    return { kind: "ramp", x, y, width, depth, rise: 3, path,
      up: ramps.some(port => port.a === room.id), down: ramps.some(port => port.b === room.id) };
  }
  // North row beside the covered ramp. Cars may park on the slab above the turn, below the light wells,
  // whose sills are 1.6 m high, and beside the door of the blind room.
  const rampStalls = (ramp, room) => [...ramp.up ? [] : [0, 2.5, 5], 10.5, 13, 15.5].map(x => room.x + x);
  // Vehicles go up and down the same lane, so each arrow has two heads.
  function drawTurningRamp(context, piece, scale) {
    const { left, right, middle, open, covered } = piece.path, last = left.length - 1;
    const trace = points => points.forEach(([x, y], i) =>
      context[i ? "lineTo" : "moveTo"]((x - piece.x) * scale, (y - piece.y) * scale));
    const draw = points => { context.beginPath(); trace(points); context.stroke(); };
    const outline = (from, to) => [...left.slice(from, to + 1), ...right.slice(from, to + 1).reverse()];
    const fill = (points, colour) => { context.fillStyle = colour; context.beginPath(); trace(points); context.fill(); };
    const head = ([x, y], [fx, fy]) => {
      const length = Math.hypot(x - fx, y - fy), ux = (x - fx) / length, uy = (y - fy) / length;
      draw([[x - 0.3 * ux - 0.2 * uy, y - 0.3 * uy + 0.2 * ux], [x, y], [x - 0.3 * ux + 0.2 * uy, y - 0.3 * uy - 0.2 * ux]]);
    };
    const arrow = points => { context.strokeStyle = PLAN_WALL; context.lineWidth = 1.2; draw(points); head(points[0], points[1]); head(points.at(-1), points.at(-2)); };
    const hidden = points => { context.strokeStyle = "#8c9197"; context.lineWidth = 1; context.setLineDash([5, 4]); draw([...points, points[0]]); context.setLineDash([]); };
    if (!covered) {
      fill(outline(0, last), "#f6f7f8");
      context.strokeStyle = PLAN_LINE;
      for (const i of [0, last]) draw([left[i], right[i]]);
      context.strokeStyle = PLAN_WALL;
      context.lineWidth = 1.4;
      draw(left); draw(right);
      arrow(middle.slice(1, -1));
      return;
    }
    if (piece.up) { // the turn of the upper ramp reaches this floor
      fill(outline(open, last), "#f6f7f8");
      context.strokeStyle = PLAN_WALL;
      context.lineWidth = 1.4;
      draw([...outline(open, last), left[open]]);
      arrow(middle.slice(open + 5, -1));
    } else hidden(outline(open, last));
    if (piece.down) { // opening in this floor
      fill(outline(0, open), "#e3e7eb");
      context.strokeStyle = PLAN_WALL;
      context.lineWidth = 2;
      draw([left[0], left[open], right[open], right[0]]);
      const [x, from] = middle[0], to = middle[open][1];
      arrow([[x, from - 0.35], [x, to + 0.45]]);
    } else hidden(outline(0, open));
  }
  const isGarageDoor = opening => opening.kind === "ramp" && opening.id === "entry--1";
  const hasOpeningStateColour = opening => ["door", "window", "roof"].includes(opening.kind) || isGarageDoor(opening);
  const openingStateColour = opening => opening.fraction > 0 ? "#15734a" : "#b3262c";
  function Xb(t, n) {
    const parkingEast = t === 1 ? 23 : 22;
    const cageWidth = 3;
    const cageNorth = 7;
    const cageDepth = 6;
    let l = R1(
      `Parking ${t} niveau${t > 1 ? "x" : ""} · rampe commune`,
      n,
      t === 1
        ? "Observer le trajet des fumées dans le parking et dans le local borgne, accessible à hauteur de la place P5."
        : "Comparer les parcours dans un parking ouvert, avec places à l’échelle, allée de 6 m, sauts-de-loup et deux cages cloisonnées.",
    );
    for (let a = -t; a <= -1; a++) {
      for (let [i, u, o, f, h, r, s] of [
        ["parking", "Parking", 4, 2, parkingEast - 4, 16, "parking"],
        ["stair-a", "Cage A", 1, 7, 3, 6, "stair"],
        ["stair-b", "Cage B", parkingEast, cageNorth, cageWidth, cageDepth, "stair"],
      ])
        l.building.rooms.push({
          id: `${i}-${a}`,
          name: u,
          x: o,
          y: f,
          width: h,
          depth: r,
          floor: a,
          elevation: a * 3,
          height: UNDERGROUND_PARKING_CEILING_HEIGHT_M,
          role: s,
        });
      (Ue(l, "north", a, 4, 2, parkingEast, 2),
        Ue(l, "south", a, 4, 18, parkingEast, 18),
        Ue(l, "parking-west", a, 4, 2, 4, 18),
        Ue(l, "parking-east", a, parkingEast, 2, parkingEast, 18));
      for (let [i, u, o] of [
        ["a", 1, 4],
        ["b", parkingEast, parkingEast + cageWidth],
      ])
        (Ue(l, `cage-${i}-north`, a, u, 7, o, 7),
          Ue(l, `cage-${i}-south`, a, u, 13, o, 13),
          Ue(
            l,
            `cage-${i}-outer`,
            a,
            i === "a" ? u : o,
            7,
            i === "a" ? u : o,
            13,
          ));
      if (a === -1) { // the blind room is on the first basement only
        const roomId = `blind-room-${a}`;
        const blindRoomWidth = cageWidth + PARKING_STALL_WIDTH;
        const roomEast = parkingEast + blindRoomWidth;
        l.building.rooms.push({
          id: roomId,
          name: "Local borgne",
          x: parkingEast,
          y: 2,
          width: blindRoomWidth,
          depth: 16,
          westRecess: { width: cageWidth, from: cageNorth - 2, to: cageNorth + cageDepth - 2 },
          floor: a,
          elevation: a * 3,
          height: UNDERGROUND_PARKING_CEILING_HEIGHT_M,
          role: "room",
        });
        Ue(l, "blind-north", a, parkingEast, 2, roomEast, 2);
        Ue(l, "blind-south", a, parkingEast, 18, roomEast, 18);
        Ue(l, "blind-east", a, roomEast, 2, roomEast, 18);
        ln(
          l, "blind-door", t === 1 ? "Porte du local borgne · P5" : "Porte du local borgne", a, "parking-east",
          parkingEast, 4.5, `parking-${a}`, roomId, 1, 0, 0,
        );
      }
      const cageADoor = ln(
        l,
        "door-a",
        "Porte étanche cage A",
        a,
        "parking-west",
        4,
        PARKING_CAGE_DOOR_Y_M,
        `stair-a-${a}`,
        `parking-${a}`,
        1,
        0,
        0,
      );
      cageADoor.swingInto = cageADoor.a;
      ln(
        l,
        "door-b",
        "Porte étanche cage B",
        a,
        "parking-east",
        parkingEast,
        PARKING_CAGE_DOOR_Y_M,
        `parking-${a}`,
        `stair-b-${a}`,
        1,
        0,
        0,
      );
      if (a === -1) {
        ln(
          l,
          "entry",
          "Porte de garage",
          a,
          "south",
          13,
          18,
          null,
          "parking--1",
          0,
          -1,
          1,
          6,
        ).kind = "ramp";
        for (let [i, u] of [
          ["west", 8],
          ["east", 18],
        ])
          l.building.openings.push({
            id: `lightwell-${i}`,
            name: `Saut-de-loup ${i === "west" ? "A" : "B"}`,
            floor: a,
            kind: "lightwell",
            wallId: `wall-north-${a}`,
            center: { x: u, y: 2 },
            width: 1,
            height: 1,
            sill: 1.6,
            a: "parking--1",
            b: null,
            normal: { x: 0, y: -1 },
            fraction: 1,
            leakageArea: 0,
            rise: 4.3,
            lossFactor: 4,
          });
      }
    }
    for (let a = -t; a < -1; a++)
      for (let i of ["stair-a", "stair-b", "parking"]) {
        U1(
          l,
          `${i}-link-${a}`,
          l.building.rooms.find((o) => o.id === `${i}-${a}`),
          l.building.rooms.find((o) => o.id === `${i}-${a + 1}`),
        );
        let u = l.building.openings[l.building.openings.length - 1];
        i === "parking" &&
          ((u.name = `Rampe ${Xt(a)} → ${Xt(a + 1)}`),
          (u.center = { ...parkingRamps[0].centre }),
          (u.width = 6));
      }
    return (
      l.fans.push(Da(l, { x: 13, y: 19.7 }, -1, "mt236")),
      l.fires.push({
        id: "fire-1",
        floor: -t,
        roomId: `parking-${-t}`,
        position: { x: t > 1 ? 19 : 7, y: 10 },
        powerKW: Math.min(3e3, n * 300),
        smokeGPS: n * 0.2,
        delay: 0,
        active: !0,
      }),
      l
    );
  }
  // Plan caisson-vierge, slides 1–3. Clear spans in metres, walls represented
  // by shared edges. Only the vertical dimensions still use maritime defaults.
  const ramaModule = { short:5.86, long:9.80, width:2.24, upper:7.315-.20, height:2.39, pitch:2.591,
    cellRaise:.60, cellDoor:1.40 };
  const ramaHallName = "Grand volume";
  const ramaIsolationDoor = "f0-opening-isolation";
  const inRamaCell = fire => fire.roomId==="f0-isolated";
  // Visual lining only. Leave a gap facing the north container.
  const ramaDoorRatio = .40;
  function ramaLining(x,y,w,h,inset,gap) {
    const left=x+inset, centre=y+h/2;
    return "M"+x+" "+(centre-gap/2)+" H"+left+" V"+(y+inset)+" H"+(x+w-inset)+
      " V"+(y+h-inset)+" H"+left+" V"+(centre+gap/2)+" H"+x;
  }
  const ramaSections = { front:.72, rear:.21 };
  const defaultRamaFire = () => ({heatPct:20, pallets:2, progressive:true});
  const ramaPreset = {
    id:"rama", title:"RAMA · Caissons de formation",
    situations:{
      "rama-start":{label:"A · Foyer isolé"},
    },
    create:createRama,
  };
  function createRama() {
    const {short,long,width:w,upper,height,pitch}=ramaModule;
    const scenario=R1(ramaPreset.title,undefined,
      "Observer le foyer isolé porte fermée, puis comparer les échanges avec le caisson nord après ouverture.");
    scenario.thermalStudy="rama";
    scenario.combustionMode="oxygen-limited";
    scenario.situation="rama-start";
    scenario.view=readView({orientation:"long",line:false,position:ramaSections.rear});
    scenario.planSource={
      reference:"Plan caisson-vierge · diapositives 1 à 3 et Coupe_Caisson_RAMA_PDF · coupes 4 et 5",
      assumptions:[
        "Cotes intérieures en mètres. Les parois communes sont représentées sans épaisseur.",
        "Foyer isolé surélevé de 60 cm, sous le même plafond, avec une porte de 1,40 m de haut.",
        "HSP et dénivelé standard. Largeur du foyer isolé, longueur de la prolongation nord et porte estimées.",
        "Les foyers bleu et vert sont au RDC. Les emplacements mobiles aux étages sont libres.",
      ],
    };
    const room=(key,name,x,y,right,bottom,role="room")=>({
      key,name,role,outline:[[x,y],[right,y],[right,bottom],[x,bottom]],
    });
    const door=(key,name,roomA,roomB,x,y,width=.9,sliding=false)=>({
      key,name,kind:"door",roomA,roomB,x,y,width,sliding,fraction:0,
    });
    function level(floor,rooms,openings) {
      const profile={floor,group:"",page:floor+1,shift:[0,0],height,elevation:pitch*floor,plan:{rooms,openings}};
      const geometry=buildPlanLevel({origin:[0,0],pixelsPerMetre:1,title:ramaPreset.title},profile);
      for(const key of ["rooms","walls","openings"])scenario.building[key].push(...geometry[key]);
    }
    // The north extension is continuous on slide 1. Its length is estimated
    // from the neighbouring 6.06 m module. The green square is not dimensioned.
    const north=.68, mid=north+w, south=mid+w, landing=1.56, junction=w+3.70;
    const cellWall=w+2*short, tower=upper-w;
    const shutter=(key,name,space,x,y)=>({
      key,name,kind:"window",roomA:space,roomB:null,x,y,width:.88,
    });
    level(0,[
      room("access","Accès ouest",0,0,w,short),
      room("stairs","Escalier droit",w,north,junction,landing,"stair"),
      room("passage","Passage",w,landing,junction,mid),
      room("north","Caisson nord",junction,north,cellWall,mid),
      room("isolated","Foyer isolé",cellWall,north,cellWall+w,mid),
      room("south","Caisson sud",w,mid,w+long,south),
    ],[
      door("main","Portes écurie ouest","access",null,0,4.58,1.96),
      shutter("front","Volet ouest","access",1.55,short),
      {...door("passage","Passage libre","access","passage",w,2.16,.90,true),permanentlyOpen:true,fraction:1},
      door("slide","Paroi coulissante","access","south",w,mid+w/2,w,true),
      door("lobby","Porte de forcement","passage","south",w+.87,mid,.90),
      door("courtyard","Porte écurie sud","south",null,w+3.99,south,.98),
      door("stairs","Porte de l’escalier droit","stairs","north",junction,1.12,.75),
      door("north","Paroi pivotante","passage","north",junction,2.16,.95),
      door("east","Sortie est","north",null,12.72,mid,.98),
      door("isolation","Porte du foyer isolé","isolated","north",cellWall,north+w/2,.98),
    ]);
    level(1,[
      room("stairs","Galerie des escaliers",0,0,upper,2.55,"stair"),
      room("hall",ramaHallName,0,2.55,upper,short),
    ],[
      door("west","Porte écurie vers le palier","hall",null,0,short-.69,.98),
      door("gallery-west","Porte de forcement","stairs","hall",.95,2.55,.90),
      door("gallery-east","Galerie · porte est","stairs","hall",6.03,2.55,.98),
      shutter("front-west","Volet sud-ouest","hall",1.55,short),
      shutter("front-east","Volet sud-est","hall",upper-.69,short),
    ]);
    level(2,[
      room("tower","Caisson supérieur",tower,0,upper,short,"stair"),
    ],[
      door("terrace","Porte écurie vers la terrasse","tower",null,tower,1.91,.98),
      shutter("front","Volet sud du caisson","tower",upper-.69,short),
    ]);
    // The isolated fire stands on a raised floor under the same ceiling. Its sill is
    // measured from that floor, so the top of the door stays 2 m above the passage.
    const cell=scenario.building.rooms.find(room=>room.id==="f0-isolated");
    Object.assign(cell,{elevation:ramaModule.cellRaise,height:Math.round((height-ramaModule.cellRaise)*1000)/1000});
    scenario.building.openings.find(port=>port.id===ramaIsolationDoor).height=ramaModule.cellDoor;
    // Both ends of each internal stair share the same plan coordinates.
    for(const [floor,key,name,x,y,width] of [
      [0,"straight","Escalier droit",3.46,1.12,.8],
      [1,"spiral","Escalier hélicoïdal",upper-w/2,1.04,.85],
    ]) {
      const runM=pitch*1.25;
      scenario.building.openings.push({
        id:"rama-"+key,kind:"vertical",route:"stair",name:name+" · "+Xt(floor)+" ↔ "+Xt(floor+1),
        floor,wallId:"",a:planId(floor,"","stairs"),b:planId(floor+1,"",floor?"tower":"stairs"),
        center:{x,y},upperCenter:{x,y},normal:{x:0,y:-1},rise:pitch,runM,width,height:2,
        lossFactor:3+.35*runM/(4*width/(width+2)),sill:0,fraction:1,leakageArea:0,
      });
    }
    // Both sources emit into their actual compartment. Only the solver moves
    // combustion products through the isolation door, including after a restart.
    for(const [key,x,y] of [["south",w+long-w/2,mid+w/2],["isolated",cellWall+w/2,north+w/2]]) {
      const fire=D1(scenario,{x,y},planId(0,"",key),0);
      scenario.fires.push({...fire,active:key==="isolated",rama:defaultRamaFire()});
    }
    return scenario;
  }

  // Only used to read and explain previously saved exercises.
  const legacyThermalStudies = {
    "flashover-m12": {
      name: "Local ISO 9705 · essai M12",
      reference: "Guide de validation FDS · essai M12",
      url: "https://github.com/firemodels/fds/blob/master/Manuals/FDS_Validation_Guide/Experiment_Chapter.tex#L13-L19",
      observation: "L’essai utilisait un brûleur de 100 kW, un passage ouvert de 0,80 × 2,00 m et un revêtement en épicéa de 10 mm aux murs et au plafond. L’embrasement a été observé dans les dix premières minutes.",
      model: "Le plan, l’ouverture et la puissance nominale reprennent l’essai. La position du foyer est indicative. Le débit de fumée et la réserve sont des réglages d’exercice. Le moteur ne calcule pas la combustion de l’épicéa.",
      stages: [
        {
          title: "Accumulation de gaz chauds",
          description: "Le brûleur chauffe les gaz qui s’accumulent sous le plafond. Observe la différence entre la température de la couche haute et la moyenne du local.",
        },
        {
          title: "Échauffement de l’épicéa",
          description: "Dans l’essai, le bois qui revêt les murs et le plafond reçoit de la chaleur. ECASmoke estime le rayonnement au sol mais ne calcule pas l’échauffement de cette finition.",
        },
        {
          title: "Embrasement observé",
          description: "Le guide FDS indique un embrasement généralisé avant la fin des dix premières minutes. Le schéma illustre cette transition observée. Le moteur d’ECASmoke calcule séparément ses propres repères.",
        },
      ],
    },
    "backdraft-nist": {
      name: "Enceinte réduite · essais NIST",
      reference: "Falkenstein-Smith et coll. · essais NIST en enceinte réduite",
      url: "https://github.com/rlfalken/Backdraft_Modeling/blob/main/IAFSS_Paper/13th_iafss_latex_template_v01_clean.tex#L90-L101",
      geometrySource: "https://github.com/firemodels/fds/blob/master/Validation/NIST_Backdraft/FDS_Input_Files/Build_Input_Files/NIST_BackdraftTemplate.fds#L50-L59",
      observation: "Les essais ont mesuré la température et la composition des gaz à différentes hauteurs dans une enceinte réduite. La chronologie résume les essais où une inflammation a été observée après l’entrée d’air.",
      model: "Le plan reprend les dimensions nominales de l’enceinte. L’ouverture de 0,43 × 0,80 m vient du cas de validation FDS. La source est illustrative. Le moteur calcule les échanges d’air et l’oxygène, sans suivre le mélange inflammable ni prédire son inflammation.",
      stages: [
        {
          title: "Confinement",
          description: "Dans les essais, l’enceinte fermée contient des gaz appauvris en oxygène et des gaz combustibles. La couleur des fumées du plan ne renseigne pas sur leur inflammabilité.",
        },
        {
          title: "Entrée d’air",
          description: "Après l’ouverture, les essais montrent l’entrée d’air dans la partie basse de l’enceinte et son mélange avec les gaz présents. Le moteur d’ECASmoke estime les échanges par zone.",
        },
        {
          title: "Inflammation observée",
          description: "Dans les essais où un backdraft s’est produit, le mélange s’est enflammé rapidement et des flammes ont pu sortir de l’ouverture. Une ouverture seule ne suffit pas à conclure qu’un backdraft se produira.",
        },
      ],
    },
  };

  const previousResidentialSituations = {
    isolated: { label: "A · Foyer au parking, accès aux cages fermés" },
    stair: { label: "B · Accès ouvert vers une cage" },
    ventilation: { label: "C · Ventilation avec un ventilateur prépositionné" },
  };
  const emptySituation = { label:"A · Portes fermées, sans foyer" };
  const residentialSituations = {
    ferrajo: {
      empty: emptySituation,
      laundry: {label:"B · Buanderie B ouverte"},
      p2: {label:"C · P2, accès à la cage A ouvert"},
    },
    moliere: {
      empty: emptySituation,
      stair: previousResidentialSituations.stair,
      ventilation: previousResidentialSituations.ventilation,
    },
    levels: {
      empty: {label:"A · Portes coupe-feu ouvertes, sans foyer"},
      conventional: {label:"B · Véhicule conventionnel en feu au R-2"},
      electric: {label:"C · Véhicule électrique en feu au R-2"},
    },
  };
  function closeStartingDoors(scenario) {
    for (const opening of scenario.building.openings)
      if (!isPermanentlyOpen(opening) && (opening.kind==="door" || isGarageDoor(opening)))
        opening.fraction=0;
  }
  const planId = (floor, group, key) => `f${floor}-${group ? group + "-" : ""}${key}`;
  const ferrajoGarageId = planId(-1, "", "opening-parking-ramp");
  const canInstallSmokeStop = (scenario, opening) => opening.kind === "door" &&
    !(scenario.residentialPlan === "ferrajo" && opening.id === ferrajoGarageId);
  const CELLAR_POROSITY = 0.1;
  const cellarPartitionNote = "Les cloisons de caves en bois à claire-voie laissent passer la fumée même portes fermées. La section libre est estimée à 10 % sur une hauteur de 2 m.";

  function planTransform(reference, level, [x, y]) {
    return [
      (x + level.shift[0] - reference.origin[0]) / reference.pixelsPerMetre,
      (y + level.shift[1] - reference.origin[1]) / reference.pixelsPerMetre,
    ];
  }

  function mergePlanWalls(rooms, floor, group) {
    const lines = new Map();
    for (const room of rooms) {
      for (let [start, end] of polygonEdges(room.outline)) {
        if (isOutlineSlit(room.outline, start, end)) continue;
        if (start[0] > end[0] || (start[0] === end[0] && start[1] > end[1]))
          [start, end] = [end, start];
        const frame = segmentFrame(start, end);
        const offset = start[1] * frame.ux - start[0] * frame.uy;
        const key = [frame.ux, frame.uy, offset].map(value =>
          Math.round(value * 1e6),
        ).join("/");
        if (!lines.has(key)) lines.set(key, { origin: start, frame, intervals: [] });
        const line = lines.get(key);
        line.intervals.push([line.frame.locate(start).along, line.frame.locate(end).along]);
      }
    }
    const walls = [];
    for (const { origin, frame, intervals } of lines.values()) {
      const merged = [];
      for (const [from, to] of intervals.sort((a, b) => a[0] - b[0])) {
        const previous = merged[merged.length - 1];
        if (previous && from <= previous[1] + 1e-7) previous[1] = Math.max(previous[1], to);
        else merged.push([from, to]);
      }
      const pointAt = distance => ({
        x: origin[0] + frame.ux * distance, y: origin[1] + frame.uy * distance,
      });
      for (const [from, to] of merged) {
        walls.push({
          id: planId(floor, group, `wall-${walls.length + 1}`),
          floor, planBuilding: group, start: pointAt(from), end: pointAt(to),
        });
      }
    }
    return walls;
  }

  function buildPlanLevel(reference, level) {
    const { floor, group, plan, height, elevation } = level;
    const id = key => key === null ? null : planId(floor, group, key);
    const toWorld = point => planTransform(reference, level, point);
    const rooms = plan.rooms.map(input => {
      const outline = input.outline.map(toWorld);
      const x = Math.min(...outline.map(([x]) => x));
      const y = Math.min(...outline.map(([, y]) => y));
      const width = Math.max(...outline.map(([x]) => x)) - x;
      const depth = Math.max(...outline.map(([, y]) => y)) - y;
      return {
        id: id(input.key), name: input.name, role: input.role,
        floor, elevation, height, planBuilding: group || input.group || "", sourcePage: level.page,
        outline, x, y, width, depth,
        ...(input.unlabelled && { unlabelled: true }),
        ...(input.anchor && { routeAnchor: toWorld(input.anchor) }),
        ...(input.bays && { bays: input.bays.map(([px, py, w, d, number, back]) => {
          const [x, y] = toWorld([px, py]);
          return { x, y, width: w / reference.pixelsPerMetre, depth: d / reference.pixelsPerMetre, number, back };
        }) }),
      };
    });
    const walls = mergePlanWalls(rooms, floor, group);
    const wallFrames = walls.map(wall => ({
      wall, frame: segmentFrame([wall.start.x, wall.start.y], [wall.end.x, wall.end.y]),
    }));
    const neighbour = point => rooms.find(room => roomContains(room, point))?.id ?? null;
    const openings = plan.openings.map(input => {
      const a = id(input.roomA);
      const b = id(input.roomB);
      const width = input.width / reference.pixelsPerMetre;
      const candidates = wallFrames.flatMap(({ wall, frame }) => {
        const { along, distance } = frame.locate(toWorld([input.x, input.y]));
        if (Math.abs(distance) > 0.33 || along < width / 2 - 1e-7 ||
            along + width / 2 > frame.length + 1e-7) return [];
        const center = { x: wall.start.x + along * frame.ux, y: wall.start.y + along * frame.uy };
        const normal = { x: -frame.uy, y: frame.ux };
        const across = (side, alongOffset = 0) => neighbour({
          x: center.x + normal.x * side * 0.012 + frame.ux * alongOffset,
          y: center.y + normal.y * side * 0.012 + frame.uy * alongOffset,
        });
        const orientation = across(-1) === a && across(1) === b ? 1
          : across(1) === a && across(-1) === b ? -1 : 0;
        if (!orientation || ![-width * 0.49, width * 0.49].every(offset =>
          across(-orientation, offset) === a && across(orientation, offset) === b,
        )) return [];
        return [{ wallId: wall.id, distance: Math.abs(distance), center,
          normal: { x: normal.x * orientation, y: normal.y * orientation } }];
      }).sort((a, b) => a.distance - b.distance);
      const candidate = candidates[0];
      if (!candidate) throw new Error(`${reference.title}, niveau ${floor} ${group}, ouvrant ${input.key}`);
      const { distance, ...geometry } = candidate;
      const openingHeight = input.height ?? (input.kind === "window" ? 1.1 : input.kind === "ramp" ? 2.1 : 2);
      return {
        id: id(`opening-${input.key}`), name: input.name, kind: input.kind,
        floor, planBuilding: group, a, b, ...geometry, width, height: openingHeight,
        sill: input.kind === "window" ? 0.9 : 0, fraction: input.fraction ?? 0,
        leakageArea: 0,
        ...(input.kind === "door" && (input.sliding ? { sliding: true } : { swingInto: b ?? a })),
        ...(input.permanentlyOpen && { permanentlyOpen: true }),
      };
    });
    return { rooms, walls, openings };
  }

  const isCellarSpace = room => room.role === "cellar" || room.role === "cellar-corridor";

  function addCellarPartitions(scenario) {
    const { rooms, walls, openings } = scenario.building;
    const cellarRooms = rooms.filter(isCellarSpace);
    for (const wall of walls) {
      const floor = R(wall);
      const neighbors = cellarRooms.filter(room => R(room) === floor);
      if (neighbors.length < 2) continue;
      const frame = segmentFrame([wall.start.x, wall.start.y], [wall.end.x, wall.end.y]);
      const normal = { x: frame.uy === 0 ? 0 : -frame.uy, y: frame.ux };
      const occupied = openings.filter(opening => opening.wallId === wall.id).map(opening => {
        const { along } = frame.locate([opening.center.x, opening.center.y]);
        return [along - opening.width / 2, along + opening.width / 2];
      });
      // Split the merged wall at room boundaries and openings before checking both sides.
      const cuts = [0, frame.length, ...occupied.flat()];
      for (const room of neighbors) {
        for (const vertex of roomOutline(room)) {
          const { along, distance } = frame.locate(vertex);
          if (Math.abs(distance) < 1e-6 && along > 0 && along < frame.length) cuts.push(along);
        }
      }
      cuts.sort((a, b) => a - b);
      for (let index = 1; index < cuts.length; index++) {
        const from = cuts[index - 1];
        const to = cuts[index];
        const width = to - from;
        const mid = (from + to) / 2;
        if (width < 0.1 || occupied.some(([start, end]) => mid > start && mid < end)) continue;
        const center = { x: wall.start.x + mid * frame.ux, y: wall.start.y + mid * frame.uy };
        const [a, b] = [-1, 1].map(side => neighbors.find(room => roomContains(room, {
          x: center.x + normal.x * side * 0.012,
          y: center.y + normal.y * side * 0.012,
        })));
        if (!a || !b || a.id === b.id || (a.role !== "cellar" && b.role !== "cellar")) continue;
        openings.push({
          id: _1(scenario, "cellar-partition"), name: "Cloison de cave en bois à claire-voie",
          kind: "partition", floor, planBuilding: wall.planBuilding, wallId: wall.id,
          center, normal, a: a.id, b: b.id, width, height: Math.min(a.height, b.height, 2),
          sill: 0, fraction: 1, porosity: CELLAR_POROSITY, leakageArea: 0,
        });
      }
    }
  }

  function addFerrajoRoofVent(scenario) {
    const { rooms, openings } = scenario.building;
    const floor = 2;
    const planBuilding = "A";
    const stairId = planId(floor, planBuilding, "stair");
    const stair = rooms.find(room => room.id === stairId && R(room) === floor && room.planBuilding === planBuilding);
    if (!stair) return;

    const id = planId(floor, planBuilding, "opening-roof");
    if (!openings.some(opening => opening.id === id ||
      (opening.kind === "roof" && [opening.a, opening.b].includes(stairId)))) {
      const [x, y] = stair.routeAnchor ?? [stair.x + stair.width / 2, stair.y + stair.depth / 2];
      const center = { x, y };
      if (!roomContains(stair, center)) return;
      const height = Math.min(1, stair.height);
      openings.push({
        id, name: "Exutoire en toiture · Bâtiment A · R+2", kind: "roof", floor, planBuilding,
        wallId: "", center, width: 1, height, sill: stair.height - height,
        a: stairId, b: null, normal: { x: 0, y: -1 }, fraction: 0, leakageArea: 0,
        rise: stair.height / 2,
      });
    }

    const assumptions = scenario.planSource?.assumptions;
    if (!Array.isArray(assumptions)) return;
    const previous = assumptions.indexOf("Les coupoles des cages au R+2 ne sont pas considérées comme exutoires, leur ouvrabilité n’étant pas précisée.");
    if (previous !== -1) assumptions.splice(previous, 1, "L’ouvrabilité des coupoles des cages au R+2 est inconnue.");
    const note = "L’exutoire d’exercice dans la cage A au R+2 mesure 1 m² dans le plan type.";
    if (!assumptions.includes(note)) assumptions.push(note);
  }

  function createResidentialScenario(referenceId, situation = "empty") {
    // Older catalogue keys are still accepted by callers and by JSON import.
    if (situation==="isolated") situation="empty";
    if (referenceId==="ferrajo" && situation==="stair") situation="laundry";
    if (referenceId==="ferrajo" && situation==="ventilation") situation="p2";
    const reference = residentialPlans[referenceId];
    const scenario = R1(presetById(referenceId).title, undefined, reference.objectives.join(" "));
    scenario.residentialPlan = referenceId;
    scenario.planSource = {
      reference: reference.source, assumptions: [...reference.assumptions, cellarPartitionNote],
      connections: "Sections des marches et des gaines, développés et résistances estimés pour le réseau de ventilation.",
    };
    scenario.situation = situation;
    scenario.combustionMode = "oxygen-limited";
    for (const profile of reference.floors) {
      const level = buildPlanLevel(reference, profile);
      for (const key of ["rooms", "walls", "openings"]) scenario.building[key].push(...level[key]);
    }
    if (referenceId === "ferrajo") addFerrajoRoofVent(scenario);
    addCellarPartitions(scenario);
    const rooms = new Map(scenario.building.rooms.map(room => [room.id, room]));
    const routeFloorLabel = floor => referenceId === "moliere" ? planFloorLabel(scenario, floor)
      : reference.floorLabels?.[floor] ?? Xt(floor);
    for (const route of reference.routes) {
      const stops = route.stops.map(([floor, key, group = ""]) => rooms.get(planId(floor, group, key)));
      const clearance = route.type === "stair" ? [1.2, 2]
        : route.type === "car-lift" ? [2.25, 2.1] : route.type === "ramp" ? [6, 2.1]
        : route.type === "vent" ? [1, 1] : [1.2, 1.4];
      const stopCenter = room => {
        const [x, y] = room.routeAnchor ?? [room.x + room.width / 2, room.y + room.depth / 2];
        return {x, y};
      };
      for (let index = 1; index < stops.length; index++) {
        const lower = stops[index - 1];
        const upper = stops[index];
        const center = stopCenter(lower);
        const upperCenter = stopCenter(upper);
        const rise = upper.elevation - lower.elevation;
        const runM = Math.hypot(
          center.x - upperCenter.x, center.y - upperCenter.y,
          rise * (route.type === "stair" ? 1.25 : route.type === "ramp" ? 7 : 1),
        );
        const width = clearance[0];
        const height = clearance[1];
        const hydraulicDiameter = 2 * width * height / (width + height);
        scenario.building.openings.push({
          id: planId(lower.floor, "", `route-${route.key}`),
          kind: "vertical", route: route.type,
          name: `${route.name} · ${routeFloorLabel(lower.floor)} ↔ ${routeFloorLabel(upper.floor)}`,
          floor: lower.floor, planBuilding: lower.planBuilding, wallId: "",
          a: lower.id, b: upper.id, center, upperCenter,
          normal: {x:0,y:-1}, width, height, sill: 0, fraction: 1, leakageArea: 0,
          rise, runM, lossFactor: 1 + (route.type === "stair" ? 2 : 0.5) + 0.35 * runM / hydraulicDiameter,
        });
      }
    }
    for (const {floor, key, name, width, outletHeight} of reference.roofVents ?? []) {
      const shaft = rooms.get(planId(floor, "", key));
      const [x, y] = shaft.routeAnchor;
      scenario.building.openings.push({
        id:planId(floor, "", `opening-roof-${key}`), name, kind:"roof", floor, planBuilding:"", wallId:"",
        center:{x,y}, width, height:1, sill:shaft.height - 1, a:shaft.id, b:null,
        normal:{x:0,y:-1}, fraction:0, leakageArea:0, rise:shaft.height / 2, outletHeight,
      });
    }
    if (situation==="empty") {
      closeStartingDoors(scenario);
      for (const [floor, key] of reference.openAtStart ?? [])
        scenario.building.openings.find(item => item.id === planId(floor, "", `opening-${key}`)).fraction = 1;
      scenario.objective=referenceId==="levels"
        ? "Repérer les accès et préparer un exercice sans foyer. Les portes coupe-feu sont ouvertes, les autres portes fermées."
        : "Repérer les accès et préparer un exercice sans foyer, portes fermées.";
      return scenario;
    }
    if (referenceId==="levels") {
      closeStartingDoors(scenario);
      for (const item of scenario.building.openings)
        if (/-opening-(vent|fire-door-(north|south))$/.test(item.id)) item.fraction = 1;
      const room = scenario.building.rooms.find(item => item.id === planId(-2, "", "park-se"));
      const bay = room.bays[2];
      scenario.fires.push(createVehicleFire(situation,
        {x:bay.x + bay.width / 2, y:bay.y + bay.depth / 2}, room.id, -2));
      scenario.objective = "Suivre les fumées d’un feu de véhicule au R-2, puis agir sur les portes coupe-feu et l’exutoire.";
      return scenario;
    }
    const opening = (floor, group, key) =>
      scenario.building.openings.find(item => item.id === planId(floor, group, `opening-${key}`));
    if (referenceId==="ferrajo") {
      closeStartingDoors(scenario);
      const laundry=situation==="laundry";
      const room=scenario.building.rooms.find(r=>r.id===(laundry?"f-1-B-laundry":"f-1-parking"));
      const area=laundry ? room : room.bays.find(b=>b.number===2);
      const position={x:area.x+area.width/2,y:area.y+area.depth/2};
      const fire=D1(scenario,position,room.id,-1);
      if (!laundry) Object.assign(fire,{powerKW:1800,smokeGPS:1.08,fuelMJ:900});
      scenario.fires.push(fire);
      opening(-1,"",laundry?"B-laundry-door":"parking-A").fraction=1;
      scenario.objective=laundry
        ? "Suivre les fumées de la buanderie B vers le sas et la cage B. Seule la porte de la buanderie est ouverte."
        : "Suivre les fumées depuis la place P2 vers le sas et la cage A. La porte du garage reste fermée.";
      return scenario;
    }
    const [floor, key, point] = reference.fire;
    const [x, y] = planTransform(reference, reference.floors.find(item => item.floor === floor), point);
    scenario.fires.push({
      id: "fire-1", roomId: planId(floor, "", key), floor, position: { x,y },
      powerKW: 1800, smokeGPS: 1.08, fuelMJ: 900, delay: 0, active: true,
    });
    opening(floor, "", reference.access).fraction = 1;
    if (situation === "ventilation") {
      const target = opening(-2, "", "car-lift-door");
      opening(0, "", "north-entrance").fraction = 1;
      opening(-1, "", "car-lift-door").fraction = 1;
      target.fraction = 1;
      const fan = Da(scenario, {
        x: target.center.x - target.normal.x * 1.5,
        y: target.center.y - target.normal.y * 1.5,
      }, target.floor, "mt236");
      fan.angle = (Math.atan2(target.normal.y, target.normal.x) * 180 / Math.PI + 360) % 360;
      scenario.fans.push(fan);
    }
    return scenario;
  }

  function withStartingSituations(preset, {
    fireDoorId, fireObjective, startLabel = "A · Portes fermées, sans foyer",
    exerciseLabel, configureExercise, alternate, configureStart,
  } = {}) {
    const start = `${preset.id}-start`;
    const exercise = `${preset.id}-fire`;
    return {
      ...preset,
      exerciseSituation: exercise,
      situations: {
        [start]: { label: startLabel },
        [exercise]: { label: exerciseLabel ?? (fireDoorId ? "B · Foyer et porte ouverte" : "B · Foyer et ventilateur") },
        ...(alternate ? { [alternate.id]: { label: alternate.label } } : {}),
      },
      create(situation = start) {
        const scenario = preset.create();
        const hasFire = situation === exercise || (alternate !== undefined && situation === alternate.id);
        scenario.combustionMode = "oxygen-limited";
        scenario.situation = situation;
        if (hasFire && !fireDoorId) {
          configureExercise?.(scenario);
          return scenario;
        }
        scenario.objective = hasFire ? fireObjective
          : "Placer un foyer ou un ventilateur et régler les ouvrants.";
        scenario.fans = [];
        if (!hasFire) {
          scenario.fires = [];
          closeStartingDoors(scenario);
          configureStart?.(scenario);
          return scenario;
        }
        for (const opening of scenario.building.openings) {
          if (opening.kind === "door")
            opening.fraction = opening.id === fireDoorId ? 1 : 0;
        }
        return scenario;
      },
    };
  }

  function setGroundFloorAccess(scenario) {
    for (const port of scenario.building.openings) {
      if (port.id === "entry-0") port.fraction = 0;
      if (port.id === "stair-door-0") port.fraction = 1;
    }
  }
  const kitchenExercise = {
    startLabel: "A · Sans foyer, accès à la cage ouvert",
    configureStart: setGroundFloorAccess,
    exerciseLabel: "B · Cuisine B au R+1",
    alternate: { id: failedVentSituation, label: "C · Canapé du séjour A au R+1" },
    configureExercise(scenario) {
      setGroundFloorAccess(scenario);
      const inLivingA = scenario.situation === failedVentSituation;
      const [fire] = scenario.fires;
      const room = scenario.building.rooms.find(room => room.id === (inLivingA ? "west-1-hall" : "east-1-hall"));
      fire.floor = R(room);
      fire.roomId = room.id;
      if (inLivingA) {
        const sofa = apartmentFurnishings(scenario, room).find(piece => piece.kind === "sectional");
        fire.position = { x: sofa.x + sofa.width / 2, y: sofa.y + sofa.depth / 2 };
      } else {
        const kitchen = scenario.building.openings.find(port => port.id === "window-kitchen-east-1");
        fire.position = { x: kitchen.center.x + .45, y: kitchen.center.y + 2 };
      }
      for (const port of scenario.building.openings) {
        if (port.id === "inside-west-1-bed") port.fraction = 0;
        if (port.id === "door-a-1") port.fraction = inLivingA ? 1 : 0;
        if (port.id === "door-b-1") port.fraction = inLivingA ? 0 : 1;
        if (port.id === "stair-door-1") port.fraction = 1;
      }
      scenario.objective = inLivingA
        ? "Suivre les fumées du séjour A au R+1 vers le palier et la cage d’escalier."
        : "Suivre les fumées de l’appartement B au R+1 vers le palier et la cage d’escalier.";
    },
  };

  const isBlindRoomExercise = scenario => /^parking-[13]-false-blind$/.test(scenario.situation);
  const isBlindDoor = port => port.id === "blind-door--1" && port.b === "blind-room--1";
  function configureBlindRoom(scenario) {
    closeStartingDoors(scenario);
    for (const port of scenario.building.openings)
      if (isBlindDoor(port)) port.fraction = 1;
    const room = scenario.building.rooms.find(item => item.id === "blind-room--1");
    Object.assign(scenario.fires[0], {roomId:room.id, floor:-1, position:{x:room.x+4,y:10}, powerKW:2100, smokeGPS:1.4});
    scenario.fans = [];
    scenario.objective = "Observer les fumées du local borgne dans le parking, porte de garage fermée.";
  }

  const numberedScenarioTitle = (number, title) => `${String(number).padStart(2, "0")} · ${title}`;
  const apartmentPreset = withStartingSituations({
    id: "apartment",
    title: "Appartement — initiation",
    create: () => {
      const scenario = Bi();
      scenario.name = "Appartement · initiation";
      scenario.difficulty = 1;
      scenario.fires[0].powerKW = 500;
      scenario.fires[0].smokeGPS = 0.3;
      return scenario;
    },
  }, {
    fireDoorId: "d-bedroom",
    fireObjective: "Observer la propagation des fumées de la chambre 1 vers le couloir.",
  });
  const propaneCoReference = "https://github.com/firemodels/fds/blob/master/Manuals/FDS_User_Guide/FDS_User_Guide.tex#L4839-L4845";
  // Convert the FDS example's 0.02 kg CO/kg fuel and 46,460 kJ/kg to g CO/kJ.
  const propaneCoGPerKJ = 1000 * 0.02 / 46460;
  // Upholstered furniture, the standard fire of every room except parkings and the RAMA.
  // Soot: 0.07 kg/kg, the value BRANZ SR185 recommends for upholstered furniture (measured
  // mean 0.027 to 0.040). CO: 0.04 kg/kg, same report. Both over its 20 MJ/kg.
  // Extinction: sofas went out at 18 to 19 % O₂ measured at the base of the fire, and kitchen
  // cabinets at 16 % (NCJRS 230164). The engine only knows the room average, hence 16 %.
  const upholstery = { name:"Mobilier rembourré", heatMJPerKg:20, sootGPerMJ:3.5, coGPerMJ:2, extinctionOxygen:16 };
  const usesUpholstery = fire => fire.fuel === "upholstery" && fire.rama === undefined && fire.vehicle === undefined;
  const upholsterySmokeGPS = powerKW => upholstery.sootGPerMJ * powerKW / 1000;
  function furnishFire(fire) {
    fire.fuel = "upholstery";
    fire.smokeGPS = upholsterySmokeGPS(fire.powerKW);
    return fire;
  }
  // Older exercises carry no fuel and keep their former yields and limit.
  function furnishFires(scenario) {
    for (const fire of scenario.fires) {
      const room = scenario.building.rooms.find(item => item.id === fire.roomId);
      if (!fire.rama && !fire.vehicle && room?.role !== "parking") furnishFire(fire);
    }
    return scenario;
  }
  const nominalCoGPerKJ = fire => usesUpholstery(fire) ? upholstery.coGPerMJ / 1000 : propaneCoGPerKJ;
  function createCoSource(fire) {
    if (usesUpholstery(fire)) return {
      fireId: fire.id,
      emissionGPerS: fire.powerKW * nominalCoGPerKJ(fire),
      reference: `BRANZ SR185, mobilier rembourré. Rendement de 0,04 kg/kg et chaleur de combustion de 20 MJ/kg. Débit de CO fixe calculé pour une puissance de référence de ${fire.powerKW} kW.`,
    };
    return {
      fireId: fire.id,
      emissionGPerS: fire.powerKW * propaneCoGPerKJ,
      reference: `Guide NIST FDS, exemple propane. Rendement post-flamme de 0,02 kg/kg et chaleur de combustion de 46 460 kJ/kg. Débit de CO fixe calculé pour une puissance de référence de ${fire.powerKW} kW. ${propaneCoReference}`,
    };
  }
  // Display numbers are independent of the stable IDs used in exercise files.
  const hiddenPresets = new Set(["housing-true-false","housing-false-false","housing-false-true","parking-1-false"]);
  let standardNumber = 0;
  var Yi = [
    apartmentPreset,
    ...[
      [true, false, 3, "Cage cloisonnée · sans toiture"],
      [true, true, 4, housingTitle],
      [false, false, 5, "Cage ouverte · sans exutoire"],
      [false, true, 6, "Cage ouverte · avec exutoire"],
    ].map(([partitioned, roof, difficulty, title]) => withStartingSituations({
      id: `housing-${partitioned}-${roof}`,
      title,
      create: () => Vb(partitioned, roof, difficulty),
    }, partitioned && roof ? kitchenExercise : roof ? undefined : {
      fireDoorId: "inside-west-0-bed",
      fireObjective: "Observer la propagation des fumées de la chambre A vers le séjour et le hall de l’appartement au RDC.",
    })),
    ...[[1, 7], [3, 9]].map(([levels, difficulty]) => withStartingSituations({
      id: `parking-${levels}-false`,
      title: `Parking ${levels} ${levels === 1 ? "niveau" : "niveaux"} · accès commun`,
      create: () => Xb(levels, difficulty),
    }, {
      exerciseLabel: "B · Foyer et cage A ouverte",
      alternate: {id:`parking-${levels}-false-blind`, label:"C · Feu dans le local borgne"},
      configureExercise(scenario) {
        if (isBlindRoomExercise(scenario)) return configureBlindRoom(scenario);
        scenario.fans = scenario.fans.filter(fan => R(fan) !== -1);
        for (const opening of scenario.building.openings) {
          if (opening.kind === "door" && opening.id.startsWith("door-a-")) opening.fraction = 1;
          if (levels === 1 && isGarageDoor(opening)) opening.fraction = 0;
        }
        scenario.objective = levels === 1
          ? "Observer les fumées vers la cage A avec la porte de garage fermée."
          : "Observer les fumées dans la cage A avec ses portes ouvertes à tous les niveaux.";
      },
    })),
    ...Object.entries(residentialPlans).map(([id, reference]) => ({
      id, title: reference.title, situations: residentialSituations[id],
      create: situation => createResidentialScenario(id, situation),
    })),
    ramaPreset,
  ].map(preset => ({...preset, create: key => furnishFires(preset.create(key))})).map(preset => {
    if (hiddenPresets.has(preset.id)) return {...preset, number:null, title:"Archive · "+preset.title};
    const number = preset.id === ramaPreset.id ? 10 : ++standardNumber;
    return {...preset, number, title:numberedScenarioTitle(number,preset.title)};
  });
  const presetById = id => Yi.find(preset => preset.id === id);
  function startingPresetFor(scenario) {
    const reference = scenario.residentialPlan ?? scenario.thermalStudy;
    // Keep old RAMA exercises importable without presenting them as situation A.
    if (reference === ramaPreset.id && !hasOwnKey(ramaPreset.situations, scenario.situation)) return;
    if (reference) return presetById(reference);
    if (typeof scenario.situation !== "string") return;
    return Yi.find(preset => preset.exerciseSituation &&
      hasOwnKey(preset.situations, scenario.situation));
  }
  // Keep the original situation IDs for saved files, guides and simulation rules.
  function exercisePreset(preset) {
    const entries=Object.entries(preset.situations).filter(([key]) =>
      key !== "empty" && key !== preset.id+"-start");
    const situations=Object.fromEntries(entries.map(([key,item],index)=>[
      key,{...item,label:item.label.replace(/^[A-Z] · /,String.fromCharCode(65+index)+" · ")}
    ]));
    return {...preset,situations,create:(key=entries[0][0])=>preset.create(key)};
  }
  function displayedPreset(scenario) {
    const preset=startingPresetFor(scenario);
    return preset && scenario.exerciseStart ? exercisePreset(preset) : preset;
  }
  // Standard mode always starts from the first situation and shows no letter.
  function situationLabel(scenario) {
    const label = displayedPreset(scenario)?.situations[scenario.situation]?.label;
    return scenario.exerciseStart || scenario.thermalStudy ? label : label?.replace(/^[A-Z] · /, "");
  }
  function presetsForMode(mode) {
    const presets=Yi.filter(({ id }) => !hiddenPresets.has(id) && (id === ramaPreset.id) === (mode === "expert"));
    return mode==="exercise" ? presets.map(exercisePreset).filter(({situations}) => Object.keys(situations).length) : presets;
  }
  function buildingSectionLayout({ rooms, openings }) {
    const rama = openings.some(port=>port.id==="rama-straight");
    const caves = connectedCellarGroups({ rooms, openings });
    const cellarRoomIds = new Set(caves.flatMap(group => group.rooms.map(room => room.id)));
    const volumes = [
      ...rooms.filter(room => !cellarRoomIds.has(room.id)).map(room => ({ anchor: room, name: room.name, rooms: [room] })),
      ...caves,
    ];
    const volumesByLevel = new Map();
    for (const volume of volumes) {
      const level = R(volume.anchor);
      if (!volumesByLevel.has(level)) volumesByLevel.set(level, []);
      volumesByLevel.get(level).push(volume);
    }
    const volumesPerLevel = Math.max(...Array.from(volumesByLevel.values(), items => items.length));
    const spreadAcrossPlan = volumesPerLevel > 4;
    const columnCount = spreadAcrossPlan ? 3 : volumesPerLevel;
    const left = Math.min(...rooms.map(room => room.x));
    const width = Math.max(...rooms.map(room => room.x + room.width)) - left;
    const centreX = volume => (Math.min(...volume.rooms.map(r=>r.x)) + Math.max(...volume.rooms.map(r=>r.x+r.width)))/2;
    const centreY = volume => (Math.min(...volume.rooms.map(r=>r.y)) + Math.max(...volume.rooms.map(r=>r.y+r.depth)))/2;
    // Rooms behind each other can have windows on opposite sides of the plan.
    // Anchor their order to the middle of their actual facade openings.
    const windowPositions = new Map();
    for (const port of openings) {
      if (port.kind !== "window") continue;
      const id = port.a ?? port.b;
      if (!windowPositions.has(id)) windowPositions.set(id, []);
      windowPositions.get(id).push(port.center.x);
    }
    const projectedX = new Map(volumes.map(volume => {
      const xs = volume.rooms.flatMap(room => windowPositions.get(room.id) ?? []);
      return [volume, xs.length ? (Math.min(...xs)+Math.max(...xs))/2 : centreX(volume)];
    }));
    const destinationColumns = new Map();
    const buildingLeftEdges = new Map();
    for (const { planBuilding, x } of rooms) {
      if (planBuilding) buildingLeftEdges.set(planBuilding, Math.min(x, buildingLeftEdges.get(planBuilding) ?? Infinity));
    }
    const buildingColumns = new Map();
    if (spreadAcrossPlan && buildingLeftEdges.size === 2) {
      const [[west], [east]] = [...buildingLeftEdges].sort((a, b) => a[1] - b[1]);
      buildingColumns.set(west, 0);
      buildingColumns.set(east, 2);
    }

    const levels = Array.from(volumesByLevel, ([level, levelVolumes]) => {
      const columns = Array.from({ length: columnCount }, () => ({ volumes: [], links: [] }));
      // The standard housing plans separate the two apartments with the staircase and landing.
      const stairCore = rooms.find(room => room.id === `stair-${level}` && room.role === "stair");
      // Within each residential building, place the two apartments on opposite sides of the core.
      levelVolumes.sort((a,b) => projectedX.get(a)-projectedX.get(b) || centreY(a)-centreY(b));
      levelVolumes.forEach((volume, index) => {
        const x = projectedX.get(volume);
        let columnIndex = index;
        if (spreadAcrossPlan) {
          const buildingColumn = buildingColumns.get(volume.anchor.planBuilding);
          if (rama && volume.anchor.role==="stair") columnIndex=1;
          else if (buildingColumn !== undefined) columnIndex = buildingColumn;
          else if (stairCore) columnIndex = x < stairCore.x ? 0 : x > stairCore.x + stairCore.width ? 2 : 1;
          else columnIndex = Math.min(columnCount - 1, Math.floor((x - left) / width * columnCount));
        }
        const column = columns[columnIndex];
        column.volumes.push(volume);
        for (const room of volume.rooms) destinationColumns.set(room.id, { column, room });
      });
      return { level, columns };
    }).sort((a, b) => b.level - a.level);

    for (const opening of openings) {
      if (opening.kind !== "vertical") continue;
      const destination = destinationColumns.get(opening.b);
      if (!destination) continue;
      const { column, room } = destination;
      const name = room.role === "parking" ? "Rampe"
        : opening.route ? opening.name.split(" · ")[0] : room.name;
      column.links.push({ opening, name });
    }
    return { levels, columnCount };
  }

  function BuildingSection({ scenario, snapshot, floor, selectedRoomId, onFloor, onRoom, parkingSection }) {
    const { building } = scenario;
    const { levels, columnCount } = (0, tt.useMemo)(() => buildingSectionLayout(building), [building]);
    const panel = (0, tt.useRef)(null);
    (0, tt.useLayoutEffect)(() => {
      const view = panel.current;
      const active = view.querySelector(".section-level.active");
      if (!active) return;
      const bounds = view.getBoundingClientRect();
      const row = (active.querySelector(".section-volume:focus") ?? active.firstElementChild).getBoundingClientRect();
      if (row.top < bounds.top || row.bottom > bounds.bottom) view.scrollTop += row.top - bounds.top - 4;
    }, [floor]);

    const roofs = building.openings.filter(opening => opening.kind === "roof");
    const roof = roofs[0];
    const lightwells = building.openings.filter(opening => opening.kind === "lightwell");
    const lightwellLevels = levels.filter(({ level }) =>
      lightwells.some(opening => R(opening) === level)).map(({ level }) => Xt(level));
    const flowById = new Map(snapshot.flows.map(flow => [flow.id, flow]));
    const hasVerticalLinks = levels.some(({ columns }) => columns.some(({ links }) => links.length > 0));
    return (0, d.jsxs)("div", {
      className: `section-view${parkingSection ? " parking-section" : ""}`,
      style: { "--section-column-count": columnCount },
      "data-column-count": columnCount,
      role: "region",
      "aria-label": "Coupe du bâtiment",
      children: [
        (0, d.jsxs)("div", {
          className: "section-heading",
          children: [
            (0, d.jsx)("strong", { children: "Coupe du bâtiment" }),
            (0, d.jsx)("span", {
              className: "section-subtitle",
              children: "Volumes de gauche à droite selon le plan",
            }),
            (0, d.jsx)("div", {
              className: "section-roof",
              style: roofs.length === 1 ? { color: openingStateColour(roof) } : undefined,
              children: roofs.length > 1
                ? roofs.map(vent => `${vent.name.split(" · ")[0]} ${vent.fraction > 0 ? "ouvert" : "fermé"}`).join(" · ")
                : roof
                ? `Exutoire ${roof.fraction > 0 ? "ouvert" : "fermé"}${roof.planBuilding ? ` · Bâtiment ${roof.planBuilding} · ${Xt(R(roof))}` : ""}`
                : lightwells.length
                  ? `${lightwells.length} sauts-de-loup sur ${lightwellLevels.join(", ")}`
                  : "Sans ouvrant en toiture",
            }),
          ],
        }),
        (0, d.jsx)("div", {
          className: "section-levels",
          ref: panel,
          children: levels.map(({ level, columns }) => (0, d.jsxs)("div", {
            children: [
              (0, d.jsxs)("div", {
                className: `section-level${level === floor ? " active" : ""}`,
                children: [
                  (0, d.jsx)("button", {
                    className: "section-floor",
                    type: "button",
                    onClick: () => onFloor(level),
                    "aria-pressed": level === floor,
                    "aria-label": `Afficher ${planFloorLabel(scenario, level)}`,
                    children: scenario.residentialPlan === "moliere" && level === 6 ? "Att."
                      : residentialPlans[scenario.residentialPlan]?.floorLabels?.[level] ?? Xt(level),
                  }),
                  (0, d.jsx)("div", {
                    className: "section-columns",
                    children: columns.map(({ volumes }, columnIndex) => (0, d.jsx)("div", {
                      className: "section-column",
                      children: volumes.map(({ anchor, name, rooms }) => {
                        const concentration = rooms.length === 1 ? snapshot.rooms[anchor.id].concentration
                          : rooms.reduce((mass, room) => mass + snapshot.rooms[room.id].massG, 0) /
                            rooms.reduce((volume, room) => volume + roomVolume(room), 0);
                        const reading = smokeConcentrationLabel(concentration);
                        const label = anchor.planBuilding && name === anchor.name ? `${name} · Bât. ${anchor.planBuilding}` : name;
                        return (0, d.jsxs)("button", {
                          className: "section-volume",
                          type: "button",
                          onClick: () => onRoom(anchor.id),
                          "aria-pressed": floor === level && rooms.some(room => room.id === selectedRoomId),
                          "aria-label": `${label}, ${planFloorLabel(scenario, level)}, ${reading}`,
                          title: label,
                          style: { backgroundColor: `rgba(80,80,84,${Math.min(0.48, concentration * 3)})` },
                          children: [
                            name,
                            (0, d.jsx)("small", { children: reading }),
                          ],
                        }, anchor.id);
                      }),
                    }, columnIndex)),
                  }),
                ],
              }),
              columns.some(({ links }) => links.length > 0) && (0, d.jsx)("div", {
                className: "section-columns section-links",
                children: columns.map(({ links }, columnIndex) => (0, d.jsx)("div", {
                  className: "section-column",
                  children: links.map(({ opening, name }) => {
                    const flow = flowById.get(opening.id);
                    const net = flow?.actualNet ?? 0;
                    const exchange = flow ? Math.min(flow.actualAB,flow.actualBA) : 0;
                    const direction = hasOpposingFlows(flow) ? "↕" : Math.abs(net) > 0.005 ? (net > 0 ? "↑" : "↓") : "·";
                    const value = Math.round((Math.abs(net) + exchange) * 3600);
                    return (0, d.jsxs)("span", {
                      title: `${opening.name} · ${Math.round(Math.abs(net) * 3600)} m³/h nets · ${Math.round(exchange * 3600)} m³/h échangés/sens`,
                      className: Math.abs(net) > 0.005 || exchange > 0.005
                        ? flow.mechanical ? "mechanical-flow" : "natural-flow"
                        : undefined,
                      children: [(0, d.jsx)("b", { children: name }), `${direction} ${value} m³/h`],
                    }, opening.id);
                  }),
                }, columnIndex)),
              }),
            ],
          }, level)),
        }),
        hasVerticalLinks && (0, d.jsx)("div", {
          className: "section-note",
          children: "↕ Échanges entre deux niveaux",
        }),
      ],
    });
  }
  function jt(t, e, n = 0) {
    return t.building.rooms.find(
      (l) => R(l) === n && roomContains(l, e),
    );
  }
  var Zs = (t) => (t * Math.PI) / 180,
    Ra = (t) => ({ x: Math.cos(Zs(t)), y: Math.sin(Zs(t)) });
  function* wallCrossings(t, e, n, l) {
    let a = { x: n.x - e.x, y: n.y - e.y },
      i = (u, o) => u.x * o.y - u.y * o.x;
    for (let u of t.building.walls.filter((o) => R(o) === l)) {
      let o = { x: u.end.x - u.start.x, y: u.end.y - u.start.y },
        f = i(a, o);
      if (Math.abs(f) < 1e-9) continue;
      let h = { x: u.start.x - e.x, y: u.start.y - e.y },
        r = i(h, o) / f,
        s = i(h, a) / f;
      if (r <= 1e-5 || r >= 1 - 1e-5 || s < 0 || s > 1) continue;
      yield { wall: u, point: { x: e.x + a.x * r, y: e.y + a.y * r } };
    }
  }
  function ks(t, e, n, l = 0) {
    for (const {wall:u, point:m} of wallCrossings(t,e,n,l)) {
      if (
        !t.building.openings.some(
          (g) =>
            g.wallId === u.id &&
            g.kind !== "partition" &&
            g.fraction > 0 &&
            (g.smokeStop ?? 0) < 1 &&
            Math.hypot(m.x - g.center.x, m.y - g.center.y) <
              (g.width * g.fraction) / 2,
        )
      )
        return !1;
    }
    return !0;
  }
  function ductOutletPoint(scenario, start, target, floor) {
    // Clicking the doorway itself places the tip just beyond it, in line with the last sleeve.
    const door = scenario.building.openings.find(port => R(port) === floor &&
      (port.kind === "door" || port.kind === "ramp") &&
      Math.hypot(target.x - port.center.x, target.y - port.center.y) <= Math.min(.4, port.width / 2));
    if (!door || !jt(scenario, start, floor)) return target;
    const dx = door.center.x - start.x, dy = door.center.y - start.y;
    const length = Math.hypot(dx, dy);
    if (!length) return target;
    const distance = door.a && door.b ? .4 : .8;
    return { x: door.center.x + distance * dx / length, y: door.center.y + distance * dy / length };
  }

  function ductRoute(scenario, fan) {
    const doors = new Set();
    if (!fan.duct) return { doors };
    let start = fan.position, floor = R(fan), inside = jt(scenario, start, floor);
    const throughDoor = "La manche doit passer par une porte ouverte. Ajoute un raccord pour contourner le mur.";
    for (const sleeve of [...(fan.duct.joints ?? []), fan.duct]) {
      const end = sleeve.outlet;
      const next = jt(scenario, end, sleeve.floor);
      if (!Jb(scenario, end, sleeve.floor))
        return { error: "Place le raccord ou la sortie de la manche au-delà du mur, en face de la porte ouverte." };
      if (floor !== sleeve.floor) {
        // A change of level joins two interior points. Exit on a separate, horizontal run.
        if (!inside || !next) return { error: "Place un raccord à l’intérieur au niveau de la porte avant de sortir la manche." };
      } else {
        let exteriorDoor = false;
        for (const {wall, point} of wallCrossings(scenario, start, end, floor)) {
          const door = scenario.building.openings.find(port => port.wallId === wall.id &&
            (port.kind === "door" || port.kind === "ramp") &&
            Math.hypot(point.x - port.center.x, point.y - port.center.y) <= port.width / 2);
          if (!door) return { error: throughDoor };
          if (!isPermanentlyOpen(door) && door.fraction <= 0)
            return { closedDoor: door.id, error: "Porte fermée · " + door.name + ". Ouvre cette porte avant de passer la manche." };
          doors.add(door.id);
          if (door.a === null || door.b === null) exteriorDoor = true;
        }
        if (Boolean(inside) !== Boolean(next) && !exteriorDoor) return { error: throughDoor };
        if (!inside && !next && !doors.size) return { error: throughDoor };
      }
      start = end;
      floor = sleeve.floor;
      inside = next;
    }
    return { doors };
  }

  function ductDoors(scenario) {
    const ids = new Set();
    for (const fan of scenario.fans) {
      if (!fan.duct) continue;
      for (const id of ductRoute(scenario, fan).doors ?? []) ids.add(id);
    }
    return ids;
  }

  function j1(t) {
    return t.fans.map((e) => {
      let n = {
        fanId: e.id,
        openingId: null,
        coupling: 0,
        head: 0,
        freeFlow: 0,
        sign: 0,
      };
      if (!e.active || e.speed <= 0 || (e.duct && nn(e) === void 0)) return n;
      if (e.duct)
        return {
          fanId: e.id,
          openingId: `duct-${e.id}`,
          coupling: 1,
          head: e.pressurePa * e.speed ** 2,
          freeFlow: (e.nominalM3H / 3600) * e.speed,
          sign: 1,
        };
      let l = jt(t, e.position, R(e))?.id ?? null,
        a = Ra(e.angle),
        u = t.building.openings
          .flatMap((o) => {
            if (
              (nl(o) && !(o.kind === "lightwell" && o.wallId)) ||
              o.kind === "partition" ||
              R(o) !== R(e) ||
              o.fraction <= 0 ||
              (o.a !== l && o.b !== l)
            )
              return [];
            let f = o.center.x - e.position.x,
              h = o.center.y - e.position.y,
              r = Math.hypot(f, h);
            if (r < 0.15 || r > 8) return [];
            let s = (f * a.x + h * a.y) / r,
              m = Math.acos(Math.max(-1, Math.min(1, s))),
              g = Zs(e.cone / 2),
              S = l === o.a ? 1 : -1,
              T = S * (o.normal.x * a.x + o.normal.y * a.y);
            if (m > g || T < 0.15 || !ks(t, e.position, o.center, R(e)))
              return [];
            let C =
              (Math.cos(((m / g) * Math.PI) / 2) * T) / (1 + (r / 2.8) ** 2);
            return [{ opening: o, distance: r, coupling: C, sign: S }];
          })
          .sort((o, f) => o.distance - f.distance)[0];
      return u
        ? {
            fanId: e.id,
            openingId: u.opening.id,
            coupling: u.coupling,
            head: e.pressurePa * e.speed ** 2 * u.coupling,
            freeFlow: (e.nominalM3H / 3600) * e.speed * u.coupling,
            sign: u.sign,
          }
        : n;
    });
  }
  var Ks = 9.81,
    G1 = 0.62,
    Js = 1e-4;
  const airDensity = celsius => 101325 / (287.05 * (273.15 + celsius));
  const pressureDrop = (edge, pressures) =>
    (pressures[edge.a]??0) - (pressures[edge.b]??0) + edge.source;
  function edgeRate(edge, dp, derivative=false) {
    // A curtain around a sleeve admits make-up air only, in the same pressure solve.
    if (edge.intakeSign && dp * edge.intakeSign < 0) return 0;
    const square = dp*dp + Js*Js;
    const gain = (dp>=0?edge.kA:edge.kB) / Math.sqrt(Math.sqrt(square));
    return derivative ? gain*(1-.5*dp*dp/square) : gain*dp;
  }
  function Kb(t, e) {
    let n = t.map((i, u) => [...i, e[u]]),
      l = e.length;
    for (let i = 0; i < l; i++) {
      let u = i;
      for (let o = i + 1; o < l; o++)
        Math.abs(n[o][i]) > Math.abs(n[u][i]) && (u = o);
      if ((([n[i], n[u]] = [n[u], n[i]]), !(Math.abs(n[i][i]) < 1e-14)))
        for (let o = i + 1; o < l; o++) {
          let f = n[o][i] / n[i][i];
          for (let h = i; h <= l; h++) n[o][h] -= f * n[i][h];
        }
    }
    let a = Array(l).fill(0);
    for (let i = l - 1; i >= 0; i--)
      Math.abs(n[i][i]) < 1e-14 ||
        (a[i] =
          (n[i][l] -
            n[i].slice(i + 1, l).reduce((u, o, f) => u + o * a[i + 1 + f], 0)) /
          n[i][i]);
    return a;
  }
  function $s(t, e, n = []) {
    let l = t.building.rooms,
      roomIndex = new Map(l.map((room, index) => [room.id, index])),
      a = (id) => roomIndex.get(id) ?? -1,
      i = t.environment.temperatureC,
      u = Ra(t.environment.windAngle),
      o = j1(t),
      f = t.fans
        .filter((v) => v.duct && v.active && v.speed > 0 && nn(v) !== void 0)
        .map((v) => ({
          id: `duct-${v.id}`,
          name: "Gaine",
          kind: "vertical",
          wallId: "",
          center: v.duct.outlet,
          normal: { x: 0, y: 1 },
          width: (Math.PI * nn(v) ** 2) / 4,
          height: 1,
          sill: 0,
          fraction: 1,
          leakageArea: 0,
          a: jt(t, v.position, R(v))?.id ?? null,
          b: jt(t, v.duct.outlet, v.duct.floor)?.id ?? null,
        }))
        .filter((v) => v.a !== v.b),
      h = [...t.building.openings, ...f],
      crossed = t.building.openings.some(port => port.smokeStop !== undefined) ? ductDoors(t) : undefined,
      outdoor = airDensity(i),
      density = l.map((room,index)=>airDensity(e[index])),
      centre = l.map(room=>roomBase(room)+room.height/2),
      gradient = density.map(rho=>t.environment.stack===false?0:Ks*(outdoor-rho)),
      cd = t.environment.discharge ?? G1,
      r = h.flatMap(port => {
        const fraction = isPermanentlyOpen(port) ? 1 : port.fraction;
        const area = (port.width * port.height * fraction * (port.kind==="partition"?port.porosity:1)
          + port.leakageArea) * (1-(port.smokeStop ?? 0));
        if (!(area>0 && Number.isFinite(area))) return [];
        const from = a(port.a), to = a(port.b);
        // The blind room has no other air inlet. Its curtain allows replacement air
        // from the parking (a) into the room (b), never a direct return of smoke.
        let intakeSign = 0;
        if (port.smokeStop !== undefined) {
          if (isBlindDoor(port)) intakeSign = 1;
          else if (crossed?.has(port.id)) {
            if (from >= 0 && to >= 0) return [];
            intakeSign = from < 0 ? 1 : -1;
          }
        }
        const room = l[from] ?? l[to];
        if (!room || from===to) return [];
        const duct = f.includes(port);
        const captures = o.filter(item=>item.openingId===port.id);
        const free = captures.reduce((sum,item)=>sum+item.freeFlow,0);
        const head = free>0 ? captures.reduce((sum,item)=>sum+item.sign*item.head*item.freeFlow,0)/free : 0;
        if (duct && !head) return [];
        let wind = 0;
        if (!duct && (from<0 || to<0)) {
          const facing = -(from>=0 ? 1 : -1)*(u.x*port.normal.x+u.y*port.normal.y);
          const cp = (facing>=0?.6:-.3)*facing**2;
          wind = (from<0?1:-1)*.5*outdoor*t.environment.windMPS**2*cp;
        }
        // An open stair, parking ramp or smoke shaft can exchange hot and cold air even when its net mass flux vanishes.
        // Two half-areas share the same pressure solve. A strong through-flow overrides the split.
        const openLink = !duct && port.kind==="vertical" && fraction>0 &&
          (port.route==="vent" || (l[from]?.role==="stair" && l[to]?.role==="stair") ||
           (l[from]?.role==="parking" && l[to]?.role==="parking" &&
            (port.route==="ramp" || port.id.startsWith("parking-link-"))));
        const unstable = openLink && t.environment.stack!==false ?
          Math.max(0,(density[to]-density[from])*Math.sign(centre[to]-centre[from])) : 0;
        const exchangeHead = 2 * (0.10/G1)**2 * Ks * unstable * Math.sqrt(area);
        const count = exchangeHead>0 ? 2 : !nl(port) && port.height>=.6 && fraction>0 &&
          Math.abs((gradient[from]??0)-(gradient[to]??0))>1e-10 ? 8 : 1;
        const resistance = rho => (duct?0:rho*(port.lossFactor??1)/(2*(cd*area)**2)) +
          (head ? Math.abs(head)/free**2 : 0);
        const rhoA=density[from]??outdoor, rhoB=density[to]??outdoor;
        const kA=1/(count*Math.sqrt(resistance(rhoA))), kB=1/(count*Math.sqrt(resistance(rhoB)));
        if (!Number.isFinite(kA+kB)) return [];
        return Array.from({length:count},(_,index)=>{
          let z = roomBase(room)+port.sill+port.height*(index+.5)/count;
          if (port.kind==="vertical") z = from>=0 && to>=0 ? (centre[from]+centre[to])/2 : centre[from]??centre[to];
          // A smoke shaft can end at a grille in the ground instead of the top of its volume.
          if (port.kind==="roof") z = roomBase(room)+(port.outletHeight ?? room.height);
          if (port.kind==="lightwell") z = roomBase(room)+room.height/2+(port.rise??room.height/2);
          const thermal = (from<0?0:gradient[from]*(z-centre[from])) -
            (to<0?0:gradient[to]*(z-centre[to]));
          const splitHead = index===0 ? exchangeHead : -exchangeHead;
          return { id:port.id,a:from,b:to,intakeSign,z,source:thermal+wind+head+splitHead,fanHead:head,
            rhoA,rhoB,kA:kA*rhoA/AIR_DENSITY_KG_M3,kB:kB*rhoB/AIR_DENSITY_KG_M3 };
        });
      }),
      s = l.length,
      m = new Set(),
      g = new Set(),
      mechanicallyVentilated = new Set();
    const edgesByRoom = l.map(() => []);
    const edgeById = new Map(), connected = new Set();
    for (const edge of r) {
      if (!edgeById.has(edge.id)) edgeById.set(edge.id, []);
      edgeById.get(edge.id).push(edge);
      if (edge.a >= 0) edgesByRoom[edge.a].push(edge);
      if (edge.b >= 0) edgesByRoom[edge.b].push(edge);
    }
    for (let v = 0; v < s; v++) {
      if (g.has(v)) continue;
      let c = [v],
        p = [],
        b = !1;
      let hasFanPressure = false;
      for (; c.length; ) {
        let z = c.pop();
        if (!g.has(z)) {
          (g.add(z), p.push(z));
          for (let w of edgesByRoom[z]) {
            if (w.fanHead !== 0) hasFanPressure = true;
            let O = w.a === z ? w.b : w.a;
            O < 0 ? (b = !0) : g.has(O) || c.push(O);
          }
        }
      }
      if (b) p.forEach(index=>connected.add(index));
      else m.add(p[0]);
      if (hasFanPressure) p.forEach((room) => mechanicallyVentilated.add(room));
    }
    // Rooms with no conducting opening have no pressure equation to solve.
    const pressureRooms = edgesByRoom.flatMap((edges, index) => edges.length ? [index] : []);
    const pressureIndex = new Map(pressureRooms.map((room, index) => [room, index]));
    let S = l.map((v, c) => !m.has(c) && Number.isFinite(n[c]) ? n[c] : 0),
      T = (v) => {
        let c = Array(s).fill(0);
        for (let p of r) {
          let b = edgeRate(p,pressureDrop(p,v));
          (p.a >= 0 && (c[p.a] += b), p.b >= 0 && (c[p.b] -= b));
        }
        return c;
      };
    for (let v = 0; v < 45; v++) {
      let c = T(S);
      if (Math.max(...c.map(Math.abs)) < 1e-8) break;
      const size = pressureRooms.length;
      let p = Array.from({ length: size }, () => Array(size).fill(0));
      for (let x of r) {
        let A = edgeRate(x,pressureDrop(x,S),true);
        const a = pressureIndex.get(x.a);
        const b = pressureIndex.get(x.b);
        if (a !== undefined) p[a][a] += A;
        if (b !== undefined) p[b][b] += A;
        if (a !== undefined && b !== undefined) {
          p[a][b] -= A;
          p[b][a] -= A;
        }
      }
      for (let x of m) {
        const index = pressureIndex.get(x);
        if (index === undefined) continue;
        p[index].fill(0);
        p[index][index] = 1;
        c[x] = S[x];
      }
      let b = Kb(
          p,
          pressureRooms.map(room => -c[room]),
        ),
        z = T(S).reduce((x, A) => x + A * A, 0),
        w = 1,
        O = S;
      for (let x = 0; x < 18; x++) {
        O = S.map((E, _) => (m.has(_) ? 0 : E + w * (b[pressureIndex.get(_)] ?? 0)));
        let A = T(O).reduce((E, _) => E + _ * _, 0);
        if (A <= z * (1 - 0.25 * w) || A < 1e-16) break;
        w /= 2;
      }
      if (!O.every(Number.isFinite)) break;
      S = O;
    }
    const residual = Math.max(...T(S).map(Math.abs));
    const converged = Number.isFinite(residual) && residual < 1e-6;
    // Legacy transport uses kg/s divided by the reference density. Actual volumes use upstream density.
    const flows = h.map(port=>{
      const edges=edgeById.get(port.id)??[];
      let ab=0,ba=0,actualAB=0,actualBA=0;
      for (const edge of edges) {
        const dp=pressureDrop(edge,S);
        const q=converged ? edgeRate(edge,dp) : 0;
        if (q>0) { ab+=q; actualAB+=q*AIR_DENSITY_KG_M3/edge.rhoA; }
        else { ba-=q; actualBA-=q*AIR_DENSITY_KG_M3/edge.rhoB; }
      }
      const first=edges[0];
      return {
        id:port.id,a:port.a,b:port.b,net:ab-ba,ab,ba,exchange:Math.min(ab,ba),
        actualAB,actualBA,actualNet:actualAB-actualBA,kgS:(ab-ba)*AIR_DENSITY_KG_M3,
        fanHead:first?.fanHead??0,
        mechanical:!!first && (mechanicallyVentilated.has(first.a)||mechanicallyVentilated.has(first.b)),
      };
    });
    return { pressures:S,flows,captures:o,residual,converged,gradient,connected };
  }
  function stackIndicators(scenario, network, temperatures) {
    const {rooms,openings}=scenario.building;
    const index=new Map(rooms.map((room,i)=>[room.id,i]));
    const links=rooms.map(()=>[]);
    const mid=rooms.map(room=>roomBase(room)+room.height/2);
    const byId=new Map(network.flows.map(flow=>[flow.id,flow]));
    for (const port of openings) {
      if(port.kind!=="vertical" || !(port.fraction>0 || port.leakageArea>0)) continue;
      const a=index.get(port.a), b=index.get(port.b);
      if(a===undefined || b===undefined || mid[a]===mid[b])continue;
      const edge={a,b,port,q:byId.get(port.id).actualNet*Math.sign(mid[b]-mid[a])};
      links[a].push(edge); links[b].push(edge);
    }
    const visited=new Set(), columns=[];
    const external=scenario.environment.temperatureC;
    const minZ=Math.min(...rooms.map(roomBase)), maxZ=Math.max(...rooms.map(r=>roomBase(r)+r.height));
    links.forEach((edges,start)=>{
      if(!edges.length || visited.has(start))return;
      const queue=[start], members=[], paths=new Set();
      while(queue.length){
        const i=queue.pop();
        if(visited.has(i))continue;
        visited.add(i); members.push(i);
        for(const edge of links[i]){paths.add(edge);queue.push(edge.a===i?edge.b:edge.a);}
      }
      members.sort((a,b)=>mid[a]-mid[b]);
      const bottom=roomBase(rooms[members[0]]), last=rooms[members.at(-1)], top=roomBase(last)+last.height;
      const mean=members.reduce((sum,i)=>sum+temperatures[i]*roomVolume(rooms[i]),0)/
        members.reduce((sum,i)=>sum+roomVolume(rooms[i]),0);
      const theoretical=Ks*(airDensity(external)-airDensity(mean))*(top-bottom);
      const rates=Array.from(paths,edge=>edge.q);
      const counterflow=Array.from(paths,edge=>byId.get(edge.port.id)).some(hasOpposingFlows);
      const up=counterflow || rates.some(q=>q>.005), down=counterflow || rates.some(q=>q<-.005);
      const roots=[];
      function root(z,i){
        if(!roots.some(entry=>Math.abs(entry.z-z)<.01))roots.push({z,id:rooms[i].id});
      }
      if (network.connected.has(start) && network.converged) {
        const p=network.pressures;
        for(const i of members){
          const g=network.gradient[i];
          if(Math.abs(g)<1e-7)continue;
          const z=mid[i]-p[i]/g;
          if(z>=roomBase(rooms[i]) && z<=roomBase(rooms[i])+rooms[i].height)root(z,i);
        }
        for(const {a,b} of paths){
          if(p[a]*p[b]>=0)continue;
          const z=mid[a]+(mid[b]-mid[a])*p[a]/(p[a]-p[b]);
          if(!roots.some(entry=>entry.z>=Math.min(mid[a],mid[b]) && entry.z<=Math.max(mid[a],mid[b])))root(z,a);
        }
      }
      columns.push({name:rooms[members[0]].name,ids:members.map(i=>rooms[i].id),mean,theoretical,roots,
        direction:up&&down?"Flux mixtes":up?"Tirage ascendant":down?"Tirage descendant":"Tirage négligeable",
        rates, portIds:Array.from(paths,edge=>edge.port.id)});
    });
    return {height:maxZ-minZ,columns};
  }

  const OXYGEN_MASS_FRACTION = 0.232;
  const AIR_DENSITY_KG_M3 = 1.2;
  const AMBIENT_OXYGEN_KG_M3 = OXYGEN_MASS_FRACTION * AIR_DENSITY_KG_M3;
  const AMBIENT_OXYGEN_MOLE_FRACTION = 0.2095;
  const OXYGEN_MOLAR_MASS_G_PER_MOL = 31.9988;
  const CO_MOLAR_MASS_G_PER_MOL = 28.0101;
  // Match the model's ambient O₂ mass fraction to dry air at 20.95 % vol.
  const REST_OF_AIR_MOLAR_MASS_G_PER_MOL =
    (1 - OXYGEN_MASS_FRACTION) * OXYGEN_MOLAR_MASS_G_PER_MOL * AMBIENT_OXYGEN_MOLE_FRACTION /
    (OXYGEN_MASS_FRACTION * (1 - AMBIENT_OXYGEN_MOLE_FRACTION));
  const REFERENCE_AIR_MOL_PER_M3 =
    AMBIENT_OXYGEN_KG_M3 * 1000 / OXYGEN_MOLAR_MASS_G_PER_MOL / AMBIENT_OXYGEN_MOLE_FRACTION;
  const HEAT_KJ_PER_KG_OXYGEN = 13100;
  const DEFAULT_FUEL_MJ = 600;
  // Covers upholstered furniture at the highest manual power, 3 000 kW.
  const MAX_SMOKE_GPS = 12;
  const MAX_FUEL_MJ = 100000;
  const SIMULATION_STEP_SECONDS = 0.1;
  const UPPER_LAYER_FRACTION = 0.3;
  const LAYER_MIXING_SECONDS = 180;
  const LAYER_EMISSIVITY = 0.8;
  const STEFAN_BOLTZMANN_KW_M2_K4 = 5.670374419e-11;
  const FLASHOVER_UPPER_C = 600;
  const FLASHOVER_FLOOR_KW_M2 = 20;
  // NIST/NRC Transient Combustibles, FDS Validation Guide, table Item_Yields,
  // "Pallet". Extrapolate the pine yields per kg consumed to a 25 kg EURO pallet.
  const euroPallet = { massKg:25, heatMJPerKg:17.2, residue:0.059, sootGPerKg:3.3, coGPerKg:31 };
  const maxPallets = Math.floor(MAX_FUEL_MJ / (euroPallet.massKg * euroPallet.heatMJPerKg));
  const usesPallets = fire => fire.rama?.pallets !== undefined && !fire.rama.manual;
  function palletLoad(count) {
    const massKg = count * euroPallet.massKg;
    const theoreticalMJ = massKg * euroPallet.heatMJPerKg;
    return { massKg, theoreticalMJ, usableMJ:theoreticalMJ * (1 - euroPallet.residue) };
  }
  // Below the limit the flames stop and only embers remain. They flare up again when air returns.
  // 12 % vol. is close to the extinction limit of published simulations. It is an exercise setting.
  const DEFAULT_EXTINCTION_OXYGEN = 12;
  const FLAME_RECOVERY_OXYGEN = 2;
  const EMBER_POWER_FRACTION = 0.02;
  // A limit set by the user applies to every fire. Otherwise it depends on the fuel.
  const extinctionOxygen = (environment, fire) => environment.extinctionOxygen ??
    (fire && usesUpholstery(fire) ? upholstery.extinctionOxygen : DEFAULT_EXTINCTION_OXYGEN);
  const extinctionLimits = scenario => [...new Set((scenario.fires.length ? scenario.fires : [undefined])
    .map(fire => extinctionOxygen(scenario.environment, fire)))].sort((a, b) => b - a);
  function oxygenResponse(oxygenPercent, oxygenRatio, limit) {
    const flame = Li((oxygenPercent - limit) / FLAME_RECOVERY_OXYGEN, 0, 1);
    const embers = limit > 0 ? EMBER_POWER_FRACTION * oxygenRatio : 0;
    return { factor: Math.max(oxygenRatio ** 2 * flame, embers), embers: flame === 0 };
  }
  // CO yields rise when air runs short. Purser et al. report a post-flashover average
  // of 0.24 g/g. The oxygen range is an illustrative choice, not a calibration.
  const UNDERVENTILATED_CO_G_PER_KG = 240;
  const PROPANE_CO_G_PER_KG = 20;
  const CO_RISE_START_OXYGEN = 18;
  const CO_RISE_END_OXYGEN = 12;
  function coYieldFactor(oxygenPercent, wellVentilatedGPerKg) {
    const shortage = Li((CO_RISE_START_OXYGEN - oxygenPercent) / (CO_RISE_START_OXYGEN - CO_RISE_END_OXYGEN), 0, 1);
    const rise = shortage * shortage * (3 - 2 * shortage);
    return 1 + rise * (UNDERVENTILATED_CO_G_PER_KG / wellVentilatedGPerKg - 1);
  }
  // Distance at which a reflecting sign is still seen through soot: S = 3 / (8.7 m²/g × g/m³),
  // the default FDS relation. Beyond 30 m the estimate has no use indoors.
  const MAX_VISIBILITY_M = 30;
  const visibilityMetres = concentration =>
    concentration > 0 ? Math.min(MAX_VISIBILITY_M, 3 / (8.7 * concentration)) : MAX_VISIBILITY_M;
  function visibilityLabel(concentration) {
    const metres = visibilityMetres(concentration);
    if (metres >= MAX_VISIBILITY_M) return "≥ 30 m";
    return metres < 0.5 ? "< 0,5 m" : `${yt(metres, metres < 10 ? 1 : 0)} m`;
  }
  // With no pallet count, keep manual values, including in older exercises.
  const fuelBudgetKJ = fire => 1000 * (usesPallets(fire)
    ? palletLoad(fire.rama.pallets).usableMJ : (fire.fuelMJ ?? DEFAULT_FUEL_MJ));

  function ramaFlameVisible(fire,snapshot) {
    if (!fire.active || snapshot.time < fire.delay || fire.powerKW === 0) return false;
    const reading = snapshot.combustion.fires[fire.id];
    return reading?.fuelRemainingMJ > 0 && (snapshot.time === 0 || reading.powerKW > 0);
  }

  function oxygenVolumePercent(oxygenKg, volume) {
    // Treat the remaining gas as a dry-air balance at the engine's reference density.
    const oxygenMassFraction = Math.min(1, Math.max(0, oxygenKg / (AIR_DENSITY_KG_M3 * volume)));
    const oxygenMoles = oxygenMassFraction / OXYGEN_MOLAR_MASS_G_PER_MOL;
    const remainingMoles = (1 - oxygenMassFraction) / REST_OF_AIR_MOLAR_MASS_G_PER_MOL;
    return 100 * oxygenMoles / (oxygenMoles + remainingMoles);
  }

  function thermalReadings(room, ambientC, totalKJ, upperKJ) {
    const heatCapacity = AIR_DENSITY_KG_M3 * 1.005 * roomVolume(room);
    const upperC = ambientC + upperKJ / (heatCapacity * UPPER_LAYER_FRACTION);
    const lowerC = ambientC +
      (totalKJ - upperKJ) / (heatCapacity * (1 - UPPER_LAYER_FRACTION));
    // View factor from the centre of the floor to the rectangular layer above.
    const distance = room.height * (1 - UPPER_LAYER_FRACTION);
    const x = room.width / (2 * distance);
    const y = room.depth / (2 * distance);
    const sx = Math.hypot(1, x);
    const sy = Math.hypot(1, y);
    const viewFactor = (2 / Math.PI) *
      (x / sx * Math.atan(y / sx) + y / sy * Math.atan(x / sy));
    const floorFluxKWm2 = viewFactor * LAYER_EMISSIVITY * STEFAN_BOLTZMANN_KW_M2_K4 *
      Math.max(0, (upperC + 273.15) ** 4 - (lowerC + 273.15) ** 4);
    return {
      upperC,
      lowerC,
      floorFluxKWm2,
      flashoverIndicatorsReached:
        upperC >= FLASHOVER_UPPER_C && floorFluxKWm2 >= FLASHOVER_FLOOR_KW_M2,
    };
  }

  // Exercise profile, not a measured pallet fire. Use active time per fire
  // so late placement and toggling do not skip the ignition phase.
  const progressiveFire = fire => usesPallets(fire) && fire.rama.progressive === true;

  // Free-burning passenger cars. Peak, time to peak and energy are averages of published
  // tests with cabin ignition (doi 10.1007/s10694-025-01701-5, appendix C). CO per MJ averages
  // INERIS (Lecocq et al., 2012) and RISE 2020:90. Soot per MJ comes from RISE 2020:90.
  // The heat of combustion only converts CO per MJ to CO per kg of fuel.
  const vehicleHeatMJPerKg = 25;
  const vehicleFires = {
    conventional: {name:"Véhicule conventionnel", powerKW:4240, peakSeconds:1460, fuelMJ:5970,
      sootGPerMJ:1.5, coGPerMJ:1.5},
    electric: {name:"Véhicule électrique", powerKW:5670, peakSeconds:1700, fuelMJ:6850,
      sootGPerMJ:2.3, coGPerMJ:1.5},
  };
  const vehicleOf = fire => fire.vehicle === undefined ? undefined : vehicleFires[fire.vehicle];
  function createVehicleFire(vehicle, position, roomId, floor) {
    const {powerKW, fuelMJ, sootGPerMJ} = vehicleFires[vehicle];
    return {id:"fire-1", vehicle, position, roomId, floor, powerKW, fuelMJ,
      smokeGPS:sootGPerMJ * powerKW / 1000, delay:0, active:true};
  }
  // Quadratic growth to the peak, then power falls with the remaining fuel.
  // In open air this gives an exponential decay that releases the whole energy.
  function vehicleCurve(vehicle, seconds, remainingKJ) {
    if (remainingKJ <= 0) return {phase:"Épuisé", factor:0};
    const {powerKW, peakSeconds, fuelMJ} = vehicle;
    const growth = Math.min(1, (seconds / peakSeconds) ** 2);
    const decay = remainingKJ / (1000 * fuelMJ - powerKW * peakSeconds / 3);
    if (decay < growth) return {phase:"Décroissance", factor:decay};
    return {phase:growth < 1 ? "Croissance" : "Plein développement", factor:growth};
  }
  function palletCurve(seconds, fraction) {
    if (fraction <= 0) return {phase:"Épuisé", factor:0};
    const growth = seconds < 10 ? seconds / 1000 : Math.min(1, (seconds / 100) ** 2);
    const decay = Math.sqrt(fraction / .2);
    if (decay < growth) return {phase:"Décroissance", factor:decay};
    return {phase:seconds < 10 ? "Allumage" : seconds < 100 ? "Croissance" : "Plein développement", factor:growth};
  }

  function initializeCombustion(rooms) {
    const oxygen = rooms.map((room) => roomVolume(room) * AMBIENT_OXYGEN_KG_M3);
    return {
      oxygen,
      initialOxygenKg: oxygen.reduce((total, mass) => total + mass, 0),
      suppliedOxygenKg: 0,
      exhaustedOxygenKg: 0,
      consumedOxygenKg: 0,
      fuelUsedKJ: new Map(),
      burningSeconds: new Map(),
      lastStep: new Map(),
      upperHeatKJ: rooms.map(() => 0),
    };
  }

  function burnFires(
    state, fires, roomIndices, volumes, start, duration, smoke, heat, upperHeat, sourceRates, emitProducts, environment,
  ) {
    // Allocate the same fraction of the remaining oxygen to each competing fire.
    const oxygenRatios = state.oxygen.map((mass, index) =>
      Math.min(1, mass / (volumes[index] * AMBIENT_OXYGEN_KG_M3)),
    );
    const oxygenDemand = volumes.map(() => 0);
    const requests = [];
    for (const fire of fires) {
      const activeSeconds = Math.max(0, start + duration - Math.max(start, fire.delay));
      if (!fire.active || !activeSeconds || fire.powerKW === 0) continue;
      const room = roomIndices.get(fire.roomId);
      const usedEnergy = state.fuelUsedKJ.get(fire.id) ?? 0;
      const budget = fuelBudgetKJ(fire);
      const remainingEnergy = Math.max(0, budget - usedEnergy);
      let factor = 1;
      const vehicle = vehicleOf(fire);
      if (vehicle || progressiveFire(fire)) {
        const elapsed = state.burningSeconds.get(fire.id) ?? 0;
        factor = (vehicle ? vehicleCurve(vehicle, elapsed + activeSeconds/2, remainingEnergy)
          : palletCurve(elapsed + activeSeconds/2, remainingEnergy/budget)).factor;
        if (remainingEnergy > 0 && oxygenRatios[room] > 0)
          state.burningSeconds.set(fire.id,elapsed + activeSeconds);
      }
      const oxygenRatio = oxygenRatios[room];
      const oxygenPercent = oxygenVolumePercent(state.oxygen[room], volumes[room]);
      const { factor: oxygenFactor, embers } = oxygenResponse(oxygenPercent, oxygenRatio, extinctionOxygen(environment, fire));
      const requestedEnergy = Math.min(
        remainingEnergy,
        fire.powerKW * activeSeconds * factor * oxygenFactor,
      );
      oxygenDemand[room] += requestedEnergy / HEAT_KJ_PER_KG_OXYGEN;
      requests.push({ fire, room, oxygenRatio, oxygenPercent, embers, usedEnergy, requestedEnergy });
    }
    let emitted = 0;
    for (const request of requests) {
      const { fire, room, oxygenRatio, oxygenPercent, embers, usedEnergy, requestedEnergy } = request;
      const demand = oxygenDemand[room];
      if (!demand || !requestedEnergy) continue;
      const energy = requestedEnergy * Math.min(1, state.oxygen[room] / demand);
      const oxygenUsed = energy / HEAT_KJ_PER_KG_OXYGEN;
      // Yields follow actual fuel consumption after oxygen and fuel limits.
      // A CO rate fixed by the user keeps its own value whatever the oxygen level.
      // Only manual fires use the illustrative low-oxygen smoke multiplier.
      let smokeMass, coMass;
      if (usesPallets(fire)) {
        const woodKg = energy / (1000 * euroPallet.heatMJPerKg);
        smokeMass = woodKg * euroPallet.sootGPerKg;
        coMass = woodKg * euroPallet.coGPerKg * coYieldFactor(oxygenPercent, euroPallet.coGPerKg);
      } else if (vehicleOf(fire)) {
        const {sootGPerMJ, coGPerMJ} = vehicleOf(fire);
        smokeMass = energy / 1000 * sootGPerMJ;
        coMass = energy / 1000 * coGPerMJ * coYieldFactor(oxygenPercent, coGPerMJ * vehicleHeatMJPerKg);
      } else {
        const burningSeconds = energy / fire.powerKW;
        smokeMass = fire.smokeGPS * burningSeconds * (2 - oxygenRatio);
        coMass = (sourceRates.get(fire.id) ??
          fire.powerKW * nominalCoGPerKJ(fire) * coYieldFactor(oxygenPercent, usesUpholstery(fire)
            ? upholstery.coGPerMJ * upholstery.heatMJPerKg : PROPANE_CO_G_PER_KG)) * burningSeconds;
      }
      emitted += smokeMass;
      state.fuelUsedKJ.set(fire.id, usedEnergy + energy);
      state.consumedOxygenKg += oxygenUsed;
      // A direct discharge is counted as both produced and exhausted. Only
      // the uncaptured fraction enters the room and its ventilation network.
      const release=fire.rama?.closed ? fire.rama.releasePct/100 : 1;
      const roomSmoke=smokeMass*release;
      const roomHeat=energy*(fire.rama ? fire.rama.heatPct/100 : .2);
      emitProducts(room,coMass,release,smokeMass-roomSmoke);
      smoke[room]+=roomSmoke;
      heat[room]+=roomHeat;
      upperHeat[room]+=roomHeat;
      const previous = state.lastStep.get(fire.id);
      state.lastStep.set(fire.id, {
        embers,
        energyKJ: (previous?.energyKJ ?? 0) + energy,
        smokeG: (previous?.smokeG ?? 0) + smokeMass,
        coG: (previous?.coG ?? 0) + coMass,
        roomSmokeG:(previous?.roomSmokeG??0)+roomSmoke,
        roomHeatKJ:(previous?.roomHeatKJ??0)+roomHeat,
      });
    }
    for (let room = 0; room < volumes.length; room++) {
      state.oxygen[room] = Math.max(0, state.oxygen[room] - oxygenDemand[room]);
    }
    return emitted;
  }

  const MAX_DETECTORS = 20;
  const CO_RESIDENT_CRITERION_PPM = 20;

  function detectorSegmentStatus(segment) {
    if (segment.latest.criterion === "indisponible") return "indisponible";
    if (segment.latest.criterion === "au-seuil-ou-au-dessus")
      return segment.firstCrossing ? "remontée-au-seuil" : "seuil-non-atteint";
    if (segment.firstCrossing) return "seuil-atteint";
    return segment.peakCOPPM >= CO_RESIDENT_CRITERION_PPM ? "franchissement-indéterminé" : "déjà-sous-le-seuil";
  }

  class DetectorExerciseHistory {
    sessions = [];
    active = new Map();

    configure(scenario, timeS, gasReadings) {
      const detectors = scenario.detectors ?? [];
      if (!detectors.length && !this.active.size) return;
      const current = new Map();
      for (const detector of detectors) {
        const room = jt(scenario, detector.position, R(detector));
        const roomIndex = scenario.building.rooms.indexOf(room);
        const previous = this.active.get(detector.id);
        const session = previous?.session ?? {
          exerciseId: this.sessions.length + 1,
          detectorId: detector.id,
          segments: [],
        };
        if (!previous) this.sessions.push(session);
        let segment = previous?.segment;
        if (!segment || segment.roomId !== (room?.id ?? null) || segment.floor !== R(detector)) {
          if (segment) segment.endS = timeS;
          segment = {
            roomId: room?.id ?? null, roomName: room?.name ?? null, floor: R(detector),
            startS: timeS, endS: timeS,
            startPosition: { ...detector.position }, endPosition: { ...detector.position },
            peakCOPPM: null, firstCrossing: null, crossings: [], samples: [],
            aboveSinceS: null,
          };
          session.segments.push(segment);
        }
        segment.endPosition = { ...detector.position };
        current.set(detector.id, { session, segment, roomIndex });
      }
      for (const [id, tracker] of this.active) {
        if (!current.has(id)) tracker.segment.endS = timeS;
      }
      this.active = current;
      this.sample(timeS, gasReadings);
    }

    sample(timeS, gasReadings) {
      for (const { segment, roomIndex } of this.active.values()) {
        const readings = roomIndex < 0 ? {} : gasReadings(roomIndex);
        const coPPM = readings.coPPM ?? null;
        const oxygenVolumePercent = readings.oxygenVolumePercent ?? null;
        const criterion = coPPM === null ? "indisponible"
          : coPPM < CO_RESIDENT_CRITERION_PPM ? "sous-le-seuil" : "au-seuil-ou-au-dessus";
        segment.endS = timeS;
        if (coPPM !== null) segment.peakCOPPM = Math.max(segment.peakCOPPM ?? 0, coPPM);
        if (criterion === "au-seuil-ou-au-dessus") {
          segment.aboveSinceS ??= timeS;
        } else {
          if (criterion === "sous-le-seuil" && segment.aboveSinceS !== null) {
            const crossing = {
              startS: segment.aboveSinceS,
              reachedS: timeS,
              elapsedS: Number((timeS - segment.aboveSinceS).toFixed(6)),
            };
            segment.firstCrossing ??= crossing;
            segment.crossings.push(crossing);
          }
          segment.aboveSinceS = null;
        }
        const samples = segment.samples;
        const previous = samples[samples.length - 1];
        const sample = { timeS, coPPM, oxygenVolumePercent, h2sPPM: null, exLELPercent: null, criterion };
        segment.latest = sample;
        if (previous?.timeS === timeS) {
          samples[samples.length - 1] = sample;
        } else if (!previous || previous.criterion !== criterion ||
          (previous.oxygenVolumePercent === null) !== (oxygenVolumePercent === null) ||
          timeS - previous.timeS >= 1 - 1e-9) {
          samples.push(sample);
        }
      }
    }

    export() {
      const detectors = this.sessions.map(({ segments, ...session }) => ({
        ...session,
        segments: segments.map(({ aboveSinceS, latest, samples, ...segment }) => ({
          ...segment,
          status: detectorSegmentStatus({ ...segment, latest }),
          latest,
          samples: samples[samples.length - 1] === latest ? samples : [...samples, latest],
        })),
      }));
      return {
        criterionPPM: CO_RESIDENT_CRITERION_PPM,
        criterionOperator: "<",
        detectors,
      };
    }
  }

  var V1 = (t) =>
      JSON.stringify({
        rooms: t.building.rooms,
        walls: t.building.walls,
        openings: t.building.openings.map(
          ({ fraction: e, leakageArea: n, smokeStop: l, ...a }) => a,
        ),
      }),
    ji = class {
      scenario;
      ticks = 0;
      masses;
      energies;
      pressures;
      emitted = 0;
      exhausted = 0;
      combustion;
      carbonMonoxide;
      detectorHistory = new DetectorExerciseHistory();
      constructor(e) {
        ((this.scenario = normalizeOpeningStates(tn(e))),
          this.scenario.fans.forEach(zn),
          (this.masses = e.building.rooms.map(() => 0)),
          (this.energies = e.building.rooms.map(room=>roomVolume(room)*AIR_DENSITY_KG_M3*1.005*
            ((e.environment.indoorC??e.environment.temperatureC)-e.environment.temperatureC))),
          (this.pressures = [...this.masses]));
        this.combustion = initializeCombustion(e.building.rooms);
        this.combustion.upperHeatKJ = this.energies.map(energy=>energy*UPPER_LAYER_FRACTION);
        this.carbonMonoxide = { masses: [...this.masses], emittedG: 0, exhaustedG: 0 };
        this.detectorHistory.configure(this.scenario, this.time, index => this.gasReadings(index));
      }
      configure(e) {
        if (V1(e) !== V1(this.scenario))
          throw new Error(
            "La géométrie a changé : réinitialiser la simulation.",
          );
        const fireIds = new Set(e.fires.map((fire) => fire.id));
        for (const id of this.combustion.fuelUsedKJ.keys()) {
          if (!fireIds.has(id)) {
            this.combustion.fuelUsedKJ.delete(id);
            this.combustion.burningSeconds.delete(id);
            this.combustion.lastStep.delete(id);
          }
        }
        let n =
          this.scenario.environment.temperatureC - e.environment.temperatureC;
        if (!this.ticks) n += (e.environment.indoorC??e.environment.temperatureC) -
          (this.scenario.environment.indoorC??this.scenario.environment.temperatureC);
        this.combustion.upperHeatKJ = this.combustion.upperHeatKJ.map(
          (heat, index) =>
            heat + n * AIR_DENSITY_KG_M3 * 1.005 *
            roomVolume(e.building.rooms[index]) * UPPER_LAYER_FRACTION,
        );
        ((this.energies = this.energies.map(
          (l, a) => l + n * 1.2 * 1.005 * roomVolume(e.building.rooms[a]),
        )),
          (this.scenario = normalizeOpeningStates(tn(e))),
          this.scenario.fans.forEach(zn));
        this.detectorHistory.configure(this.scenario, this.time, index => this.gasReadings(index));
      }
      get time() {
        return this.ticks * SIMULATION_STEP_SECONDS;
      }
      gasReadings(roomIndex) {
        const room = this.scenario.building.rooms[roomIndex];
        if (!room) return { coPPM: null, oxygenVolumePercent: null };
        const volume = roomVolume(room);
        const coMassG = this.carbonMonoxide.masses[roomIndex];
        return {
          // The independent CO tracer is dilute relative to the reference dry air.
          coPPM: 1e6 * (coMassG / volume) / CO_MOLAR_MASS_G_PER_MOL / REFERENCE_AIR_MOL_PER_M3,
          oxygenVolumePercent: oxygenVolumePercent(this.combustion.oxygen[roomIndex], volume),
        };
      }
      step(e = 1) {
        if (!Number.isInteger(e) || e < 0 || e > 1e5)
          throw new Error("Nombre de pas invalide.");
        for (let n = 0; n < e; n++) this.advance();
        return this.snapshot();
      }
      advance() {
        let e = this.scenario,
          n = e.building.rooms,
          l = n.map(roomVolume),
          a = l.map((m) => 1.2 * 1.005 * m),
          i = this.energies.map(
            (m, g) => e.environment.temperatureC + m / a[g],
          ),
          u = $s(e, i, this.pressures);
        this.pressures = u.pressures;
        if (!u.converged) this.unbalanced = true;
        let o = new Map(n.map((m, g) => [m.id, g])),
          f = n.map(() => 0);
        for (let m of u.flows)
          (m.a !== null && (f[o.get(m.a)] += m.ab),
            m.b !== null && (f[o.get(m.b)] += m.ba));
        const combustion = this.combustion;
        combustion.lastStep.clear();
        const co = this.carbonMonoxide;
        const sourceRates = new Map(e.coModel?.sources.map(source => [source.fireId, source.emissionGPerS]));
        let h = Math.max(...f.map((m, g) => (m * SIMULATION_STEP_SECONDS) / l[g])),
          r = Math.max(1, Math.ceil(h / 0.4)),
          s = SIMULATION_STEP_SECONDS / r;
        for (let m = 0; m < r; m++) {
          const oxygenChanges = n.map(() => 0);
          const upperHeatChanges = n.map(() => 0);
          const coChanges = n.map(() => 0);
          const emitProducts = (room, mass, release, exhaustedSmokeG) => {
            coChanges[room] += mass*release;
            co.emittedG += mass;
            co.exhaustedG += mass*(1-release);
            this.exhausted += exhaustedSmokeG;
          };
          let g = n.map(() => 0),
            S = n.map(() => 0),
            T = (C, v, c) => {
              if (c <= 0) return;
              const oxygenConcentration = C === null
                ? AMBIENT_OXYGEN_KG_M3
                : combustion.oxygen[o.get(C)] / l[o.get(C)];
              const oxygenMass = c * s * oxygenConcentration;
              if (C === null) combustion.suppliedOxygenKg += oxygenMass;
              else oxygenChanges[o.get(C)] -= oxygenMass;
              if (v === null) combustion.exhaustedOxygenKg += oxygenMass;
              else oxygenChanges[o.get(v)] += oxygenMass;
              if (C === null) return;
              let p = o.get(C),
                b = (c * s * this.masses[p]) / l[p],
                z = (c * s * this.energies[p]) / l[p];
              const coMass = c * s * co.masses[p] / l[p];
              coChanges[p] -= coMass;
              if (v === null) co.exhaustedG += coMass;
              else coChanges[o.get(v)] += coMass;
              // Use the room-averaged airflow network for transport of both layers.
              const upperTransfer = c * s * combustion.upperHeatKJ[p] / l[p];
              upperHeatChanges[p] -= upperTransfer;
              if (v !== null) upperHeatChanges[o.get(v)] += upperTransfer;
              if (((g[p] -= b), (S[p] -= z), v === null)) this.exhausted += b;
              else {
                let w = o.get(v);
                ((g[w] += b), (S[w] += z));
              }
            };
          for (let C of u.flows) (T(C.a, C.b, C.ab), T(C.b, C.a, C.ba));
          oxygenChanges.forEach((change, index) => {
            combustion.oxygen[index] += change;
          });
          this.emitted += burnFires(
            combustion, e.fires, o, l, this.time + m * s, s, g, S, upperHeatChanges, sourceRates, emitProducts,
            e.environment,
          );
          const heatLoss = Math.exp(-s / 180);
          const layerMixing = Math.exp(-s / LAYER_MIXING_SECONDS);
          for (let C = 0; C < n.length; C++) {
            this.masses[C] = Math.max(0, this.masses[C] + g[C]);
            this.energies[C] = (this.energies[C] + S[C]) * heatLoss;
            co.masses[C] += coChanges[C];
            const upperHeat = (combustion.upperHeatKJ[C] + upperHeatChanges[C]) * heatLoss;
            const mixedHeat = this.energies[C] * UPPER_LAYER_FRACTION;
            combustion.upperHeatKJ[C] = mixedHeat + (upperHeat - mixedHeat) * layerMixing;
          }
        }
        this.ticks++;
        this.detectorHistory.sample(this.time, index => this.gasReadings(index));
      }
      snapshot() {
        let e = this.scenario,
          n = this.energies.map(
            (i, u) =>
              e.environment.temperatureC +
              i / (1.2 * 1.005 * roomVolume(e.building.rooms[u])),
          ),
          l = $s(e, n, this.pressures),
          a = this.masses.reduce((i, u) => i + u, 0);
        const combustion = this.combustion;
        const co = this.carbonMonoxide;
        const coMassG = co.masses.reduce((total, mass) => total + mass, 0);
        return {
          time: this.time,
          rooms: Object.fromEntries(
            e.building.rooms.map((i, u) => [
              i.id,
              {
                massG: this.masses[u],
                concentration: this.masses[u] / roomVolume(i),
                temperatureC: n[u],
                pressurePa: l.pressures[u],
                gradient: l.gradient[u],
                vented: l.connected.has(u),
                ...this.gasReadings(u),
                oxygenKg: combustion.oxygen[u],
                oxygenMassPercent: 100 * combustion.oxygen[u] / (AIR_DENSITY_KG_M3 * roomVolume(i)),
                thermal: thermalReadings(
                  i, e.environment.temperatureC, this.energies[u], combustion.upperHeatKJ[u],
                ),
              },
            ]),
          ),
          flows: l.flows,
          captures: l.captures,
          emittedG: this.emitted,
          exhaustedG: this.exhausted,
          massG: a,
          massErrorG: a + this.exhausted - this.emitted,
          co: {
            massG: coMassG,
            emittedG: co.emittedG,
            exhaustedG: co.exhaustedG,
            massErrorG: coMassG + co.exhaustedG - co.emittedG,
          },
          flowResidualM3S: l.residual,
          massResidualKgS: l.residual*AIR_DENSITY_KG_M3,
          converged: l.converged,
          stack: stackIndicators(e,l,n),
          combustion: {
            fires: Object.fromEntries(e.fires.map((fire) => {
              const last = combustion.lastStep.get(fire.id);
              const initialKJ = fuelBudgetKJ(fire);
              const remainingKJ = Math.max(0, initialKJ - (combustion.fuelUsedKJ.get(fire.id) ?? 0));
              return [fire.id, {
                embers: last?.embers ?? false,
                powerKW: (last?.energyKJ ?? 0) / SIMULATION_STEP_SECONDS,
                smokeGPS: (last?.smokeG ?? 0) / SIMULATION_STEP_SECONDS,
                ...(fire.rama || fire.vehicle ? {coGPS:(last?.coG ?? 0) / SIMULATION_STEP_SECONDS} : {}),
                roomHeatKW: (last?.roomHeatKJ ?? 0) / SIMULATION_STEP_SECONDS,
                roomSmokeGPS: (last?.roomSmokeG ?? 0) / SIMULATION_STEP_SECONDS,
                fuelRemainingMJ: remainingKJ / 1000,
                ...(progressiveFire(fire) ? {
                  phase: !fire.active ? "Éteint" : this.time < fire.delay || !this.ticks ? "En attente"
                    : palletCurve(combustion.burningSeconds.get(fire.id) ?? 0, remainingKJ / initialKJ).phase,
                } : {}),
                ...(vehicleOf(fire) ? {
                  phase: !fire.active ? "Éteint" : this.time < fire.delay || !this.ticks ? "En attente"
                    : vehicleCurve(vehicleOf(fire), combustion.burningSeconds.get(fire.id) ?? 0, remainingKJ).phase,
                } : {}),
                ...(usesPallets(fire) ? {
                  fuelInitialMJ: initialKJ / 1000,
                  fuelRemainingPct: 100 * (remainingKJ / initialKJ),
                } : {}),
              }];
            })),
            initialOxygenKg: combustion.initialOxygenKg,
            suppliedOxygenKg: combustion.suppliedOxygenKg,
            exhaustedOxygenKg: combustion.exhaustedOxygenKg,
            consumedOxygenKg: combustion.consumedOxygenKg,
            oxygenErrorKg:
              combustion.oxygen.reduce((total, mass) => total + mass, 0) +
              combustion.exhaustedOxygenKg + combustion.consumedOxygenKg -
              combustion.initialOxygenKg - combustion.suppliedOxygenKg,
          },
        };
      }
    };
  const MAX_SCENARIO_NAME_LENGTH = 160;
  const MAX_SCENARIO_OBJECTIVE_LENGTH = 1000;
  const viewDefaults = {
    mode: "plan", orientation: "auto", position: 0.5, split: 0.5,
    smoke: true, particles: true, fresh: true, hot: true, pressures: false,
    temperatures: true, rates: true, names: true, line: true, neutral: true,
    numbers: true, dimensions: false, flows: true, table: false,
    storeys: false,
  };
  function readView(saved) {
    const result = { ...viewDefaults };
    for (const key of Object.keys(result)) {
      if (typeof result[key] === "boolean" && typeof saved?.[key] === "boolean") result[key] = saved[key];
    }
    // Exercises saved in the former section views open on the plan.
    if (["plan", "3d", "dual"].includes(saved?.mode)) result.mode = saved.mode;
    if (["auto", "long", "cross"].includes(saved?.orientation)) result.orientation = saved.orientation;
    if (Number.isFinite(saved?.position)) result.position = Li(saved.position, 0, 1);
    if (Number.isFinite(saved?.split)) result.split = Li(saved.split, 0.25, 0.75);
    return result;
  }
  const roomBase = room => room.elevation ?? R(room) * 3;
  function levelHeightRange(building, level) {
    const rooms = building.rooms.filter(room => R(room) === level);
    const next = Math.min(...building.rooms.filter(room => R(room) > level).map(roomBase));
    const min = Math.max(1, ...building.openings.filter(opening => R(opening) === level &&
      !nl(opening)).map(opening => opening.sill + opening.height));
    const max = Math.min(10, next - Math.max(...rooms.map(roomBase)));
    return { min: Math.ceil((min - 1e-8) * 100) / 100, max: Math.floor((max + 1e-8) * 100) / 100 };
  }
  function resizeLevel(building, level, height) {
    const { min, max } = levelHeightRange(building, level);
    if (!Number.isFinite(height) || height < min || height > max) return;
    for (const room of building.rooms) if (R(room) === level) room.height = height;
    for (const vent of building.openings) {
      if (R(vent) === level && vent.kind === "roof") {
        vent.sill = Math.max(0, height - vent.height);
        vent.rise = height / 2;
      }
    }
  }
  // Standard and Exercices show the same building: ceiling heights follow, equipment and opening states do not.
  function withBuildingOf(scenario, source) {
    if (!source || scenario.thermalStudy || source.thermalStudy) return scenario;
    const next = tn(scenario);
    for (const level of new Set(next.building.rooms.map(R))) {
      const heightOf = ({ building }) => building.rooms.find(room => R(room) === level)?.height;
      const height = heightOf(source);
      if (height === undefined || height === heightOf(next)) continue;
      resizeLevel(next.building, level, height);
      for (const vent of next.building.openings) {
        const same = R(vent) === level && vent.kind === "roof" && source.building.openings.find(port => port.id === vent.id);
        if (same) Object.assign(vent, { sill: same.sill, rise: same.rise });
      }
    }
    return next;
  }
  function Ho(t) {
    if (t.length > 1e6)
      throw new Error("Fichier trop volumineux (1 Mo maximum).");
    let e;
    try {
      e = JSON.parse(t);
    } catch {
      throw new Error("Le fichier ne contient pas un JSON valide.");
    }
    let n = (s) => {
        throw new Error(`Scénario invalide : ${s}.`);
      },
      l = (s, m) => {
        (!s || typeof s != "object" || Array.isArray(s)) && n(m);
      },
      a = (s, m) => {
        (typeof s != "string" || !s.trim() || s.length > MAX_SCENARIO_NAME_LENGTH) && n(m);
      },
      i = (s, m, g, S) => {
        (typeof s != "number" || !Number.isFinite(s) || s < m || s > g) && n(S);
      },
      u = (s, m) => {
        (l(s, m), i(s.x, -100, 200, m), i(s.y, -100, 200, m));
      },
      o = (s, m, g) => {
        (!Array.isArray(s) || !s.length || s.length > m) && n(g);
      };
    (l(e, "document"),
      e.version !== 1 && n("version non prise en charge"),
      e.combustionMode !== void 0 &&
        !["fixed", "oxygen-limited"].includes(e.combustionMode) &&
        n("mode de combustion"),
      e.thermalStudy !== void 0 &&
        (e.thermalStudy==="rama" ? e.situation!=="rama-open" && !hasOwnKey(ramaPreset.situations,e.situation)
          : typeof e.thermalStudy !== "string" || !hasOwnKey(legacyThermalStudies, e.thermalStudy)) &&
        n("référence d’essai thermique inconnue"),
      e.residentialPlan !== void 0 &&
        (e.thermalStudy !== void 0 || !hasOwnKey(residentialPlans, e.residentialPlan) ||
          !(hasOwnKey(residentialSituations[e.residentialPlan], e.situation) ||
            hasOwnKey(previousResidentialSituations, e.situation))) &&
        n("référence de plan ou situation résidentielle inconnue"),
      e.objective !== void 0 &&
        (typeof e.objective != "string" || e.objective.length > MAX_SCENARIO_OBJECTIVE_LENGTH) &&
        n("objectif"),
      e.difficulty !== void 0 && i(e.difficulty, 1, 10, "difficulté"),
      a(e.name, "nom"),
      l(e.building, "bâtiment"),
      a(e.building.name, "nom du bâtiment"));
    let f = e.building;
    (o(f.rooms, 240, "pièces"),
      o(f.walls, 1200, "murs"),
      o(f.openings, 700, "ouvrants"));
    for (let s of [e.fires, e.fans])
      (!Array.isArray(s) || s.length > 20) &&
        n("20 équipements par type maximum");
    let h = new Set(),
      r = (s) => {
        (a(s, "identifiant"),
          (h.has(s) || !/^[a-zA-Z0-9_-]+$/.test(s)) &&
            n("identifiant dupliqué ou interdit"),
          h.add(s));
      };
    for (let s of f.rooms) {
      l(s, "pièce");
      s.height ??= 2.5;
      (
        r(s.id),
        a(s.name, "nom de pièce"),
        u(s, "position de pièce"),
        i(R(s), -10, 20, "niveau"),
        Number.isInteger(R(s)) || n("niveau entier"),
        s.elevation !== void 0 && i(s.elevation, -50, 100, "altitude"),
        i(s.width, 0.5, 100, "largeur"),
        i(s.depth, 0.5, 100, "profondeur"),
        i(s.height, 1, 10, "hauteur"));
      if (s.westRecess !== void 0) {
        const recess = s.westRecess;
        l(recess, "retrait de pièce");
        i(recess.width, 0.1, s.width - 0.1, "largeur du retrait");
        i(recess.from, 0.1, s.depth - 0.2, "début du retrait");
        i(recess.to, recess.from + 0.1, s.depth - 0.1, "fin du retrait");
      }
      if (s.outline !== void 0) {
        o(s.outline, 64, "contour de pièce");
        if (s.westRecess || s.outline.length < 3) n("contour de pièce");
        for (const point of s.outline) {
          if (!Array.isArray(point) || point.length !== 2) n("sommet de pièce");
          i(point[0], s.x - 1e-6, s.x + s.width + 1e-6, "abscisse du contour");
          i(point[1], s.y - 1e-6, s.y + s.depth + 1e-6, "ordonnée du contour");
        }
        const edges = polygonEdges(s.outline);
        if (roomArea(s) < 0.25 || edges.some(([start, end]) => segmentFrame(start, end).length < 0.05))
          n("contour de pièce trop petit");
        for (const [index, edge] of edges.entries())
          for (let j = index + 2; j < edges.length; j++) {
            if (index === 0 && j === edges.length - 1) continue;
            const cross = segmentIntersection(edge, edges[j]);
            if (cross?.every(value => value >= -1e-7 && value <= 1 + 1e-7))
              n("contour de pièce croisé");
          }
      }
    }
    for (let s = 0; s < f.rooms.length; s++)
      for (let m = s + 1; m < f.rooms.length; m++) {
        let g = f.rooms[s],
          S = f.rooms[m];
        R(g) === R(S) &&
          roomsOverlap(g, S) && n(`pièces qui se chevauchent (${g.name} / ${S.name})`);
      }
    for (let s of f.walls) {
      (l(s, "mur"),
        r(s.id),
        i(R(s), -10, 20, "niveau du mur"),
        u(s.start, "début de mur"),
        u(s.end, "fin de mur"),
        Math.hypot(s.end.x - s.start.x, s.end.y - s.start.y) < 0.05 &&
          n("mur trop court"));
      for (let m of f.rooms.filter((g) => R(g) === R(s)))
        if (wallCrossesRoom(s, m)) n(`mur coupant ${m.name} (${s.id})`);
    }
    for (let s of f.rooms) {
      const walls = f.walls.filter(wall => R(wall) === R(s));
      for (const [start, end] of polygonEdges(roomOutline(s))) {
        if (isOutlineSlit(roomOutline(s), start, end)) continue;
        const frame = segmentFrame(start, end);
        const intervals = walls.flatMap(wall => {
          const a = frame.locate([wall.start.x, wall.start.y]);
          const b = frame.locate([wall.end.x, wall.end.y]);
          return Math.abs(a.distance) < 1e-6 && Math.abs(b.distance) < 1e-6
            ? [[Math.min(a.along, b.along), Math.max(a.along, b.along)]] : [];
        }).sort((a, b) => a[0] - b[0]);
        let covered = 0;
        for (const [from, to] of intervals)
          if (from <= covered + 1e-6 && to > covered) covered = to;
        if (covered < frame.length - 1e-6) n(`contour incomplet de ${s.name}`);
      }
    }
    for (let s of f.openings) {
      if (
        (l(s, "ouvrant"),
        r(s.id),
        a(s.name, "nom d’ouvrant"),
        u(s.center, "position d’ouvrant"),
        ["door", "ramp", "window", "vertical", "roof", "lightwell", "partition"].includes(
          s.kind,
        ) || n("type d’ouvrant"),
        i(s.width, 0.1, s.kind === "partition" ? 150 : s.sliding ? 16 : 10, "largeur d’ouvrant"),
        i(s.height, 0.1, 5, "hauteur d’ouvrant"),
        i(s.sill, 0, 4, "allège"),
        i(s.fraction, 0, 1, "fraction d’ouverture"),
        i(s.leakageArea, 0, 0.2, "perméabilité"),
        s.smokeStop !== void 0 &&
          (i(s.smokeStop, 0, 1, "réduction du stop-fumée"),
          s.kind !== "door" && n("stop-fumée réservé aux portes")),
        u(s.normal, "normale"),
        i(R(s), -10, 20, "niveau de l’ouvrant"),
        s.lossFactor !== void 0 && i(s.lossFactor, 1, 100, "résistance"),
        s.outletHeight !== void 0 && i(s.outletHeight, 0, 10, "hauteur de sortie"),
        s.rise !== void 0 && i(s.rise, 0.1, 100, "dénivelé"),
        s.upperCenter !== void 0 && u(s.upperCenter, "arrivée de liaison"),
        s.runM !== void 0 && i(s.runM, 0.1, 100, "développé de liaison"),
          s.permanentlyOpen !== void 0 && (
            typeof s.permanentlyOpen !== "boolean" ||
            !((s.kind==="ramp" && (s.a===null || s.b===null)) ||
              (e.thermalStudy==="rama" && s.kind==="door" && s.a!==null && s.b!==null && s.sliding))
          ) && n("ouverture permanente"),
          s.route !== void 0 &&
          (s.kind !== "vertical" || !["stair", "lift", "car-lift", "ramp", "vent"].includes(s.route)) &&
          n("type de trajet vertical"),
        nl(s))
      ) {
        let p = f.rooms.find((z) => z.id === s.a),
          b = f.rooms.find((z) => z.id === s.b);
        if (
          ((!p || (s.b !== null && !b) || s.a === s.b) &&
            n("liaison verticale"),
          R(p) !== R(s) && n("niveau de la liaison verticale"),
          s.kind === "lightwell" && s.wallId)
        ) {
          let z = f.walls.find((E) => E.id === s.wallId);
          (!z || R(z) !== R(s)) && n("mur de saut-de-loup");
          let w = z.start.x === z.end.x;
          (w
            ? Math.abs(s.center.x - z.start.x) > 1e-6 ||
              Math.abs(s.normal.x) !== 1 ||
              s.normal.y !== 0
            : Math.abs(s.center.y - z.start.y) > 1e-6 ||
              Math.abs(s.normal.y) !== 1 ||
              s.normal.x !== 0) && n("saut-de-loup hors du mur");
          let O = w ? s.center.y : s.center.x,
            x = w ? Math.min(z.start.y, z.end.y) : Math.min(z.start.x, z.end.x),
            A = w ? Math.max(z.start.y, z.end.y) : Math.max(z.start.x, z.end.x);
          ((O - s.width / 2 < x - 1e-6 || O + s.width / 2 > A + 1e-6) &&
            n("saut-de-loup dépassant le mur"),
            (jt(
              e,
              {
                x: s.center.x - s.normal.x * 0.01,
                y: s.center.y - s.normal.y * 0.01,
              },
              R(s),
            )?.id !== s.a ||
              jt(
                e,
                {
                  x: s.center.x + s.normal.x * 0.01,
                  y: s.center.y + s.normal.y * 0.01,
                },
                R(s),
              )) &&
              n("raccord du saut-de-loup"));
        } else
          jt(e, s.center, R(p))?.id !== p.id &&
            n("position de liaison verticale");
        (s.kind === "vertical" &&
          (!b || R(b) <= R(p) || jt(e, s.upperCenter ?? s.center, R(b))?.id !== b.id) &&
          n("communication entre niveaux"),
          s.kind !== "vertical" && s.b !== null && n("exutoire extérieur"));
        if (isPermanentlyOpen(s)) s.fraction = 1;
        continue;
      }
      let m = f.walls.find((p) => p.id === s.wallId);
      (!m || R(m) !== R(s)) && n("mur d’ouvrant introuvable");
      const frame = segmentFrame([m.start.x, m.start.y], [m.end.x, m.end.y]);
      const { along, distance } = frame.locate([s.center.x, s.center.y]);
      (Math.abs(distance) > 1e-6 ||
        Math.abs(Math.hypot(s.normal.x, s.normal.y) - 1) > 1e-6 ||
        Math.abs(s.normal.x * frame.ux + s.normal.y * frame.uy) > 1e-6) &&
        n(`ouvrant hors du mur ou normale invalide (${s.name})`);
      ((along - s.width / 2 < -1e-6 || along + s.width / 2 > frame.length + 1e-6) &&
        n("ouvrant dépassant son mur"),
        (s.a === s.b ||
          (s.a !== null && !f.rooms.some((p) => p.id === s.a)) ||
          (s.b !== null && !f.rooms.some((p) => p.id === s.b))) &&
          n("connexion entre pièces"));
      let v =
          jt(
            e,
            {
              x: s.center.x - s.normal.x * 0.01,
              y: s.center.y - s.normal.y * 0.01,
            },
            R(s),
          )?.id ?? null,
        c =
          jt(
            e,
            {
              x: s.center.x + s.normal.x * 0.01,
              y: s.center.y + s.normal.y * 0.01,
            },
            R(s),
          )?.id ?? null;
      (v !== s.a || c !== s.b) && n("connexion incompatible avec la géométrie");
      if (s.kind === "partition") {
        if (s.a === null || s.b === null) n("cloison ajourée entre deux volumes intérieurs");
        i(s.porosity, 0.01, 1, "section libre de la cloison ajourée");
        s.fraction = 1;
      }
      if (s.permanentlyOpen) s.fraction = 1;
      if (
        s.swingInto !== void 0 &&
        (s.kind !== "door" || typeof s.swingInto !== "string" ||
          (s.swingInto !== s.a && s.swingInto !== s.b))
      )
        n("sens d’ouverture de porte");
      if (s.sliding !== void 0 && (s.kind !== "door" || typeof s.sliding !== "boolean"))
        n("porte coulissante");
      for (let p of [s.a, s.b])
        p !== null &&
          s.sill + s.height > f.rooms.find((b) => b.id === p).height &&
          n("ouvrant dépassant le plafond");
      for (let p of f.openings)
        p !== s &&
          p.wallId === s.wallId &&
          Math.hypot(p.center.x - s.center.x, p.center.y - s.center.y) <
            (p.width + s.width) / 2 - 1e-6 &&
          n("ouvrants qui se chevauchent");
    }
    for (let s of e.fires)
      (l(s, "foyer"),
        r(s.id),
        i(R(s), -10, 20, "niveau du foyer"),
        (!Number.isInteger(R(s)) || !f.rooms.some((m) => R(m) === R(s))) &&
          n("niveau du foyer"),
        u(s.position, "position du foyer"),
        jt(e, s.position, R(s))?.id !== s.roomId && n("foyer hors de sa pièce"),
        s.vehicle !== void 0 && (typeof s.vehicle !== "string" || !hasOwnKey(vehicleFires, s.vehicle) ||
          ["powerKW", "fuelMJ"].some(key => s[key] !== vehicleFires[s.vehicle][key])) && n("type de véhicule"),
        i(s.powerKW, 0, s.vehicle ? 1e4 : 3e3, "puissance du feu"),
        s.fuel !== void 0 && s.fuel !== "upholstery" && n("type de combustible"),
        i(s.smokeGPS, 0, s.vehicle ? 20 : MAX_SMOKE_GPS, "débit de fumée"),
        s.fuelMJ !== void 0 && i(s.fuelMJ, 0, MAX_FUEL_MJ, "réserve de combustible"),
        i(s.delay, 0, 3600, "délai du foyer"),
        typeof s.active != "boolean" && n("état du foyer"));
    for(const fire of e.fires)if(fire.rama!==undefined) {
      l(fire.rama,"réglages du foyer RAMA");
      if(e.thermalStudy!=="rama")n("type de foyer RAMA");
      i(fire.rama.heatPct,0,100,"part de chaleur transmise");
      if(fire.rama.progressive!==undefined && typeof fire.rama.progressive!=="boolean")n("courbe du foyer RAMA");
      if(fire.rama.manual!==undefined && typeof fire.rama.manual!=="boolean")n("mode du foyer RAMA");
      if(fire.rama.pallets!==undefined) {
        i(fire.rama.pallets,1,maxPallets,"nombre de palettes");
        if(!Number.isInteger(fire.rama.pallets))n("nombre de palettes");
        if(fire.rama.closed!==undefined)n("type de foyer RAMA");
      }
      // Older exercises (v0.24.0) offered a flue discharging directly outside.
      if(fire.rama.closed!==undefined || fire.rama.releasePct!==undefined) {
        if(typeof fire.rama.closed!=="boolean" || f.rooms.some(room=>room.id==="f0-isolated"))n("type de foyer RAMA");
        i(fire.rama.releasePct,0,100,"part de fumées rejetée dans le local");
      }
    }
    if (e.coModel !== void 0) {
      l(e.coModel, "modèle de monoxyde de carbone");
      const sources = e.coModel.sources;
      if (!Array.isArray(sources) || sources.length > 20) n("sources de monoxyde de carbone");
      const fireIds = new Set(e.fires.map(fire => fire.id));
      const documented = new Set();
      for (const source of sources) {
        l(source, "source de monoxyde de carbone");
        if (!fireIds.has(source.fireId) || documented.has(source.fireId)) n("foyer de la source de monoxyde de carbone");
        documented.add(source.fireId);
        i(source.emissionGPerS, 0, Number.MAX_SAFE_INTEGER, "débit de monoxyde de carbone");
        if (typeof source.reference !== "string" || !source.reference.trim() ||
            source.reference.length > MAX_SCENARIO_OBJECTIVE_LENGTH) n("référence de la source de monoxyde de carbone");
      }
    }
    for (let s of e.fans) {
      (l(s, "ventilateur"),
        r(s.id),
        i(R(s), -10, 20, "niveau du ventilateur"),
        (!Number.isInteger(R(s)) || !f.rooms.some((m) => R(m) === R(s))) &&
          n("niveau du ventilateur"),
        u(s.position, "position du ventilateur"),
        f.walls.some(wall => R(wall) === R(s) && pointOnWall(wall, s.position, 0.05)) &&
          n("ventilateur placé dans un mur"),
        i(s.angle, 0, 360, "orientation"),
        i(s.nominalM3H, 1e3, 5e5, "débit nominal"),
        i(s.speed, 0, 1, "vitesse"),
        i(s.cone, 10, 120, "angle de diffusion"),
        i(s.pressurePa, 1, 300, "pression du ventilateur"),
        typeof s.active != "boolean" && n("état du ventilateur"),
        s.model !== void 0 && a(s.model, "modèle du ventilateur"));
      if (s.duct === void 0) continue;
      l(s.duct, "gaine");
      if (s.duct.joints !== void 0 && !Array.isArray(s.duct.joints)) n("raccords de la gaine");
      for (const sleeve of [...(s.duct.joints ?? []), s.duct]) {
        l(sleeve, "manche à air");
        u(sleeve.outlet, "extrémité de manche");
        i(sleeve.floor, -10, 20, "niveau de sortie");
        if (!Number.isInteger(sleeve.floor) || !e.building.rooms.some(room => R(room) === sleeve.floor)) n("niveau de sortie inconnu");
        i(sleeve.length, 0.1, 200, "longueur de manche");
      }
      if (s.duct.diameter !== void 0) i(s.duct.diameter, 0.2, 3, "diamètre de gaine");
      const route = ductRoute(e, s);
      if (route.error) n(route.error);
      delete s.duct.bendLoss;
      zn(s);
    }
    if (e.detectors !== undefined && (!Array.isArray(e.detectors) || e.detectors.length > MAX_DETECTORS))
      n("20 détecteurs au maximum");
    for (const detector of e.detectors ?? []) {
      l(detector, "détecteur multigaz");
      r(detector.id);
      i(R(detector), -10, 20, "niveau du détecteur");
      u(detector.position, "position du détecteur");
      if (!Number.isInteger(R(detector)) || !jt(e, detector.position, R(detector)))
        n("détecteur hors volume");
      if (detector.alarms === undefined) continue;
      l(detector.alarms, "seuils d’alarme");
      for (const [gas, alarm] of Object.entries(detector.alarms)) {
        if (!["co", "o2", "h2s", "ex"].includes(gas)) n("voie d’alarme inconnue");
        l(alarm, "seuils d’alarme");
        if (alarm.direction !== undefined && (gas !== "o2" || !["low", "high", "split"].includes(alarm.direction)))
          n("sens de déclenchement");
        const upperLimit = gas === "o2" ? 100 : 1e6;
        for (const key of ["a1", "a2"]) {
          if (alarm[key] !== undefined) i(alarm[key], 0, upperLimit, "seuil d’alarme");
        }
        if (!detectorThresholdOrderIsValid(gas, alarm.direction, alarm.a1, alarm.a2)) n("ordre des seuils A1 et A2");
      }
    }
    l(e.environment, "conditions extérieures");
    e.environment.indoorC ??= Li(e.environment.temperatureC, 0, 40);
    e.environment.stack ??= true;
    e.environment.discharge ??= 0.62;
    if (e.exerciseStart !== true || e.thermalStudy) delete e.exerciseStart;
    e.view = readView(e.view);
    return (
      i(e.environment.indoorC, 0, 40, "température intérieure initiale"),
      i(e.environment.discharge, 0.1, 1, "coefficient de décharge"),
      e.environment.extinctionOxygen !== undefined &&
        i(e.environment.extinctionOxygen, 0, 18, "limite d’extinction"),
      typeof e.environment.stack !== "boolean" && n("effet de cheminée"),
      i(e.environment.temperatureC, -20, 45, "température extérieure"),
      i(e.environment.windMPS, 0, 20, "vitesse du vent"),
      i(e.environment.windAngle, 0, 360, "direction du vent"),
      (e.combustionMode = "oxygen-limited"),
      normalizeOpeningStates(e)
    );
  }
  var X1 = (t) => JSON.stringify(Ho(JSON.stringify(t)), null, 2);
  var D = Pt(He(), 1),
    Q1 = {
      wind: (0, D.jsx)(D.Fragment, {
        children: (0, D.jsx)("path", {
          d: "M3 7h12a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 17h6a2 2 0 1 1-2 2",
        }),
      }),
      fan: (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsx)("circle", { cx: "12", cy: "12", r: "9" }),
          (0, D.jsx)("circle", { cx: "12", cy: "12", r: "1.5" }),
          (0, D.jsx)("path", {
            d: "M12 10.5C8 5 16 4 15 8l-2 3M13.5 12C20 11 17 19 14 16l-2-2.5M11 13C9 20 3 14 7 12l3-1",
          }),
        ],
      }),
      detector: (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsx)("path", { d: "M8 5V3h8v2m-9 0h10l2 3v12l-2 2H7l-2-2V8z" }),
          (0, D.jsx)("rect", { x: 8, y: 8, width: 8, height: 6, rx: 1 }),
          (0, D.jsx)("path", { d: "M9 18h.01m5 0h.01" }),
        ],
      }),
      sound: (0, D.jsx)("path", { d: "M3 9h4l5-4v14l-5-4H3zM16 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12" }),
      ruler: (0, D.jsx)("path", { d: "M3 16 16 3l5 5L8 21zM7 12l2 2m1-5 3 3m0-6 2 2" }),
      undo: (0, D.jsx)("path", { d: "M8 5 3 10l5 5M3 10h11a6 6 0 0 1 0 12h-3" }),
      redo: (0, D.jsx)("path", { d: "m16 5 5 5-5 5M21 10H10a6 6 0 0 0 0 12h3" }),
      report: (0, D.jsx)("path", { d: "M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7" }),
      muted: (0, D.jsx)("path", { d: "M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5" }),
      fire: (0, D.jsx)("path", {
        d: "M13 3c1 5-3 5-2 9 2-1 3-3 3-5 5 4 7 9 3 12-3 3-10 2-11-2-2-5 4-7 7-14Z",
      }),
      cursor: (0, D.jsx)("path", { d: "m5 3 14 10-7 1-3 7-4-18Z" }),
      hand: (0, D.jsx)(D.Fragment, {
        children: (0, D.jsx)("path", {
          d: "M8 12V6a2 2 0 0 1 4 0v6-8a2 2 0 0 1 4 0v9-6a2 2 0 0 1 4 0v10c0 4-3 6-7 6-3 0-4-2-6-4l-4-5c-2-3 1-4 3-2l2 2",
        }),
      }),
      door: (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsx)("path", { d: "M4 21h16M6 21V3h12v18M9 21V6l7-2v17" }),
          (0, D.jsx)("path", { d: "M13 13h.01" }),
        ],
      }),
      window: (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsx)("rect", {
            x: "4",
            y: "3",
            width: "16",
            height: "18",
            rx: "1",
          }),
          (0, D.jsx)("path", { d: "M12 3v18M4 12h16" }),
        ],
      }),
      layers: (0, D.jsx)(D.Fragment, {
        children: (0, D.jsx)("path", {
          d: "m12 3 10 5-10 5L2 8l10-5Zm-9 10 9 5 9-5M3 18l9 5 9-5",
        }),
      }),
      play: (0, D.jsx)("path", { d: "m8 4 13 8L8 20V4Z" }),
      pause: (0, D.jsx)(D.Fragment, {
        children: (0, D.jsx)("path", { d: "M8 4v16M16 4v16" }),
      }),
      reset: (0, D.jsx)(D.Fragment, {
        children: (0, D.jsx)("path", { d: "M4 5v6h6M4 11a8 8 0 1 1 1 6" }),
      }),
      save: (0, D.jsx)(D.Fragment, {
        children: (0, D.jsx)("path", {
          d: "M4 3h13l4 4v14H3V3h1ZM7 3v6h10V3M7 21v-8h10v8",
        }),
      }),
      upload: (0, D.jsx)(D.Fragment, {
        children: (0, D.jsx)("path", {
          d: "M12 16V3m-5 5 5-5 5 5M3 16v5h18v-5",
        }),
      }),
      download: (0, D.jsx)(D.Fragment, {
        children: (0, D.jsx)("path", {
          d: "M12 3v13m-5-5 5 5 5-5M3 16v5h18v-5",
        }),
      }),
      chevron: (0, D.jsx)("path", { d: "m9 5 7 7-7 7" }),
      help: (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsx)("circle", { cx: "12", cy: "12", r: "9" }),
          (0, D.jsx)("path", { d: "M9 8a3 3 0 0 1 6 0c0 3-3 2-3 5M12 17h.01" }),
        ],
      }),
      close: (0, D.jsx)("path", { d: "m6 6 12 12M6 18 18 6" }),
      trash: (0, D.jsx)("path", { d: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5m4-5v5" }),
      plus: (0, D.jsx)("path", { d: "M12 5v14M5 12h14" }),
      minus: (0, D.jsx)("path", { d: "M5 12h14" }),
      fit: (0, D.jsx)(D.Fragment, {
        children: (0, D.jsx)("path", {
          d: "M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",
        }),
      }),
      eye: (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsx)("path", {
            d: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z",
          }),
          (0, D.jsx)("circle", { cx: "12", cy: "12", r: "3" }),
        ],
      }),
      cloud: (0, D.jsx)("path", {
        d: "M6 18a5 5 0 1 1 0-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1-1 9H6Z",
      }),
      arrow: (0, D.jsx)("path", { d: "M3 12h18m-6-6 6 6-6 6" }),
      shield: (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsx)("path", { d: "m12 2 9 4v7c0 5-9 9-9 9s-9-4-9-9V6l9-4Z" }),
          (0, D.jsx)("path", { d: "m8 12 3 3 5-6" }),
        ],
      }),
      chart: (0, D.jsx)(D.Fragment, {
        children: (0, D.jsx)("path", { d: "M3 3v18h18M6 16l5-5 4 2 6-8" }),
      }),
      image: (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsx)("rect", {
            x: "3",
            y: "3",
            width: "18",
            height: "18",
            rx: "2",
          }),
          (0, D.jsx)("circle", { cx: "8", cy: "8", r: "2" }),
          (0, D.jsx)("path", { d: "m3 18 6-6 4 4 3-3 5 5" }),
        ],
      }),
      settings: (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsx)("path", { d: "M4 7h16M4 17h16" }),
          (0, D.jsx)("circle", { cx: "9", cy: "7", r: "3" }),
          (0, D.jsx)("circle", { cx: "15", cy: "17", r: "3" }),
        ],
      }),
      building: (0, D.jsx)(D.Fragment, {
        children: (0, D.jsx)("path", {
          d: "M3 21h18M5 21V3h14v18M9 7h1m4 0h1M9 11h1m4 0h1M10 21v-6h4v6",
        }),
      }),
      grid: (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsx)("rect", {
            x: "3",
            y: "3",
            width: "18",
            height: "18",
            rx: "1",
          }),
          (0, D.jsx)("path", { d: "M3 9h18M3 15h18M9 3v18M15 3v18" }),
        ],
      }),
      check: (0, D.jsx)("path", { d: "m5 12 4 4L20 5" }),
      compass: (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsx)("circle", { cx: "12", cy: "12", r: "9" }),
          (0, D.jsx)("path", { d: "m16 8-2 6-6 2 2-6 6-2Z" }),
        ],
      }),
    };
  function G({ name: t, size: e = 18, style: n, className: l = "" }) {
    return (0, D.jsx)("svg", {
      width: e,
      height: e,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.7",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      style: n,
      className: l,
      "aria-hidden": "true",
      children: Q1[t] ?? Q1.wind,
    });
  }
  var Wt = Pt(Hl(), 1);
  var Gi = (t, e) =>
    t.x < e.x + e.width - 1e-6 &&
    t.x + t.width > e.x + 1e-6 &&
    t.y < e.y + e.depth - 1e-6 &&
    t.y + t.depth > e.y + 1e-6;
  function Ws(t, e) {
    return t.building.openings
      .filter(
        (n) =>
          R(n) === R(e) &&
          (n.a === e.id || n.b === e.id) &&
          ["door", "ramp", "window", "lightwell"].includes(n.kind),
      )
      .map((n) => {
        let l = n.kind === "door" ? n.width + 0.2 : n.kind === "ramp" ? 2 : 0.7,
          a = n.width + 0.4;
        if (n.normal.x !== 0)
          return {
            x: n.center.x <= e.x + 0.01 ? n.center.x : n.center.x - l,
            y: n.center.y - a / 2,
            width: l,
            depth: a,
          };
        let i = n.center.y <= e.y + 0.01;
        return {
          x: n.center.x - a / 2,
          y: i ? n.center.y : n.center.y - l,
          width: a,
          depth: l,
        };
      });
  }
  var qo = (t) =>
    t.kind === "lightwell" && t.wallId
      ? { x: t.center.x + t.normal.x * 0.5, y: t.center.y + t.normal.y * 0.5 }
      : t.center;

  function hasOpposingFlows(flow) {
    return flow?.actualAB > .005 && flow.actualBA > .005;
  }
  function openingFlowDirection(opening, flow) {
    let { net, actualNet, exchange } = flow;
    if (opening.kind==="vertical" && hasOpposingFlows(flow)) return "↕";
    net = actualNet ?? net;
    const wallLightwell = opening.kind === "lightwell" && opening.wallId;
    if (Math.abs(net) <= 0.005) {
      return exchange > 0.005 ? (wallLightwell && opening.normal.x ? "↔" : "↕") : "";
    }
    if (wallLightwell) {
      const { x, y } = opening.normal;
      return x ? (x * net > 0 ? "→" : "←") : (y * net > 0 ? "↓" : "↑");
    }
    const upward = opening.a === null ? net < 0 : net > 0;
    return upward ? "↑" : "↓";
  }

  const furnishing = (kind, x, y, width, depth, details = {}) => ({ kind, x, y, width, depth, ...details });
  const singleApartmentRooms = [
    ["living", 4, 2, 6, 4],
    ["kitchen", 4, 6, 6, 4],
    ["hall", 10, 2, 2, 8],
    ["bedroom", 12, 2, 6, 4],
    ["bedroom2", 12, 6, 3.6, 4],
    ["bath", 15.6, 6, 2.4, 4],
  ];
  const singleApartmentFurnishings = {
    living: [
      furnishing("rug", 0.73, 1.54, 2.62, 1.69),
      furnishing("sectional", 0.47, 0.93, 2.67, 1.27),
      furnishing("coffee", 1.53, 2.28, 1.02, 0.61),
      furnishing("armchair", 2.78, 2.23, 0.76, 0.76, { rotated: true }),
      furnishing("tv", 0.34, 3.46, 2.54, 0.41),
      furnishing("console", 4.83, 0.12, 0.96, 0.40),
      furnishing("plant", 0.32, 0.41, 0.55, 0.52),
      furnishing("plant", 5.12, 3.28, 0.64, 0.59),
    ],
    kitchen: [
      furnishing("counter", 0.11, 0.09, 5.78, 0.65),
      ...[2.79, 3.65].flatMap(x => [
        furnishing("chair", x, 1.37, 0.43, 0.35),
        furnishing("chair", x, 2.93, 0.43, 0.35, { flipped: true }),
      ]),
      furnishing("chair", 2.13, 2.12, 0.35, 0.43, { rotated: true, flipped: true }),
      furnishing("chair", 4.38, 2.12, 0.35, 0.43, { rotated: true }),
      furnishing("table", 2.64, 1.88, 1.60, 0.90),
    ],
    hall: [],
    bedroom: [
      furnishing("rug", 2.22, 0.73, 2.76, 2.13),
      furnishing("bed", 2.55, 1.33, 2.12, 2.55, { flipped: true }),
      furnishing("nightstand", 2.06, 3.32, 0.44, 0.53),
      furnishing("nightstand", 4.71, 3.32, 0.44, 0.53),
      furnishing("wardrobe", 0.10, 0.11, 1.20, 0.55),
      furnishing("plant", 0.34, 3.29, 0.65, 0.57),
    ],
    bedroom2: [
      furnishing("bed", 1.14, 0.10, 1.40, 2.08),
      furnishing("wardrobe", 3.02, 0.11, 0.52, 1.21, { rotated: true }),
      furnishing("console", 0.08, 2.69, 0.41, 0.94, { rotated: true }),
      furnishing("plant", 2.74, 3.17, 0.65, 0.67),
    ],
    bath: [
      furnishing("shower", 0.11, 0.11, 1.00, 0.98),
      furnishing("wc", 1.22, 0.11, 0.84, 0.98),
      furnishing("sink", 0.53, 3.22, 1.06, 0.67),
    ],
  };
  const diningChairs = [1.49, 2.08].flatMap(x => [
    furnishing("chair", x, 1.27, 0.38, 0.35),
    furnishing("chair", x, 2.43, 0.38, 0.35, { flipped: true }),
  ]);
  const furnishedKitchens = [
    furnishing("counter", 0.13, 0.19, 0.46, 3.58, { rotated: true }),
    ...diningChairs,
    furnishing("table", 1.38, 1.64, 1.19, 0.74, { plant: true }),
  ];
  const furnishedBedrooms = [
    furnishing("rug", 0.67, 0.76, 1.71, 1.99),
    furnishing("bed", 0.12, 0.97, 1.96, 1.55, { rotated: true, flipped: true }),
    furnishing("nightstand", 0.13, 0.54, 0.38, 0.35),
    furnishing("nightstand", 0.13, 2.56, 0.38, 0.32),
    furnishing("plant", 2.7, 0.16, 0.43, 0.43),
  ];
  const furnishedLivingA = [
    furnishing("rug", 0.78, 1.65, 2.38, 1.66),
    furnishing("sectional", 0.78, 1.15, 2.27, 1.18),
    furnishing("coffee", 1.48, 2.62, 1.03, 0.55),
    furnishing("armchair", 3.12, 1.93, 0.71, 0.70),
    furnishing("tv", 3.55, 2.72, 0.35, 1.07, { rotated: true }),
    furnishing("wardrobe", 0.16, 3.60, 3.22, 0.29),
    furnishing("plant", 0.17, 0.22, 0.44, 0.42),
    furnishing("lamp", 0.22, 3.10, 0.34, 0.34),
  ];
  const furnishedLivingB = [
    furnishing("rug", 1.15, 1.14, 2.12, 2.35),
    furnishing("sectional", 0.78, 1.12, 1.16, 2.42, { rotated: true, flipped: true }),
    furnishing("coffee", 2.07, 1.58, 0.59, 0.99, { rotated: true }),
    furnishing("armchair", 2.04, 2.68, 0.73, 0.72),
    furnishing("tv", 3.55, 2.14, 0.34, 1.58, { rotated: true }),
    furnishing("wardrobe", 0.16, 3.68, 3.19, 0.22),
    furnishing("plant", 0.17, 0.50, 0.44, 0.44),
  ];
  const furnishedBathrooms = [
    furnishing("shower", 0.10, 1.04, 0.78, 0.84),
    // Same proportions as the WC of the single apartment. The washbasin has the wall beside the door.
    furnishing("wc", 1.23, 1.17, 0.60, 0.70, { flipped: true }),
    furnishing("sink", 0.07, 0.24, 0.33, 0.66, { rotated: true, flipped: true }),
  ];

  function isSingleApartmentPlan(rooms) {
    if (rooms.length !== singleApartmentRooms.length) return false;
    const floor = R(rooms[0]);
    return singleApartmentRooms.every(([id, x, y, width, depth]) =>
      rooms.some(room => room.id === id && room.x === x && room.y === y &&
        room.width === width && room.depth === depth && R(room) === floor));
  }

  function apartmentFurnishings(scenario, room) {
    const apartment = /^(west|east)-[012](?:-(kitchen|hall|bath))?$/.exec(room.id);
    let pieces;
    let mirror = false;
    if (apartment) {
      const [, side, part = "bedroom"] = apartment;
      const east = side === "east";
      mirror = east && part !== "bedroom";
      pieces = {
        bedroom: [...furnishedBedrooms, furnishing("wardrobe", east ? 1.75 : 0.14, 3.52, 1.35, 0.41)],
        kitchen: furnishedKitchens,
        hall: east ? furnishedLivingB : furnishedLivingA,
        bath: furnishedBathrooms,
      }[part];
      if (east && part === "hall" && room.depth === 8) {
        // The kitchen occupies the north end of the shared volume.
        pieces = [...furnishedKitchens, ...furnishedLivingB.map(piece => ({ ...piece, y: piece.y + 4 }))];
      }
    } else {
      if (!isSingleApartmentPlan(scenario.building.rooms)) return;
      pieces = singleApartmentFurnishings[room.id];
    }
    return pieces.map(piece => ({
      ...piece,
      x: room.x + (mirror ? room.width - piece.x - piece.width : piece.x),
      y: room.y + piece.y,
      mirrored: mirror,
    }));
  }

  // Enclosed stairwells of the three-storey block. Older saved exercises keep their 3 m stairwell and its symbol.
  function isHalfTurnStair(scenario, room) {
    return room.role === "stair" && /^stair-\d$/.test(room.id) && Math.abs(room.width - 3) < 1e-6 &&
      scenario.building.rooms.some(other => /^landing-\d$/.test(other.id) && Math.abs(other.y - room.y - ENCLOSED_STAIR_DEPTH_M) < 1e-6);
  }

  // Car parks: the same stair, turned a quarter (turn: 1) at a time from a landing on the north side.
  // Offsets from the corner of the stairwell, clear of its doors on every level: turn, x, y, width, depth.
  const parkingStairs = {
    north: room => [3, 0.15, 0.13, 3.06, room.depth - 0.26],
    south: room => [3, 0.15, 0.13, 3.06, room.depth - 0.26],
    "north-west": () => [3, 0.15, 0.15, 3.06, 2.88],
    west: room => [3, 0.15, room.depth / 2 - 1.44, 2.4, 2.88],
    "south-west": room => [3, 0.15, room.depth - 3.03, 3.06, 2.88],
    core: () => [0, 0.14, 0.59, 2.88, 3.06],
    "south-east": () => [0, 0.14, 1.91, 1.88, 2.3],
    cage: room => [0, 0.06, 0.14, room.width - 0.12, 2.15],
  };
  function parkingStair(scenario, room) {
    const key = scenario.residentialPlan === "levels" ? /^f-?\d-stair-(.+)$/.exec(room.id)?.[1]
      : !scenario.residentialPlan && /^stair-[ab]--\d$/.test(room.id) ? "cage" : undefined;
    if (!key || !hasOwnKey(parkingStairs, key)) return;
    const links = scenario.building.openings.filter(port => port.kind === "vertical");
    const up = links.some(port => port.a === room.id), down = links.some(port => port.b === room.id);
    if (!up && !down) return;
    const [turn, x, y, width, depth] = parkingStairs[key](room);
    const piece = { kind: "halfturn", turn, x: room.x + x, y: room.y + y, width, depth, up, down };
    // A saved exercise can have another stairwell. It keeps the simple symbol.
    const inside = [0, width].every(a => [0, depth].every(b => roomContains(room, { x: piece.x + a, y: piece.y + b })));
    return inside && !Ws(scenario, room).some(zone => Gi(piece, zone)) ? piece : undefined;
  }

  function drawHalfTurnStair(context, piece, scale) {
    const { up, turn = 0 } = piece;
    const [width, depth] = turn % 2 ? [piece.depth, piece.width] : [piece.width, piece.depth];
    context.translate(piece.width * scale / 2, piece.depth * scale / 2);
    context.rotate(turn * Math.PI / 2);
    context.translate(-width * scale / 2, -depth * scale / 2);
    const landing = depth * 1.06 / 3.06, gap = 0.2, flight = (width - gap) / 2, steps = 8;
    const line = points => {
      context.beginPath();
      points.forEach(([x, y], i) => i ? context.lineTo(x * scale, y * scale) : context.moveTo(x * scale, y * scale));
      context.stroke();
    };
    context.strokeStyle = PLAN_LINE;
    for (const x of [0, flight + gap])
      for (let i = 0; i <= steps; i++) {
        const y = landing + (depth - landing) * i / steps;
        line([[x, y], [x + flight, y]]);
      }
    context.strokeStyle = PLAN_WALL;
    context.lineWidth = 1.2;
    context.fillStyle = "#fff";
    context.beginPath();
    context.rect(flight * scale, landing * scale, gap * scale, (depth - landing) * scale);
    context.fill();
    context.stroke();
    // Walking line: up from the right-hand flight on the lower floors, down from the last one.
    const left = flight / 2, right = width - flight / 2;
    const start = up ? right : left, end = up ? left : right, back = landing * 0.74;
    line([[start, depth - 0.1], [start, back], [end, back], [end, depth - 0.06]]);
    line([[end - 0.12, depth - 0.26], [end, depth - 0.06], [end + 0.12, depth - 0.26]]);
    context.beginPath();
    context.arc(start * scale, (depth - 0.1) * scale, Math.max(2, 0.05 * scale), 0, Math.PI * 2);
    context.fillStyle = PLAN_WALL;
    context.fill();
  }

  function Z1(t, e) {
    let n = [],
      l = Ws(t, e),
      a = 0.1,
      i = (h) => !l.some((r) => Gi(h, r)) &&
        (h.kind === "rug" || !n.some(r => r.kind !== "rug" && Gi(h, r))) &&
        (!e.outline || [h.x, h.x + h.width].every(x => [h.y, h.y + h.depth]
          .every(y => roomContains(e, { x, y })))),
      u = (h, r, s, m = !1) => {
        for (let g of m ? [!1, !0] : [!1]) {
          let S = g ? s : r,
            T = g ? r : s;
          if (S > e.width - 2 * a || T > e.depth - 2 * a) continue;
          let C = [e.x + a, e.x + e.width - S - a],
            c = [e.y + a, e.y + e.depth - T - a].flatMap((b) =>
              C.map((z) => ({ x: z, y: b, width: S, depth: T })),
            );
          for (let b = e.y + a; b <= e.y + e.depth - T - a + 1e-6; b += 0.25)
            for (let z = e.x + a; z <= e.x + e.width - S - a + 1e-6; z += 0.25)
              c.push({ x: z, y: b, width: S, depth: T });
          let p = c.find(i);
          if (p) return (n.push({ ...p, kind: h, rotated: g }), !0);
        }
        return !1;
      };
    const recess = recessBounds(e);
    if (recess) l.push(recess);
    if (e.role === "parking") {
      const ramp = rampPiece(t, e);
      if (ramp) {
        n.push(ramp);
        if (ramp.up && !ramp.path.covered) l.push({ x: e.x, y: e.y, width: ramp.x - e.x, depth: 5 }); // way out of the ramp
      }
      if (e.bays) return e.bays.map(bay => ({
        ...bay,
        kind: "stall",
        label: `P${bay.number}`,
        ...(bay.back === "west" || bay.back === "east") && {
          rotated: true, flipped: bay.back === "east", back: "north",
        },
      }));
      if (e.depth >= 16 && e.width >= 5) {
        let h = 0;
        for (let r of ["north", "south"]) {
          if (r === "north" && ramp?.path.covered) {
            for (const x of rampStalls(ramp, e)) {
              n.push({ x, y: e.y, width: PARKING_STALL_WIDTH, depth: 5, kind: "stall", back: r, label: `P${++h}` });
            }
            continue;
          }
          for (
            let s = e.x + 0.25;
            s + PARKING_STALL_WIDTH <= e.x + e.width - 0.24;
            s += PARKING_STALL_WIDTH
          ) {
            let m = {
              x: s,
              y: r === "north" ? e.y : e.y + e.depth - 5,
              width: PARKING_STALL_WIDTH,
              depth: 5,
            };
            i(m) && n.push({ ...m, kind: "stall", back: r, label: `P${++h}` });
          }
        }
      }
      return n;
    }
    if(t.thermalStudy==="rama")return ramaStairs(e);
    if (isHalfTurnStair(t, e)) {
      const floors = t.building.rooms.filter(room => /^stair-\d$/.test(room.id)).map(R);
      return [{ kind: "halfturn", x: e.x + 0.06, y: e.y + 0.14, width: e.width - 0.12, depth: 3.06,
        up: R(e) < Math.max(...floors) }];
    }
    const halfTurn = e.role === "stair" && parkingStair(t, e);
    if (halfTurn) return [halfTurn];
    if (e.role === "stair")
      return (
        n.push({
          kind: "stairs",
          x: e.x + 0.3,
          y: e.y + 0.2,
          width: e.width - 0.6,
          depth: Math.min(2, e.depth - 1.6),
        }),
        n
      );
    const model = apartmentFurnishings(t, e);
    if (model && model.every(piece => {
      if (piece.x < e.x + 0.05 || piece.y < e.y + 0.05 ||
          piece.x + piece.width > e.x + e.width - 0.05 ||
          piece.y + piece.depth > e.y + e.depth - 0.05 || !i(piece)) return false;
      n.push(piece);
      return true;
    })) return n;
    n.length = 0;
    let f = e.name.toLocaleLowerCase("fr");
    return (
      f.includes("chambre")
        ? (u("bed", 1.6, 2, !0) || u("bed", 0.9, 2, !0),
          u("wardrobe", 1.2, 0.55, !0), u("plant", 0.38, 0.38))
        : f.includes("séjour") || f.includes("salon")
          ? (u("sectional", 2.3, 1.12, !0) || u("sofa", 2.3, 0.85, !0),
            u("coffee", 1.1, 0.6, !0), u("plant", 0.44, 0.44))
          : f.includes("cuisine")
            ? (u("counter", 2.2, 0.65, !0), u("table", 0.8, 0.6, !0))
            : (f.includes("eau") || f.includes("bain")) &&
              (u("shower", 0.85, 0.85),
              u("wc", 0.5, 0.7, !0),
              u("sink", 0.5, 0.4, !0)),
      n
    );
  }
  function stairDirections(scenario, stair) {
    const multiLevelParking = !scenario.residentialPlan && scenario.building.rooms.some(room =>
      room.role === "parking" && R(room) !== R(stair),
    );
    if (!multiLevelParking) return ["up", "down"];
    return ["up", "down"].filter(direction => scenario.building.openings.some(opening =>
      opening.kind === "vertical" && (direction === "up" ? opening.a : opening.b) === stair.id,
    ));
  }

  const PLAN_WALL = "#1b1d21";
  const PLAN_LINE = "#8d949c";
  const PLAN_LINE_LIGHT = "#c3c8ce";

  // Furniture is plain line work, so that smoke, flows and equipment stand out on the plan.
  function drawResidentialFurniture(context, item, width, depth, scale) {
    context.scale(scale, scale);
    context.lineWidth = Math.max(0.014, 0.9 / scale);
    context.strokeStyle = PLAN_LINE;
    context.fillStyle = "#fff";

    function box(x, y, w, d, radius = 0.02) {
      context.beginPath();
      if (context.roundRect) context.roundRect(x, y, w, d, Math.min(radius, w / 2, d / 2));
      else context.rect(x, y, w, d);
      context.fill();
      context.stroke();
    }

    function oval(x, y, rx, ry = rx) {
      context.beginPath();
      context.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      context.fill();
      context.stroke();
    }

    function line(x1, y1, x2, y2) {
      context.beginPath();
      context.moveTo(x1, y1);
      context.lineTo(x2, y2);
      context.stroke();
    }

    switch (item.kind) {
      case "rug":
        context.strokeStyle = PLAN_LINE_LIGHT;
        context.setLineDash([0.08, 0.06]);
        box(0, 0, width, depth);
        context.setLineDash([]);
        break;
      case "bed": {
        box(0, 0, width, depth, 0.05);
        const pillows = width >= 1.3 ? 2 : 1;
        const pillow = (width - 0.26) / pillows;
        for (let p = 0; p < pillows; p++) box(0.12 + p * (pillow + 0.02), 0.14, pillow, 0.34, 0.05);
        line(0, 0.62, width, 0.62);
        line(0, 0.80, width, 0.80);
        break;
      }
      case "sectional":
      case "sofa":
      case "armchair": {
        const seatDepth = item.kind === "sectional" ? 0.77 : depth;
        const seats = item.kind === "armchair" ? 1 : 3;
        if (item.kind === "sectional") box(0, 0, Math.min(0.77, width / 3), depth, 0.06);
        box(0, 0, width, seatDepth, 0.06);
        box(0.12, 0.20, width - 0.24, seatDepth - 0.22, 0.04);
        for (let seat = 1; seat < seats; seat++) {
          const x = 0.12 + (width - 0.24) * seat / seats;
          line(x, 0.20, x, seatDepth - 0.02);
        }
        break;
      }
      case "counter":
        box(0, 0, width, depth);
        box(0.16, depth * 0.18, 0.48, depth * 0.60, 0.05);
        for (const x of [-0.115, 0.115])
          for (const y of [0.29, 0.71]) oval(width * 0.53 + x, depth * y, Math.min(0.08, depth * 0.155));
        line(width - 0.53, 0, width - 0.53, depth);
        line(width - 0.53, 0, width, depth);
        break;
      case "wardrobe":
        box(0, 0, width, depth);
        line(0, 0, width, depth);
        line(width, 0, 0, depth);
        break;
      case "chair":
        box(0, 0, width, depth, 0.06);
        line(0, 0.07, width, 0.07);
        break;
      case "tv":
      case "console":
        box(0, 0, width, depth);
        box(width * 0.14, depth * 0.38, width * 0.72, depth * 0.20);
        break;
      case "nightstand":
        box(0, 0, width, depth);
        oval(width / 2, depth / 2, depth * 0.28);
        break;
      case "lamp":
        oval(width / 2, depth / 2, width * 0.45, depth * 0.45);
        oval(width / 2, depth / 2, width * 0.14, depth * 0.14);
        break;
      case "plant": {
        const radius = Math.min(width, depth) / 2;
        oval(width / 2, depth / 2, radius);
        for (let leaf = 0; leaf < 6; leaf++) {
          const angle = leaf * Math.PI / 3;
          line(width / 2, depth / 2, width / 2 + Math.cos(angle) * radius * 0.9, depth / 2 + Math.sin(angle) * radius * 0.9);
        }
        break;
      }
      case "shower":
        box(0, 0, width, depth);
        line(0, 0, width, depth);
        line(width, 0, 0, depth);
        oval(width / 2, depth / 2, 0.05);
        break;
      case "wc":
        box(width * 0.08, 0, width * 0.84, depth * 0.30, 0.03);
        oval(width / 2, depth * 0.62, width * 0.34, depth * 0.35);
        break;
      case "sink":
        box(0, 0, width, depth);
        box(width * 0.14, depth * 0.14, width * 0.72, depth * 0.60, 0.07);
        break;
      default:
        box(0, 0, width, depth, 0.03);
    }
  }

  function parkingAisleLabel(plan,room) {
    if(room.role!=="parking" || room.bays || room.depth<16)return;
    const ramp=plan.building.openings.find(port=>port.kind==="vertical" && [port.a,port.b].includes(room.id));
    return {x:!ramp?room.x+.7:rampShapeOf(ramp)?17:ramp.center.x+3.1,y:room.y+9.8};
  }
  // Architectural symbols are separate from the air network. Stair footprints
  // also reserve space for the room captions and the equipment overlays.
  function ramaStairs(room) {
    if(room.role!=="stair")return [];
    const pieces=[];
    // Against the north wall on both levels. An arrival shows the opening and its guard rail.
    const floor=R(room), rise=ramaModule.pitch;
    if(floor<2)pieces.push({kind:"flight",x:2.32,y:floor?.12:.80,width:2.28,depth:floor?.76:.70,rise,arrival:floor===1});
    if(floor>0)pieces.push({kind:"spiral",x:5.155,y:.20,width:1.68,depth:1.68,rise,arrival:floor===2});
    return pieces;
  }
  function drawRamaStairs(ctx,piece,scale) {
    const w=piece.width*scale, d=piece.depth*scale;
    ctx.strokeStyle="#8c939b";
    ctx.lineWidth=Math.max(.8,scale*.019);
    ctx.beginPath();
    if(piece.kind==="flight") {
      ctx.rect(0,0,w,d);
      for(let k=1;k<11;k++) {
        ctx.moveTo(w*k/11,0);
        ctx.lineTo(w*k/11,d);
      }
      ctx.moveTo(.95*w,d/2);ctx.lineTo(.06*w,d/2);
      ctx.lineTo(.15*w,d*.28);ctx.moveTo(.06*w,d/2);ctx.lineTo(.15*w,d*.72);
    } else {
      const r=w/2;
      ctx.translate(r,r);
      for(const radius of [r*.26,r*.64,r]) {
        ctx.moveTo(radius*Math.cos(2.6),radius*Math.sin(2.6));
        ctx.arc(0,0,radius,2.6,7.36);
      }
      for(let k=0;k<=13;k++){
        const theta=2.6+4.76*k/13;
        ctx.moveTo(.26*r*Math.cos(theta),.26*r*Math.sin(theta));
        ctx.lineTo(r*Math.cos(theta),r*Math.sin(theta));
      }
    }
    ctx.stroke();
  }
  function ramaLandings(ctx,floor,X,Y,scale) {
    ctx.save();
    ctx.translate(X(0),Y(0));ctx.scale(scale,scale);
    ctx.strokeStyle="#92969b";ctx.lineWidth=Math.max(.017,.8/scale);
    const line=(a,b,c,d)=>{ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();};
    const flight=(x,y,w,h,count)=>{
      ctx.strokeRect(x,y,w,h);
      for(let k=1;k<count;k++)line(x,y+h*k/count,x+w,y+h*k/count);
      line(x+w/2,y+h*.9,x+w/2,y+h*.08);
      line(x+w/2,y+h*.08,x+w*.32,y+h*.08+.23);
      line(x+w/2,y+h*.08,x+w*.68,y+h*.08+.23);
    };
    const {short,long,width:w,upper}=ramaModule;
    ctx.setLineDash([.1,.09]);
    ctx.strokeRect(-2.6,0,2.6,short);
    if(floor===2)ctx.strokeRect(0,0,upper-w,short);
    ctx.setLineDash([]);
    flight(-2.6,1.48,1.32,2.86,12);
    if(floor===0) {
      flight(-2.6,short,2.6,.72,2);
      const end=w+long, deck=end+1.50, edge=.68+2*w, bottom=edge+1.50;
      line(w+1.45,bottom,deck,bottom);line(deck,bottom,deck,edge-w);
      for(let k=0;k<=4;k++)line(w+1.45+k*.2625,edge,w+1.45+k*.2625,bottom);
      for(let k=0;k<=3;k++)line(deck+k*.2,edge-w,deck+k*.2,edge-w+.91);
      line(end,edge,deck,edge);
    }
    ctx.restore();
  }

  function k1(t, e, n, l, a, i, pieces) {
    t.save();
    if (n.westRecess || n.outline) traceRoom(t, n, l, a, 1 / i);
    else {
      t.beginPath();
      t.rect(l(n.x) + 1, a(n.y) + 1, n.width * i - 2, n.depth * i - 2);
    }
    (t.clip(),
      (t.strokeStyle = "#bfc1c4"),
      (t.fillStyle = "#f1f1f2"),
      (t.lineWidth = Math.max(0.8, 0.025 * i)),
      (t.lineJoin = "round"));
    for (const u of pieces) {
      (t.save(), t.translate(l(u.x), a(u.y)));
      if(u.kind==="flight" || u.kind==="spiral" || u.kind==="halfturn" || u.kind==="ramp") {
        if(u.kind==="ramp")drawTurningRamp(t,u,i);
        else if(u.kind==="halfturn")drawHalfTurnStair(t,u,i);
        else drawRamaStairs(t,u,i);
        t.restore();
        continue;
      }
      if (u.mirrored) {
        t.translate(u.width * i, 0);
        t.scale(-1, 1);
      }
      let o = u.rotated ? u.depth : u.width,
        f = u.rotated ? u.width : u.depth;
      (u.rotated && (t.translate(u.width * i, 0), t.rotate(Math.PI / 2)),
        u.flipped && (t.translate(o * i, f * i), t.rotate(Math.PI)));
      if (u.kind !== "stall" && u.kind !== "stairs") {
        drawResidentialFurniture(t, u, o, f, i);
        t.restore();
        continue;
      }
      let h = (m, g, S, T, C = !0) => {
          (C && t.fillRect(m * i, g * i, S * i, T * i),
            t.strokeRect(m * i, g * i, S * i, T * i));
        },
        r = (m, g, S, T) => {
          (t.beginPath(),
            t.moveTo(m * i, g * i),
            t.lineTo(S * i, T * i),
            t.stroke());
        };
      switch (u.kind) {
        case "stall": {
          const occupied = e.fires.some(fire=>fire.roomId===n.id &&
            Math.abs(fire.position.x-u.x-u.width/2)*i<20 &&
            Math.abs(fire.position.y-u.y-u.depth/2)*i<20);
          (r(0, 0, 0, f),
            r(o, 0, o, f),
            r(0, u.back === "north" ? 0 : f, o, u.back === "north" ? 0 : f),
            (t.fillStyle = "#92969b"),
            (t.font = PLAN_SYMBOL_FONT),
            (t.textAlign = "center"),
            t.fillText(u.label ?? "", (o * i) / 2, f*i*(occupied && f*i>52 ? .16 : .5)));
          break;
        }
        case "stairs": {
          h(0, 0, o, f, !1);
          for (let m = 1; m < 8; m++) r(0, (m * f) / 8, o, (m * f) / 8);
          ((t.strokeStyle = "#8c939b"), (t.lineWidth = 1.5));
          const directions = stairDirections(e, n);
          for (const direction of directions) {
            const up = direction === "up";
            const x = o * (directions.length === 1 ? 0.5 : up ? 0.3 : 0.7);
            const start = up ? f - 0.15 : 0.15;
            const end = up ? 0.15 : f - 0.15;
            const tip = end + (up ? 0.2 : -0.2);
            r(x, start, x, end);
            r(x, end, x - 0.16, tip);
            r(x, end, x + 0.16, tip);
          }
          break;
        }
      }
      t.restore();
    }
    const aisle = parkingAisleLabel(e,n);
    (aisle &&
      (t.setLineDash([5, 5]),
      t.beginPath(),
      t.moveTo(l(n.x + 0.7), a(n.y + 8)),
      t.lineTo(l(n.x + n.width - 0.7), a(n.y + 8)),
      t.stroke(),
      t.setLineDash([]),
      (t.fillStyle = "#8c939b"),
      (t.font = PLAN_SYMBOL_FONT),
      (t.textAlign = "left"),
      t.fillText("Allée 6 m", l(aisle.x), a(aisle.y))),
      t.restore());
  }
  var Et = Pt(He(), 1),
    Li = (t, e, n) => Math.max(e, Math.min(n, t));
  function pointOnWall(wall, point, tolerance) {
    const frame = segmentFrame([wall.start.x, wall.start.y], [wall.end.x, wall.end.y]);
    const { distance, along } = frame.locate([point.x, point.y]);
    return Math.abs(distance) < tolerance && along >= 0 && along <= frame.length;
  }
  function Jb(t, e, n = 0) {
    return !t.building.walls.some(wall => R(wall) === n && pointOnWall(wall, e, 0.1));
  }
  function J1(t, e, group = "") {
    const onPlan = item => R(item) === e && (!group || group === item.planBuilding);
    const rooms = t.building.rooms.filter(onPlan);
    const roomIds = new Set(rooms.map(room => room.id));
    const equipmentOnPlan = item => R(item) === e && (!group || rooms.some(room =>
      item.position.x >= room.x - 2 && item.position.x <= room.x + room.width + 2 &&
      item.position.y >= room.y - 2 && item.position.y <= room.y + room.depth + 2,
    ));
    return {
      ...t,
      building: {
        ...t.building, rooms,
        walls: t.building.walls.filter(onPlan),
        openings: t.building.openings.flatMap(opening => {
          if (onPlan(opening)) return [opening];
          if (opening.kind !== "vertical" || !roomIds.has(opening.b)) return [];
          if (opening.route) return [{ ...opening, center: opening.upperCenter }];
          return rooms.some(room => room.id === opening.b && room.role === "parking") ? [opening] : [];
        }),
      },
      fans: t.fans.filter(equipmentOnPlan),
      fires: t.fires.filter(equipmentOnPlan),
      detectors: (t.detectors ?? []).filter(detector =>
        R(detector) === e && rooms.some(room => roomContains(room, detector.position)),
      ),
    };
  }
  function planFloorLabel(scenario, floor) {
    const label = residentialPlans[scenario.residentialPlan]?.floorLabels?.[floor] ?? Xt(floor);
    if (scenario.residentialPlan === "levels" && floor < 0) return `${label} · Parking`;
    if (scenario.residentialPlan === "moliere") {
      if (floor === 6) return "Attique";
      if (floor === -3) return `${label} · Caves`;
      if (floor < 0) return `${label} · Parking`;
    }
    if (scenario.residentialPlan === "ferrajo" && floor === -1) return `${label} · Parking`;
    return label;
  }
  function initialSelection(scenario) {
    if ((scenario.residentialPlan==="ferrajo" || isKitchenExercise(scenario) || isBlindRoomExercise(scenario)) && scenario.fires.length===1)
      return {type:"room",id:scenario.fires[0].roomId};
    if(scenario.thermalStudy==="rama") {
      const fire=scenario.fires.find(f=>f.active);
      if(fire)return {type:"fire",id:fire.id};
    }
    return scenario.fans.length ? {type:"fan",id:scenario.fans[0].id}
      : {type:"room",id:scenario.building.rooms[0].id};
  }
  function initialPlanFloor(scenario) {
    if(scenario.thermalStudy==="rama" && scenario.fires.some(f=>f.active))
      return R(scenario.fires.find(f=>f.active));
    return (scenario.residentialPlan || isKitchenExercise(scenario) || isBlindRoomExercise(scenario)) && scenario.fires[0]
      ? R(scenario.fires[0]) : Math.min(...scenario.building.rooms.map(R));
  }
  const MAX_WIND_SPEED = 20;
  const WIND_SPEED_STEP = 0.5;
  const WIND_DIRECTIONS = [
    { short: "E", name: "l’est", row: 2, column: 3 },
    { short: "SE", name: "le sud-est", row: 3, column: 3 },
    { short: "S", name: "le sud", row: 3, column: 2 },
    { short: "SO", name: "le sud-ouest", row: 3, column: 1 },
    { short: "O", name: "l’ouest", row: 2, column: 1 },
    { short: "NO", name: "le nord-ouest", row: 1, column: 1 },
    { short: "N", name: "le nord", row: 1, column: 2 },
    { short: "NE", name: "le nord-est", row: 1, column: 3 },
  ];

  function PlanWindControl({ environment, onChange }) {
    const [expanded, setExpanded] = (0, Wt.useState)(false);
    const control = (0, Wt.useRef)(null);
    const trigger = (0, Wt.useRef)(null);
    const panel = (0, Wt.useRef)(null);
    const panelId = (0, Wt.useId)();
    const speed = environment.windMPS;
    const angle = environment.windAngle % 360;
    const direction = WIND_DIRECTIONS[Math.round(angle / 45) % WIND_DIRECTIONS.length];
    const degrees = angle.toLocaleString("fr-CH", { maximumFractionDigits: 2 });
    const changeSpeed = amount => {
      const next = Number((speed + amount).toFixed(6));
      onChange({ windMPS: Li(next, 0, MAX_WIND_SPEED) });
    };

    (0, Wt.useLayoutEffect)(() => {
      if (!expanded) return;
      const positionPanel = () => {
        if (!trigger.current || !panel.current) return;
        const anchor = trigger.current.getBoundingClientRect();
        const top = anchor.bottom + 6;
        panel.current.style.top = `${top}px`;
        panel.current.style.right = `${Math.max(8, window.innerWidth - anchor.right)}px`;
        panel.current.style.maxHeight = `${Math.max(0, window.innerHeight - top - 8)}px`;
      };
      const dismissOutside = event => {
        if (!control.current?.contains(event.target)) setExpanded(false);
      };
      const dismissOnEscape = event => {
        if (event.key !== "Escape") return;
        event.preventDefault();
        event.stopPropagation();
        setExpanded(false);
        trigger.current?.focus();
      };
      positionPanel();
      const observer = new ResizeObserver(positionPanel);
      observer.observe(trigger.current);
      observer.observe(control.current.closest(".plan-top-overlays"));
      window.addEventListener("resize", positionPanel);
      window.addEventListener("scroll", positionPanel, true);
      document.addEventListener("pointerdown", dismissOutside);
      document.addEventListener("focusin", dismissOutside);
      document.addEventListener("keydown", dismissOnEscape);
      return () => {
        observer.disconnect();
        window.removeEventListener("resize", positionPanel);
        window.removeEventListener("scroll", positionPanel, true);
        document.removeEventListener("pointerdown", dismissOutside);
        document.removeEventListener("focusin", dismissOutside);
        document.removeEventListener("keydown", dismissOnEscape);
      };
    }, [expanded]);

    const arrow = (0, Et.jsx)("span", {
      className: "wind-arrow",
      style: { transform: `rotate(${angle}deg)` },
      children: (0, Et.jsx)(G, { name: "arrow", size: 15 }),
    });
    return (0, Et.jsxs)("div", {
      ref: control,
      children: [
        (0, Et.jsxs)("button", {
          type: "button",
          className: "wind-indicator",
          ref: trigger,
          "aria-expanded": expanded,
          "aria-controls": expanded ? panelId : undefined,
          "aria-label": `Régler le vent · ${yt(speed, 1)} m/s · vers ${direction.name} · ${degrees}°`,
          title: "Régler le vent et la température extérieure",
          onClick: () => setExpanded(open => !open),
          children: [
            (0, Et.jsxs)("span", {
              className: "wind-values",
              children: [
                (0, Et.jsx)("span", { children: `Vent ${yt(speed, 1)} m/s` }),
                (0, Et.jsxs)("span", {
                  className: "wind-direction",
                  children: [arrow, `Vers ${direction.short} · ${degrees}°`],
                }),
              ],
            }),
            (0, Et.jsx)("span", {
              className: "wind-chevron",
              children: (0, Et.jsx)(G, { name: "chevron", size: 14 }),
            }),
          ],
        }),
        expanded && (0, Et.jsxs)("section", {
          id: panelId,
          ref: panel,
          className: "wind-panel",
          "aria-label": "Réglages du vent et de la température extérieure",
          children: [
            (0, Et.jsxs)("div", {
              className: "wind-speed-controls",
              children: [
                (0, Et.jsx)("button", {
                  type: "button",
                  "aria-label": "Diminuer la vitesse du vent de 0,5 m/s",
                  disabled: speed <= 0,
                  onClick: () => changeSpeed(-WIND_SPEED_STEP),
                  children: (0, Et.jsx)(G, { name: "minus", size: 16 }),
                }),
                (0, Et.jsx)(Vi, {
                  label: "Vitesse du vent",
                  value: speed,
                  min: 0,
                  max: MAX_WIND_SPEED,
                  decimalComma: true,
                  unit: "m/s",
                  onChange: value => onChange({ windMPS: value }),
                }),
                (0, Et.jsx)("button", {
                  type: "button",
                  "aria-label": "Augmenter la vitesse du vent de 0,5 m/s",
                  disabled: speed >= MAX_WIND_SPEED,
                  onClick: () => changeSpeed(WIND_SPEED_STEP),
                  children: (0, Et.jsx)(G, { name: "plus", size: 16 }),
                }),
                (0, Et.jsx)(ll, {
                  label: "Vitesse du vent (m/s)",
                  value: speed,
                  min: 0,
                  max: MAX_WIND_SPEED,
                  step: "any",
                  showCaption: false,
                  onChange: value => onChange({ windMPS: Number(value.toFixed(1)) }),
                }),
              ],
            }),
            (0, Et.jsxs)("fieldset", {
              className: "wind-direction-picker",
              children: [
                (0, Et.jsx)("legend", { children: "Direction du vent" }),
                (0, Et.jsxs)("div", {
                  className: "wind-direction-controls",
                  children: [
                    (0, Et.jsxs)("div", {
                      className: "wind-rose",
                      children: [
                        (0, Et.jsx)("span", { className: "wind-rose-needle", children: arrow }),
                        ...WIND_DIRECTIONS.map((item, index) => (0, Et.jsx)("button", {
                          type: "button",
                          style: { gridRow: item.row, gridColumn: item.column },
                          "aria-label": `Vers ${item.name}`,
                          "aria-pressed": angle === index * 45,
                          onClick: () => onChange({ windAngle: index * 45 }),
                          children: item.short,
                        }, item.short)),
                      ],
                    }),
                    (0, Et.jsx)(Vi, {
                      label: "Angle en degrés",
                      value: environment.windAngle,
                      min: 0,
                      max: 360,
                      decimalComma: true,
                      unit: "°",
                      onChange: value => onChange({ windAngle: value }),
                    }),
                  ],
                }),
              ],
            }),
            (0, Et.jsx)("div", {
              className: "wind-temperature",
              children: (0, Et.jsx)(Vi, {
                label: "Température extérieure",
                value: environment.temperatureC,
                min: -20,
                max: 45,
                decimalComma: true,
                unit: "°C",
                onChange: value => onChange({ temperatureC: value }),
              }),
            }),
          ],
        }),
      ],
    });
  }

  // The gauge follows the smokiest volume in mg/m³. Its marks match 20 m and 10 m of visibility.
  const SMOKE_GAUGE_MAX = 1000;
  const SMOKE_GAUGE_GREEN = 3000 / (8.7 * 20);
  const SMOKE_GAUGE_WARNING = 3000 / (8.7 * 10);
  const SMOKE_GAUGE_CENTER = { x: 72, y: 63 };
  const SMOKE_GAUGE_GRADUATIONS = [0, 5, SMOKE_GAUGE_GREEN, SMOKE_GAUGE_WARNING, 100, 300, SMOKE_GAUGE_MAX];
  const SMOKE_GAUGE_MAJOR_GRADUATIONS = [0, SMOKE_GAUGE_GREEN, SMOKE_GAUGE_WARNING, SMOKE_GAUGE_MAX];

  function smokeGaugePoint(level, radius) {
    const progress = Math.log1p(Li(level, 0, SMOKE_GAUGE_MAX)) / Math.log1p(SMOKE_GAUGE_MAX);
    const direction = Ra(180 + 180 * progress);
    return {
      x: SMOKE_GAUGE_CENTER.x + radius * direction.x,
      y: SMOKE_GAUGE_CENTER.y + radius * direction.y,
    };
  }

  function planFireStatus(fires, snapshot) {
    if (!fires.length) return { label: "Aucun foyer", active: false };
    const enabled = fires.filter(fire => fire.active);
    if (!enabled.length) {
      return { label: fires.length === 1 ? "Foyer désactivé" : "Foyers désactivés", active: false };
    }
    const available = enabled.filter(fire => snapshot.combustion?.fires[fire.id]?.fuelRemainingMJ !== 0);
    if (!available.length) return { label: "Combustible épuisé", active: false };
    const started = available.filter(fire => snapshot.time >= fire.delay);
    if (!started.length || snapshot.time === 0) {
      return { label: available.length === 1 ? "Foyer en attente" : "Foyers en attente", active: false };
    }
    const heating = started.filter(fire => snapshot.combustion.fires[fire.id]?.roomHeatKW > 0);
    const smoking = heating.filter(fire => snapshot.combustion.fires[fire.id].roomSmokeGPS > 0);
    if (!smoking.length) {
      const smokeOnly = started.some(fire => snapshot.combustion.fires[fire.id]?.roomSmokeGPS > 0);
      const burning = started.some(fire => snapshot.combustion.fires[fire.id]?.powerKW > 0);
      const label = heating.length ? (smokeOnly ? "Apports séparés" : "Chaleur sans fumée")
        : smokeOnly ? "Fumée sans chaleur" : burning ? "Sans apport au local" : "Combustion nulle";
      return { label, active: false, heating: heating.length > 0, burning };
    }
    if (smoking.every(fire => snapshot.combustion.fires[fire.id].embers))
      return { label: "Braises, air insuffisant", active: true, heating: true };
    return { label: smoking.length === 1 ? "Foyer actif" : `${smoking.length} foyers actifs`, active: true, heating: true };
  }

  const peakSmoke = snapshot => Math.max(0, ...Object.values(snapshot.rooms).map(room => room.concentration * 1000));

  function smokeGaugeState(fires, snapshot) {
    const fire = planFireStatus(fires, snapshot);
    const rooms = Object.values(snapshot.rooms);
    const coAvailable = rooms.length > 0 && rooms.every(room => Number.isFinite(room.coPPM) && room.coPPM >= 0);
    const coBelow = coAvailable && rooms.every(room => room.coPPM < CO_RESIDENT_CRITERION_PPM);
    const smoke = peakSmoke(snapshot);
    const clear = smoke <= SMOKE_GAUGE_GREEN;
    const green = !fire.burning && !fire.heating && clear && coBelow;
    let clearance;
    if (green && snapshot.emittedG > 0) clearance = "Repères de l’exercice atteints";
    else if (!fire.heating && clear && !coBelow)
      clearance = coAvailable ? `CO simulé ≥ ${CO_RESIDENT_CRITERION_PPM} ppm` : "CO indisponible";
    return { fire, green, smoke, clearance };
  }

  function PlanSmokeGauge({ snapshot, fires, compact }) {
    const gradientId = (0, Wt.useId)();
    const { fire, green, smoke, clearance } = smokeGaugeState(fires, snapshot);
    const tip = smokeGaugePoint(smoke, 39);
    const greenEnd = (smokeGaugePoint(SMOKE_GAUGE_GREEN, 50).x - 22) / 100;
    const warning = (smokeGaugePoint(SMOKE_GAUGE_WARNING, 50).x - 22) / 100;
    return (0, Et.jsxs)("div", {
      className: `plan-smoke-gauge${compact ? " is-compact" : ""}`,
      "data-green": green,
      role: "group",
      "aria-label": "Manomètre de fumée",
      children: [
        (0, Et.jsxs)("div", {
          className: "smoke-gauge-reading",
          children: [
            (0, Et.jsx)("span", { children: compact ? "Fumée max." : "Fumée maximale" }),
            (0, Et.jsxs)("strong", {
              className: "smoke-gauge-value",
              children: [formatSmokeConcentration(smoke / 1000), " ", (0, Et.jsx)("small", { children: SMOKE_CONCENTRATION_UNIT })],
            }),
          ],
        }),
        (0, Et.jsxs)("svg", {
          className: "smoke-gauge-dial",
          viewBox: "0 0 144 70",
          "aria-hidden": true,
          focusable: "false",
          children: [
            (0, Et.jsx)("defs", {
              children: (0, Et.jsxs)("linearGradient", {
                id: gradientId,
                x1: "0%", x2: "100%", y1: "0%", y2: "0%",
                children: [
                  (0, Et.jsx)("stop", { offset: "0%", stopColor: "#a1d974" }),
                  (0, Et.jsx)("stop", { offset: greenEnd, stopColor: "#a1d974" }),
                  (0, Et.jsx)("stop", { offset: warning, stopColor: "#e6cf61" }),
                  (0, Et.jsx)("stop", { offset: "72%", stopColor: "#ee8b4d" }),
                  (0, Et.jsx)("stop", { offset: "100%", stopColor: "#da1b28" }),
                ],
              }),
            }),
            (0, Et.jsx)("path", {
              className: "smoke-gauge-arc",
              d: "M22 63A50 50 0 0 1 122 63",
              fill: "none",
              stroke: `url(#${gradientId})`,
              strokeWidth: 7,
              strokeLinecap: "round",
            }),
            (0, Et.jsx)("g", {
              className: "smoke-gauge-ticks",
              children: SMOKE_GAUGE_GRADUATIONS.map(level => {
                const start = smokeGaugePoint(level, SMOKE_GAUGE_MAJOR_GRADUATIONS.includes(level) ? 40 : 43);
                const end = smokeGaugePoint(level, 45);
                return (0, Et.jsx)("line", { x1: start.x, y1: start.y, x2: end.x, y2: end.y }, level);
              }),
            }),
            (0, Et.jsx)("line", {
              className: "smoke-gauge-needle",
              x1: SMOKE_GAUGE_CENTER.x, y1: SMOKE_GAUGE_CENTER.y, x2: tip.x, y2: tip.y,
            }),
            (0, Et.jsx)("circle", {
              className: "smoke-gauge-hub",
              cx: SMOKE_GAUGE_CENTER.x, cy: SMOKE_GAUGE_CENTER.y, r: 3.1,
            }),
          ],
        }),
        (0, Et.jsx)("div", {
          className: "smoke-gauge-visibility",
          title: "Volume le plus enfumé. Distance estimée pour un repère réfléchissant.",
          children: `Visibilité ${visibilityLabel(smoke / 1000)}`,
        }),
        (0, Et.jsxs)("div", {
          className: `smoke-gauge-fire${fire.active ? " is-active" : ""}`,
          children: [(0, Et.jsx)(G, { name: "fire", size: 13 }), (0, Et.jsx)("span", { children: fire.label })],
        }),
        clearance && (0, Et.jsxs)("div", {
          className: "smoke-gauge-clearance",
          role: "status",
          title: `Repères d’exercice. Visibilité d’au moins 20 m et CO sous ${CO_RESIDENT_CRITERION_PPM} ppm dans chaque volume, foyer éteint. Une réintégration réelle dépend de l’ensemble des contrôles.`,
          children: [clearance, green && (0, Et.jsx)("small", { children: "Ne vaut pas une autorisation de réintégrer les lieux." })],
        }),
      ],
    });
  }

  const DEFAULT_PLAN_ZOOM = 1.1;
  const DETECTOR_DRAG_TYPE = "application/x-ecasmoke-detector";
  const DETECTOR_CHANNELS = [
    { key: "co", label: "CO", unit: "ppm", decimals: 1, unavailable: "Place le détecteur dans un volume pour afficher son CO." },
    { key: "o2", label: "O₂", unit: "% vol.", decimals: 1 },
    { key: "h2s", label: "H₂S", unit: "ppm", decimals: 1, unavailable: "Voie non modélisée" },
    { key: "ex", label: "Ex", unit: "% LIE", decimals: 0, unavailable: "Voie non modélisée" },
  ];
  const DEFAULT_DETECTOR_ALARMS = {
    co: { a1: 20, a2: 100 },
    o2: { a1: 19, a2: 23, direction: "split" },
    h2s: { a1: 5, a2: 10 },
  };

  function detectorAlarmSettings(detector, channel) {
    return detector.alarms?.[channel] ?? DEFAULT_DETECTOR_ALARMS[channel] ?? {};
  }

  function detectorThresholdOrderIsValid(channel, direction, a1, a2) {
    if (a1 === undefined || a2 === undefined) return true;
    if (channel !== "o2" || direction === "high") return a1 <= a2;
    if (direction === "split") return a1 < a2;
    return a1 >= a2;
  }

  function detectorReadings(detector, roomReading) {
    const localValues = { co: roomReading?.coPPM, o2: roomReading?.oxygenVolumePercent, h2s: roomReading?.h2sPPM };
    return DETECTOR_CHANNELS.map(channel => {
      const sample = localValues[channel.key];
      const value = Number.isFinite(sample) && sample >= 0 ? sample : null;
      const settings = detectorAlarmSettings(detector, channel.key);
      const triggered = key => {
        const threshold = settings[key];
        if (value === null || !Number.isFinite(threshold)) return false;
        const lowAlarm = channel.key === "o2" && settings.direction !== "high" &&
          (settings.direction !== "split" || key === "a1");
        return lowAlarm ? value <= threshold : value >= threshold;
      };
      const alarm = triggered("a2") ? "a2" : triggered("a1") ? "a1" : undefined;
      return { ...channel, value, alarm };
    });
  }

  const detectorAlarmLabels = { a1: "Alarme 1", a2: "Alarme 2" };

  function highestDetectorAlarm(scenario, snapshot) {
    let highest;
    for (const detector of scenario.detectors ?? []) {
      const room = jt(scenario, detector.position, R(detector));
      if (!room) continue;
      for (const { alarm } of detectorReadings(detector, snapshot.rooms[room.id])) {
        if (alarm === "a2") return alarm;
        if (alarm === "a1") highest = alarm;
      }
    }
    return highest;
  }

  function useDetectorAlarmSound(alarm) {
    const contextRef = (0, tt.useRef)(null);
    const [muted, setMuted] = (0, tt.useState)(false);
    // Unlock Web Audio from the play or sound button gesture, including when no alarm has fired yet.
    const prepare = () => {
      const AudioContext = window.AudioContext ?? window.webkitAudioContext;
      if (!AudioContext) return;
      try {
        const context = contextRef.current ??= new AudioContext();
        if (context.state !== "running") context.resume().catch(() => {});
      } catch {
        // Audio can be disabled by the browser. The visual alarm remains available.
      }
    };
    (0, tt.useEffect)(() => {
      const context = contextRef.current;
      if (!alarm || muted || !context) return;
      const output = context.createGain();
      output.connect(context.destination);
      const urgent = alarm === "a2";
      const ring = () => {
        if (context.state !== "running") return;
        const start = context.currentTime + 0.015;
        for (const delay of urgent ? [0, 0.16] : [0]) {
          const at = start + delay;
          const tone = context.createOscillator();
          const envelope = context.createGain();
          tone.frequency.value = urgent ? 1360 : 940;
          envelope.gain.setValueAtTime(0, at);
          envelope.gain.linearRampToValueAtTime(urgent ? 0.12 : 0.08, at + 0.008);
          envelope.gain.linearRampToValueAtTime(0, at + 0.11);
          tone.connect(envelope);
          envelope.connect(output);
          tone.onended = () => { tone.disconnect(); envelope.disconnect(); };
          tone.start(at);
          tone.stop(at + 0.11);
        }
      };
      ring();
      const timer = setInterval(ring, urgent ? 650 : 1400);
      return () => { clearInterval(timer); output.disconnect(); };
    }, [alarm, muted]);
    (0, tt.useEffect)(() => () => {
      contextRef.current?.close().catch(() => {});
      contextRef.current = null;
    }, []);
    return {
      muted,
      prepare,
      toggle() {
        if (muted) prepare();
        setMuted(!muted);
      },
    };
  }

  function MultigasReadout({ detector, roomReading, compact, collapsed, onToggle, alarmMuted, onToggleAlarmSound }) {
    const regionId = (0, Wt.useId)();
    const readings = detectorReadings(detector, roomReading);
    const alarms = ["a2", "a1"].flatMap(level => {
      const gases = readings.filter(reading => reading.alarm === level).map(reading => reading.label);
      return gases.length ? [(0, Et.jsx)("span", {
        "data-alarm": level, children: `${detectorAlarmLabels[level]} · ${gases.join(", ")}`,
      }, level)] : [];
    });
    const label = detector.id.replace(/^detector-/, "D");
    return (0, Et.jsxs)("article", {
      className: "detector-readout",
      "data-collapsed": collapsed,
      "data-compact": compact,
      "data-detector-id": detector.id,
      "aria-label": "Mesures du Multigaz",
      children: [
        (0, Et.jsxs)("div", {
          className: "detector-readout-controls",
          children: [
            (0, Et.jsxs)("button", {
              className: "detector-readout-header",
              type: "button",
              "aria-expanded": !collapsed,
              "aria-controls": regionId,
              "aria-label": collapsed ? "Développer l’écran multigaz" : "Réduire l’écran multigaz",
              onClick: onToggle,
              children: [
                (0, Et.jsx)(G, { name: "detector", size: 13 }),
                (0, Et.jsx)("span", { className: "detector-readout-title", title: label, children: "Multigaz" }),
                (0, Et.jsx)(G, {
                  name: collapsed ? "plus" : "minus", size: 13, className: "detector-readout-toggle",
                }),
              ],
            }),
            (0, Et.jsx)("button", {
              className: "detector-sound-button",
              type: "button",
              "aria-label": "Son des alarmes du Multigaz",
              "aria-pressed": !alarmMuted,
              title: alarmMuted ? "Activer le son des alarmes" : "Couper le son des alarmes",
              onClick: onToggleAlarmSound,
              children: (0, Et.jsx)(G, { name: alarmMuted ? "muted" : "sound", size: 14 }),
            }),
          ],
        }),
        (0, Et.jsx)("div", {
          id: regionId,
          hidden: collapsed,
          className: "detector-readout-measures",
          children: readings.map(reading => (0, Et.jsxs)("div", {
            className: "detector-reading",
            "data-gas": reading.key,
            "data-alarm": reading.alarm,
            "aria-label": reading.value === null ? `${reading.label} indisponible` : undefined,
            title: reading.value === null ? reading.unavailable : undefined,
            children: [
              (0, Et.jsx)("span", { children: reading.label }),
              (0, Et.jsxs)("strong", {
                children: [
                  reading.value === null ? "—" : yt(reading.value, reading.decimals),
                  " ",
                  (0, Et.jsx)("small", { children: reading.unit }),
                ],
              }),
            ],
          }, reading.key)),
        }),
        (0, Et.jsx)("div", {
          className: "detector-alarm-status",
          role: "status",
          children: alarms.length ? alarms : "Aucune alarme",
        }),
      ],
    });
  }

  function $1(t) {
    let e = (0, Wt.useRef)(null),
      n = (0, Wt.useRef)(null),
      l = (0, Wt.useRef)(t);
    l.current = t;
    let [a, i] = (0, Wt.useState)({ w: 600, h: 520 }),
      [u, o] = (0, Wt.useState)(DEFAULT_PLAN_ZOOM),
      [f, h] = (0, Wt.useState)({ x: 0, y: 0 }),
      [r, s] = (0, Wt.useState)(""),
      [detectorPreview, setDetectorPreview] = (0, Wt.useState)(null),
      [collapsedDetectors, setCollapsedDetectors] = (0, Wt.useState)(() => new Set()),
      [lastDetectorId, setLastDetectorId] = (0, Wt.useState)(null),
      m = (0, Wt.useRef)(null),
      displayed = J1(t.scenario, t.floor, t.planBuilding),
      g = displayed.building.rooms;
    (0, Wt.useLayoutEffect)(() => {
      (o(DEFAULT_PLAN_ZOOM), h({ x: 0, y: 0 }));
    }, [t.floor, t.planBuilding, t.viewRevision]);
    (0, Wt.useEffect)(() => {
      setDetectorPreview(null);
      setCollapsedDetectors(new Set());
      setLastDetectorId(null);
    }, [t.viewRevision]);
    const selectedDetectorId = t.selected.type === "detector" ? t.selected.id : null;
    (0, Wt.useEffect)(() => {
      if (selectedDetectorId) setLastDetectorId(selectedDetectorId);
    }, [selectedDetectorId]);
    const dockedDetector = displayed.detectors.find(detector => detector.id === (selectedDetectorId ?? lastDetectorId))
      ?? displayed.detectors[0];
    const readingRoom = dockedDetector && jt(displayed,
      detectorPreview?.id === dockedDetector.id ? detectorPreview.position : dockedDetector.position, t.floor);
    const compactReadouts = a.h < 560 || a.w < 640 || (Boolean(dockedDetector) && a.h < 320);
    const shortDock = Boolean(dockedDetector) && a.h < 220;
    const zoomAtRight = shortDock && a.w >= 300;
    const fansOnFloor = displayed.fans;
    const equipment = fansOnFloor.map(fan => fan.position);
    // Keep the same space for the ground-floor fan on all three levels, even before placement.
    if (t.scenario.situation === "housing-true-true-start" || isKitchenExercise(t.scenario))
      equipment.push({x:11.5, y:11.7});
    // A plan with a shared frame keeps the same scale and position on every level.
    for (const [x, y] of residentialPlans[t.scenario.residentialPlan]?.frame ?? []) equipment.push({x, y});
    for (const fan of t.scenario.fans) {
      if (fan.duct?.floor !== t.floor || jt(t.scenario, fan.duct.outlet, t.floor)) continue;
      if (t.planBuilding && !fansOnFloor.includes(fan) && R(fan) === t.floor) continue;
      // Reserve space for the plume without changing the zoom when the fan starts or stops.
      const dir = ductDirection(fan), tip = fan.duct.outlet;
      equipment.push(tip, { x: tip.x + 2 * dir.x, y: tip.y + 2 * dir.y });
    }
    const rama=t.scenario.thermalStudy==="rama";
    const verticalMargin = t.panelsCollapsed ? 60 : 84;
    const dimensionMargin = t.dimensions && hasPlanDimensions(t.scenario) ? PLAN_DIMENSION_MARGIN_M : 0;
    // The lightwell captions stand above the facade.
    if (dimensionMargin) for (const port of displayed.building.openings)
      if (port.kind === "lightwell") equipment.push({ x: qo(port).x + port.normal.x * 0.6, y: qo(port).y + port.normal.y * 0.6 });
    // Keep the lower dimension chains above the zoom buttons and the scale bar.
    const dimensionReserve = dimensionMargin ? Math.min(60, a.h * 0.1) : 0;
    let S = Math.min(rama?-2.6:Infinity,...g.map((x) => x.x), ...equipment.map(point => point.x)) - 0.65,
      T = Math.max(...g.map((x) => x.x + x.width + dimensionMargin), ...equipment.map(point => point.x)) + 0.65,
      C = Math.min(...g.map((x) => x.y), ...equipment.map(point => point.y)) - 0.65,
      v = Math.max(rama&&t.floor===0?6.92:-Infinity,...g.map((x) => x.y + x.depth + dimensionMargin), ...equipment.map(point => point.y)) + 0.65,
      availableScale = Math.min(Math.max(a.w - 44, 1) / (T - S), Math.max(a.h - verticalMargin - dimensionReserve, 1) / (v - C)),
      fittingLimit = Math.min(Math.max(a.w - 24, 1) / (T - S), Math.max(a.h - 32 - dimensionReserve, 1) / (v - C)),
      c = Math.min(availableScale * DEFAULT_PLAN_ZOOM, fittingLimit) * (u / DEFAULT_PLAN_ZOOM),
      p = {
        x: a.w / 2 - ((S + T) / 2) * c + f.x,
        y: (a.h - dimensionReserve) / 2 - ((C + v) / 2) * c + f.y,
      },
      b = (0, Wt.useRef)({ size: a, scale: c, offset: p });
    ((b.current = { size: a, scale: c, offset: p }),
      (0, Wt.useEffect)(() => {
        let x = n.current,
          A = new ResizeObserver((E) =>
            i({ w: E[0].contentRect.width, h: E[0].contentRect.height }),
          );
        return (A.observe(x), t.onCanvas(e.current), () => A.disconnect());
      }, []),
      (0, Wt.useEffect)(() => {
        let x = 0,
          A = -1,
          lastPaint,
          E = (_) => {
            const props = l.current;
            const layout = b.current;
            const ratio = window.devicePixelRatio;
            const changed = lastPaint?.props !== props || lastPaint?.layout !== layout || lastPaint?.ratio !== ratio;
            if (_ - A > 32 && (!props.scenario.residentialPlan || changed)) {
              $b(e.current, props, layout);
              lastPaint = { props, layout, ratio };
              A = _;
            }
            x = requestAnimationFrame(E);
          };
        document.fonts.ready.then(()=>{
          if(e.current)planLabelCache.delete(e.current.getContext("2d"));
          lastPaint=undefined;
        });
        return ((x = requestAnimationFrame(E)), () => cancelAnimationFrame(x));
      }, []));
    let z = (x) => {
        let A = e.current.getBoundingClientRect();
        return {
          x: (x.clientX - A.left - p.x) / c,
          y: (x.clientY - A.top - p.y) / c,
        };
      },
      w = (x,selecting=t.tool==="select") => {
        let A = displayed;
        if (t.tool === "stop" && !selecting) {
          // At small scales the outlet icon can overlap the doorway.
          const door = A.building.openings.find(port => canInstallSmokeStop(t.scenario, port) &&
            Math.hypot(x.x - port.center.x, x.y - port.center.y) < Math.max(port.width / 2, 13 / c));
          return door ? {type:"opening", id:door.id} : null;
        }
        if (selecting) {
          const detector = A.detectors.find(item =>
            Math.hypot(x.x - item.position.x, x.y - item.position.y) < 14 / c);
          if (detector) return { type: "detector", id: detector.id };
        }
        for (let U of t.scenario.fans)
          if (
            U.duct &&
            U.duct.floor === t.floor &&
            Math.hypot(x.x - U.duct.outlet.x, x.y - U.duct.outlet.y) < 14 / c
          )
            return { type: "duct", id: U.id, index: U.duct.joints?.length ?? 0 };
        for (let U of A.fans)
          if (Math.hypot(x.x - U.position.x, x.y - U.position.y) < 20 / c)
            return { type: "fan", id: U.id };
        for (let U of A.fires)
          if (Math.hypot(x.x - U.position.x, x.y - U.position.y) < (U.rama ? Math.min(20/c,.88) : 20/c))
            return { type: "fire", id: U.id };
        if (selecting) {
          const key=planLabelCache.get(e.current.getContext("2d"));
          const sx=p.x+x.x*c, sy=p.y+x.y*c;
          const hit=box=>sx>=box.x && sx<=box.x+box.width && sy>=box.y && sy<=box.y+box.depth;
          const label=key?.markers.find(hit) ?? key?.labels.find(box=>box.external && hit(box));
          const entry=label && key.entries[label.number-1];
          if (entry && A.building.rooms.includes(entry.room)) return {type:"room",id:entry.room.id};
        }
        let E = A.building.openings.find(
          (U) =>
            isListedOpening(U) &&
            !((t.scenario.residentialPlan || t.scenario.thermalStudy==="rama") && U.route) &&
            Math.hypot(x.x - qo(U).x, x.y - qo(U).y) <
            Math.max(U.width / 2, 13 / c),
        ) ?? A.building.openings.find(opening => {
          if (opening.kind !== "partition") return false;
          const dx = x.x - opening.center.x;
          const dy = x.y - opening.center.y;
          const { x: nx, y: ny } = opening.normal;
          return Math.abs(dx * nx + dy * ny) < 6 / c &&
            Math.abs(dy * nx - dx * ny) <= opening.width / 2;
        });
        if (E) return { type: "opening", id: E.id };
        for (const fan of t.scenario.fans) {
          if (!fan.duct) continue;
          const points = ductPoints(fan);
          for (let j = 1; j < points.length; j++) {
            const start = points[j-1], end = points[j];
            if (end.floor !== t.floor) continue;
            if (Math.hypot(x.x-end.outlet.x,x.y-end.outlet.y) < 8/c ||
              (start.floor === t.floor && pointOnWall({start:start.outlet,end:end.outlet},x,7/c)))
              return {type:"duct", id:fan.id, index:j-1};
          }
        }
        let _ = jt(A, x, t.floor);
        return _ ? { type: "room", id: _.id } : null;
      },
      O = (x, A, E) => {
        let _ = tn(t.scenario),
          U = { x: Math.round(A.x * 10) / 10, y: Math.round(A.y * 10) / 10 };
        if (isDuctPlacementTool(x)) {
          const fan = _.fans.find(item => item.id === (E ?? t.selected.id)) ?? _.fans[0];
          if (!fan) return;
          const duct = fan.duct ?? { length: DEFAULT_DUCT_LENGTH };
          if (x === "duct" && !E && fan.duct) {
            const { outlet, floor, length } = duct;
            if (floor === t.floor && outlet.x === U.x && outlet.y === U.y) return;
            duct.joints = [...(duct.joints ?? []), { outlet, floor, length }];
            duct.length = DEFAULT_DUCT_LENGTH;
          }
          const last = duct.joints?.at(-1) ?? { outlet: fan.position, floor: R(fan) };
          if (last.floor === t.floor) U = ductOutletPoint(_, last.outlet, U, t.floor);
          fan.duct = { ...duct, outlet: U, floor: t.floor };
          zn(fan);
          if (!ductRoute(_, fan).error) t.onSelect({ type: "duct", id: fan.id, index: fan.duct.joints?.length ?? 0 });
        } else if (x === "detector") {
          if (!jt(displayed, A, t.floor) || !Jb(_, A, t.floor)) return;
          const detectors = _.detectors ??= [];
          let detector = detectors.find(item => item.id === E);
          if (!detector) {
            if (E || detectors.length >= MAX_DETECTORS) return;
            detector = { id: _1(_, "detector"), position: A, floor: t.floor };
            detectors.push(detector);
            setCollapsedDetectors(previous => {
              if (!previous.has(detector.id)) return previous;
              const next = new Set(previous);
              next.delete(detector.id);
              return next;
            });
            t.onDetectorPlaced();
          } else {
            detector.position = A;
            detector.floor = t.floor;
          }
          t.onSelect({ type: "detector", id: detector.id });
        } else if (x === "fire") {
          let q = jt(_, U, t.floor);
          if (!q) return;
          let X = _.fires.find((k) => k.id === E);
          if (!X) {
            if (_.fires.length >= 20) return;
            X=D1(_, U, q.id, t.floor);
            if(_.thermalStudy==="rama")X.rama=defaultRamaFire();
            else if(q.role!=="parking")furnishFire(X);
            _.fires.push(X);
          }
          ((X.position = U),
            (X.roomId = q.id),
            (X.floor = t.floor),
            t.onSelect({ type: x, id: X.id }));
        } else {
          if (!Jb(_, U, t.floor)) return;
          let q = _.fans.find((X) => X.id === E);
          if (!q) {
            if (_.fans.length >= 20) return;
            q = Da(_, U, t.floor, t.addModel);
            _.fans.push(q);
          }
          ((q.position = U),
            (q.floor = t.floor),
            t.onSelect({ type: x, id: q.id }));
        }
        t.onChange(_);
      };
    const installSmokeStop = target => {
      const next = tn(t.scenario), door = next.building.openings.find(port => port.id === target.id);
      if (!canInstallSmokeStop(t.scenario, door)) return;
      door.smokeStop = door.smokeStop ?? 0.75;
      t.onChange(next);
      t.onSelect(target);
    };
    // The 3D view places and moves equipment with the same rules as the plan.
    t.planActions.current = { place: O, installSmokeStop };
    const toggleDetector = id => {
      setCollapsedDetectors(previous => {
        const next = new Set(previous);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });
      t.onSelect({ type: "detector", id });
    };
    return (0, Et.jsxs)("div", {
      className: `plan-host tool-${t.tool}${zoomAtRight ? " zoom-at-right" : ""}`,
      ref: n,
      children: [
        (0, Et.jsx)("canvas", {
          ref: e,
          "aria-label": `Plan interactif · ${t.scenario.building.name} · ${planFloorLabel(t.scenario, t.floor)}`,
          role: "img",
          onDragOver: event => {
            if (!Array.from(event.dataTransfer.types).includes(DETECTOR_DRAG_TYPE)) return;
            event.preventDefault();
            event.dataTransfer.dropEffect = "copy";
          },
          onDrop: event => {
            if (!event.dataTransfer.getData(DETECTOR_DRAG_TYPE)) return;
            event.preventDefault();
            O("detector", z(event));
          },
          onPointerDown: (x) => {
            t.planTarget.current=null;
            x.currentTarget.setPointerCapture(x.pointerId);
            let A = z(x),
              E = w(A);
            if (t.tool === "pan" || x.button === 1) {
              m.current = {
                start: { x: x.clientX, y: x.clientY },
                pan: f,
                moved: !1,
              };
              return;
            }
            if (t.tool === "stop") {
              if (E?.type === "opening") installSmokeStop(E);
              return;
            }
            if (t.tool === "detector") {
              if (x.button === 0) O(t.tool, A);
              return;
            }
            if (t.tool === "fire" || t.tool === "fan" || isDuctPlacementTool(t.tool)) {
              O(t.tool, A);
              return;
            }
            (E && t.onSelect(E),
              (m.current = {
                start: { x: x.clientX, y: x.clientY },
                pan: f,
                moved: !1,
                id: E?.id,
                item:
                  E?.type === "fan" || E?.type === "fire" || E?.type === "detector" ||
                  (E?.type === "duct" && E.index === (t.scenario.fans.find(fan=>fan.id===E.id).duct.joints?.length ?? 0))
                    ? E.type
                    : void 0,
              }));
          },
          onPointerMove: (x) => {
            let A = z(x),
              E = m.current;
            if (E) {
              let _ = x.clientX - E.start.x,
                U = x.clientY - E.start.y;
              if (Math.hypot(_, U) > 4) E.moved = true;
              if (!E.moved) return;
              if (t.tool === "pan" || x.buttons === 4) h({ x: E.pan.x + _, y: E.pan.y + U });
              else if (E.item === "detector") setDetectorPreview({ id: E.id, position: A });
              else if (E.item && E.item !== "duct" &&
                !(E.item === "fan" && t.scenario.fans.find(fan => fan.id === E.id)?.duct))
                O(E.item, A, E.id);
            } else {
              let _ = w(A);
              t.planTarget.current = t.tool==="select" ? _ : w(A,true);
              s(
                _?.type === "opening"
                  ? t.scenario.building.openings.find((U) => U.id === _.id).name
                  : _?.type === "fire"
                    ? "Déplacer le foyer"
                    : _?.type === "fan"
                      ? "Déplacer le ventilateur"
                      : _?.type === "detector"
                        ? "Déplacer le détecteur multigaz"
                      : "",
              );
            }
          },
          onPointerUp: (x) => {
            let A = m.current;
            if (A?.moved && t.tool === "select" && (A.item === "detector" || A.item === "duct" ||
              (A.item === "fan" && t.scenario.fans.find(fan => fan.id === A.id)?.duct)))
              O(A.item, z(x), A.id);
            if (A && !A.moved && t.tool === "select" && !A.item) {
              let E = w(z(x));
              if (E?.type === "opening") {
                let _ = tn(t.scenario),
                  U = _.building.openings.find((q) => q.id === E.id);
                if (!isPermanentlyOpen(U)) {
                  U.fraction = U.fraction > 0 ? 0 : 1;
                  t.onChange(_);
                }
              }
            }
            m.current = null;
            if (A?.item === "detector") setDetectorPreview(null);
          },
          onPointerCancel: () => {
            if (m.current?.item === "detector") setDetectorPreview(null);
            m.current = null;
          },
          onPointerLeave: () => { t.planTarget.current=null; s(""); t.onHover(null); },
          onWheel: (x) => {
            let A = Li(u * (x.deltaY < 0 ? 1.12 : 0.89), 0.55, 3),
              E = A / u,
              _ = x.currentTarget.getBoundingClientRect(),
              U = x.clientX - _.left - a.w / 2,
              q = x.clientY - _.top - a.h / 2;
            (h({ x: U - (U - f.x) * E, y: q - (q - f.y) * E }), o(A));
          },
        }),
        displayed.detectors.length > 0 && (0, Et.jsx)("div", {
          className: "detector-overlay",
          children: displayed.detectors.map(detector => {
            const position = detectorPreview?.id === detector.id ? detectorPreview.position : detector.position;
            const point = { x: p.x + position.x * c, y: p.y + position.y * c };
            if (point.x < 0 || point.x > a.w || point.y < 0 || point.y > a.h) return null;
            return (0, Et.jsx)("span", {
              className: "detector-pin",
              "data-selected": dockedDetector?.id === detector.id,
              style: { left: point.x, top: point.y },
              "aria-hidden": true,
              children: (0, Et.jsx)(G, { name: "detector", size: 18 }),
            }, detector.id);
          }),
        }),
        (0, Et.jsxs)("div", {
          className: "plan-top-overlays",
          children: [
            (0, Et.jsxs)("div", {
              className: "plan-readouts",
              "data-scrollable": shortDock,
              tabIndex: shortDock ? 0 : undefined,
              role: shortDock ? "group" : undefined,
              "aria-label": shortDock ? "Mesures sur le plan" : undefined,
              style: dockedDetector ? {
                "--plan-readout-width": compactReadouts ? `${Li(a.w * 0.42, 112, 148)}px` : undefined,
                maxHeight: shortDock ? Math.max(40, a.h - (zoomAtRight ? 24 : 69)) : undefined,
              } : undefined,
              children: [
                (0, Et.jsx)(PlanSmokeGauge, {
                  snapshot: t.state,
                  fires: t.scenario.fires,
                  compact: compactReadouts,
                }),
                dockedDetector && (0, Et.jsx)(MultigasReadout, {
                  detector: dockedDetector,
                  roomReading: readingRoom ? t.state.rooms[readingRoom.id] : undefined,
                  compact: compactReadouts,
                  collapsed: collapsedDetectors.has(dockedDetector.id),
                  onToggle: () => toggleDetector(dockedDetector.id),
                  alarmMuted: t.alarmMuted,
                  onToggleAlarmSound: t.onToggleAlarmSound,
                }, dockedDetector.id),
              ],
            }),
            (0, Et.jsxs)("div", {
              className: "north",
              children: [
                (0, Et.jsx)(PlanWindControl, {
                  environment: t.scenario.environment,
                  onChange: t.onEnvironmentChange,
                }, t.viewRevision),
                (0, Et.jsxs)("span", {
                  className: "north-compass",
                  children: ["N", (0, Et.jsx)(G, { name: "compass", size: 17 })],
                }),
              ],
            }),
          ],
        }),
        (0, Et.jsxs)("div", {
          className: "zoom-controls",
          children: [
            (0, Et.jsx)("button", {
              "aria-label": "Réduire le zoom",
              onClick: () => o((x) => Li(x / 1.2, 0.55, 3)),
              children: (0, Et.jsx)(G, { name: "minus", size: 16 }),
            }),
            (0, Et.jsxs)("span", { children: [Math.round(u / DEFAULT_PLAN_ZOOM * 100), " %"] }),
            (0, Et.jsx)("button", {
              "aria-label": "Augmenter le zoom",
              onClick: () => o((x) => Li(x * 1.2, 0.55, 3)),
              children: (0, Et.jsx)(G, { name: "plus", size: 16 }),
            }),
            (0, Et.jsx)("i", {}),
            (0, Et.jsx)("button", {
              "aria-label": "Recentrer le plan",
              title: "Recentrer le plan",
              onClick: () => {
                (o(DEFAULT_PLAN_ZOOM), h({ x: 0, y: 0 }));
              },
              children: (0, Et.jsx)(G, { name: "fit", size: 16 }),
            }),
          ],
        }),
        (0, Et.jsx)("div", {
          className: "plan-hint",
          children:
            r ||
            (t.tool === "fire"
              ? "Cliquer dans une pièce pour placer le foyer"
              : t.tool === "detector"
                ? "Cliquer dans une pièce pour placer le détecteur multigaz"
              : t.tool === "fan"
                ? "Cliquer pour positionner le ventilateur"
                : t.tool === "duct"
                  ? "Cliquer au-delà de la porte ouverte pour sortir la manche"
                  : t.tool === "duct-move"
                    ? "Cliquer pour déplacer la sortie de la gaine"
                    : t.tool === "pan"
                      ? "Glisser pour déplacer le plan"
                      : rama || t.scenario.residentialPlan || fansOnFloor.length || g.some(room=>room.role==="parking")
                        ? "" : "Clic : ouvrant · Glisser : équipement"),
        }),
      ],
    });
  }
  const planWallRuns = new WeakMap();
  // Split a wall where it stops separating inside from outside. Saved walls can run along several rooms.
  function wallRuns(wall, rooms) {
    const cached = planWallRuns.get(wall);
    if (cached?.rooms.length === rooms.length && cached.rooms.every((room, i) => room === rooms[i])) return cached.runs;
    const frame = segmentFrame([wall.start.x, wall.start.y], [wall.end.x, wall.end.y]);
    const near = rooms.filter(room => room.x <= Math.max(wall.start.x, wall.end.x) + 0.1 && room.x + room.width >= Math.min(wall.start.x, wall.end.x) - 0.1 &&
      room.y <= Math.max(wall.start.y, wall.end.y) + 0.1 && room.y + room.depth >= Math.min(wall.start.y, wall.end.y) - 0.1);
    const count = Math.max(1, Math.ceil(frame.length / 0.25)), runs = [];
    for (let i = 0; i < count; i++) {
      const along = (i + 0.5) * frame.length / count;
      const x = wall.start.x + frame.ux * along, y = wall.start.y + frame.uy * along;
      const indoors = [-0.06, 0.06].map(side => near.some(room => roomContains(room, { x: x - frame.uy * side, y: y + frame.ux * side })));
      const facade = indoors[0] !== indoors[1];
      const last = runs[runs.length - 1];
      if (last?.facade === facade) last.to = (i + 1) * frame.length / count;
      else runs.push({ facade, from: i * frame.length / count, to: (i + 1) * frame.length / count });
    }
    for (const run of runs) {
      run.start = { x: wall.start.x + frame.ux * run.from, y: wall.start.y + frame.uy * run.from };
      run.end = { x: wall.start.x + frame.ux * run.to, y: wall.start.y + frame.uy * run.to };
    }
    planWallRuns.set(wall, { rooms: [...rooms], runs });
    return runs;
  }
  const FACADE_THICKNESS_M = 0.26, PARTITION_THICKNESS_M = 0.12;
  const wallPixels = (facade, scale) => facade ? Math.max(6, FACADE_THICKNESS_M * scale) : Math.max(3.5, PARTITION_THICKNESS_M * scale);
  // An opening sits in a facade when one of its sides is the outside.
  const openingWallPixels = (port, scale) => wallPixels(port.a === null || port.b === null, scale);

  function drawPlanWalls(context, building, X, Y, scale) {
    context.strokeStyle = PLAN_WALL;
    context.lineCap = "square";
    for (const wall of building.walls) for (const { facade, start, end } of wallRuns(wall, building.rooms)) {
      context.lineWidth = wallPixels(facade, scale);
      context.beginPath();
      context.moveTo(X(start.x), Y(start.y));
      context.lineTo(X(end.x), Y(end.y));
      context.stroke();
    }
  }

  // Dimension chains along the south and east sides. Irregular residences and the RAMA keep their own drawings.
  const PLAN_DIMENSION_MARGIN_M = 0.55;
  const hasPlanDimensions = scenario => !scenario.residentialPlan && scenario.thermalStudy !== "rama";
  function planDimensions(rooms) {
    const left = Math.min(...rooms.map(room => room.x)), right = Math.max(...rooms.map(room => room.x + room.width));
    const top = Math.min(...rooms.map(room => room.y)), bottom = Math.max(...rooms.map(room => room.y + room.depth));
    const ticks = (values, low, high) => [...new Set([low, high, ...values].map(value => Math.round(value * 1000) / 1000))].sort((a, b) => a - b);
    return {
      left, right, top, bottom,
      across: ticks(rooms.filter(room => Math.abs(room.y + room.depth - bottom) < 0.01).flatMap(room => [room.x, room.x + room.width]), left, right),
      down: ticks(rooms.filter(room => Math.abs(room.x + room.width - right) < 0.01).flatMap(room => [room.y, room.y + room.depth]), top, bottom),
    };
  }
  function drawPlanDimensions(context, rooms, X, Y, scale) {
    const { right, bottom, across, down } = planDimensions(rooms);
    const near = FACADE_THICKNESS_M * scale / 2 + 13, step = 17;
    context.save();
    context.font = PLAN_SYMBOL_FONT;
    context.textAlign = "center";
    context.textBaseline = "alphabetic";
    context.lineCap = "butt";
    const chain = (values, vertical, row) => {
      const base = (vertical ? X(right) : Y(bottom)) + near + row * step;
      const at = value => vertical ? Y(value) : X(value);
      const line = (a, b, c, d) => { context.beginPath(); context.moveTo(a, b); context.lineTo(c, d); context.stroke(); };
      context.strokeStyle = PLAN_LINE;
      context.lineWidth = 1;
      if (vertical) line(base, at(values[0]), base, at(values.at(-1)));
      else line(at(values[0]), base, at(values.at(-1)), base);
      context.strokeStyle = PLAN_WALL;
      context.lineWidth = 1.5;
      for (const value of values) {
        const x = vertical ? base : at(value), y = vertical ? at(value) : base;
        line(x - 3.5, y + 3.5, x + 3.5, y - 3.5);
      }
      context.fillStyle = "#4b515a";
      for (let i = 1; i < values.length; i++) {
        const text = yt(values[i] - values[i - 1], 2), middle = (at(values[i]) + at(values[i - 1])) / 2;
        if (Math.abs(at(values[i]) - at(values[i - 1])) < context.measureText(text).width + 8) continue;
        context.save();
        context.translate(vertical ? base : middle, vertical ? middle : base);
        if (vertical) context.rotate(-Math.PI / 2);
        context.fillText(text, 0, -4);
        context.restore();
      }
    };
    for (const [values, vertical] of [[across, false], [down, true]]) {
      const split = values.length > 2 && scale >= 26;
      if (split) chain(values, vertical, 0);
      chain([values[0], values.at(-1)], vertical, split ? 1 : 0);
    }
    context.restore();
  }

  const isWetRoom = room => /^(salle d’eau|salle de bains|wc|toilettes)/i.test(room.name);
  function drawFloorTiles(context, room, X, Y, scale) {
    if (0.3 * scale < 5) return;
    context.save();
    traceRoom(context, room, X, Y);
    context.clip();
    context.strokeStyle = "#dde2e7";
    context.lineWidth = 1;
    context.beginPath();
    for (let x = room.x + 0.3; x < room.x + room.width; x += 0.3) { context.moveTo(X(x), Y(room.y)); context.lineTo(X(x), Y(room.y + room.depth)); }
    for (let y = room.y + 0.3; y < room.y + room.depth; y += 0.3) { context.moveTo(X(room.x), Y(y)); context.lineTo(X(room.x + room.width), Y(y)); }
    context.stroke();
    context.restore();
  }

  function appendPlanPolygon(context, [[x, y], ...remaining], screenX, screenY) {
    context.moveTo(screenX(x), screenY(y));
    for (const [x, y] of remaining) context.lineTo(screenX(x), screenY(y));
    context.closePath();
  }

  function tracePolygon(context, outline, screenX, screenY) {
    context.beginPath();
    appendPlanPolygon(context, outline, screenX, screenY);
  }

  function traceRoom(context, room, screenX, screenY, inset = 0) {
    const recess = room.westRecess;
    const allowedInset = recess ? Math.min(
      inset, (room.width - recess.width) / 4, recess.from / 4,
      (room.depth - recess.to) / 4,
    ) : 0;
    tracePolygon(context, roomOutline(room, allowedInset), screenX, screenY);
  }

  function insetRoomOutline(room, inset) {
    const edges = polygonEdges(room.outline);
    const winding = Math.sign(edges.reduce((area, [[x, y], [nx, ny]]) => area + x * ny - y * nx, 0));
    const frames = edges.map(([start, end]) => segmentFrame(start, end));
    const normals = frames.map(({ux, uy}) => [-uy * winding, ux * winding]);
    // Each vertex moves to the intersection of the two inset wall lines.
    const shifts = normals.map(([x, y], index) => {
      const [px, py] = normals[(index + normals.length - 1) % normals.length];
      const corner = 1 + x * px + y * py;
      return corner > 1e-9 ? [(x + px) / corner, (y + py) / corner] : null;
    });
    if (shifts.some(shift => !shift)) return room.outline;
    let distance = inset;
    for (const [index, {length, ux, uy}] of frames.entries()) {
      const [x, y] = shifts[index];
      const [nx, ny] = shifts[(index + 1) % shifts.length];
      const contraction = (x - nx) * ux + (y - ny) * uy;
      if (contraction > 0) distance = Math.min(distance, 0.8 * length / contraction);
    }
    const crosses = (a, b) => segmentIntersection(a, b)?.every(value => value >= 0 && value <= 1);
    // A narrow recess can meet a nonadjacent edge before an individual edge collapses.
    for (let attempt = 0; attempt < 12; attempt++, distance *= 0.8) {
      const points = room.outline.map(([x, y], index) => [
        x + shifts[index][0] * distance, y + shifts[index][1] * distance,
      ]);
      if (!points.every(([x, y]) => roomContains(room, {x, y}))) continue;
      const innerEdges = polygonEdges(points);
      if (innerEdges.every((edge, index) => !edges.some(wall => crosses(edge, wall)) &&
        !innerEdges.some((other, j) => j > index + 1 && (index > 0 || j < innerEdges.length - 1) && crosses(edge, other)),
      )) return points;
    }
    return room.outline;
  }

  function drawRoomSelection(context, room, scale, screenX, screenY) {
    context.save();
    context.strokeStyle = "#da1b28";
    context.lineWidth = 1.5;
    context.lineCap = "butt";
    context.setLineDash([4, 4]);
    if (room.outline) {
      traceRoom(context, room, screenX, screenY);
      context.clip();
      tracePolygon(context, insetRoomOutline(room, 8 / scale), screenX, screenY);
      context.stroke();
    } else if (room.westRecess) {
      traceRoom(context, room, screenX, screenY, 8 / scale);
      context.stroke();
    } else {
      const inset = Math.max(8, FACADE_THICKNESS_M * scale / 2 + 4);
      context.strokeRect(screenX(room.x) + inset, screenY(room.y) + inset, room.width * scale - 2 * inset, room.depth * scale - 2 * inset);
    }
    context.restore();
  }

  function connectedCellarGroups({ rooms, openings }) {
    const groups = new Map(rooms.filter(isCellarSpace).map(room => [room.id, [room]]));
    for (const { kind, a, b } of openings) {
      if (kind !== "door" && kind !== "partition") continue;
      const first = groups.get(a);
      const second = groups.get(b);
      if (!first || !second || first === second) continue;
      first.push(...second);
      for (const room of second) groups.set(room.id, first);
    }
    const connected = [];
    for (const group of new Set(groups.values())) {
      const cellars = group.filter(room => room.role === "cellar");
      if (!cellars.length) continue;
      const labelSpace = room => Math.min(room.width, room.depth);
      const anchor = cellars.reduce((best, room) => labelSpace(room) > labelSpace(best) ? room : best);
      const building = anchor.planBuilding;
      const name = building && group.every(room => room.planBuilding === building) ? `Caves ${building}` : "Caves";
      connected.push({ anchor, name, rooms: group });
    }
    return connected;
  }

  const PLAN_NAME_FONT = "600 11px Inter, Arial, sans-serif";
  const PLAN_MEASUREMENT_FONT = "500 11px Inter, Arial, sans-serif";
  const PLAN_SYMBOL_FONT = "600 10px Inter, Arial, sans-serif";
  const PLAN_LABEL_LINE_HEIGHT = 13;
  const planLabelCache = new WeakMap();

  function planVolumes(building) {
    const groups = connectedCellarGroups(building);
    const cellars = new Map(groups.flatMap(group=>group.rooms.map(room=>[room.id,group])));
    const entries = [];
    for (const room of building.rooms) {
      const group = cellars.get(room.id);
      if (group && group.anchor !== room) continue;
      const members = group?.rooms ?? [room];
      const area = members.reduce((sum,item)=>sum+roomArea(item),0);
      const name = group?.name ?? room.name;
      entries.push({room, members, name, number:entries.length+1,
        area:area.toLocaleString("fr-CH",{maximumFractionDigits:1})+" m²"});
    }
    return entries;
  }

  function labelSmoke(entry, snapshot) {
    let total=0, volume=0;
    for (const member of entry.members) {
      total+=snapshot.rooms[member.id].massG;
      volume+=roomVolume(member);
    }
    return total>0 ? smokeConcentrationLabel(total/volume) : "";
  }

  // Project the entire part of a segment inside a horizontal band, including oblique walls.
  function labelBarrierSpan([[x1,y1],[x2,y2]], top, bottom) {
    if (Math.max(y1,y2)<top || Math.min(y1,y2)>bottom) return;
    if (y1===y2) return [Math.min(x1,x2),Math.max(x1,x2)];
    const xAt=y=>x1+(x2-x1)*Li((y-y1)/(y2-y1),0,1);
    const a=xAt(top), b=xAt(bottom);
    return [Math.min(a,b),Math.max(a,b)];
  }
  function freeLabelSpans(spans,start,end) {
    return spans.flatMap(([a,b])=> b<=start || a>=end ? [[a,b]] :
      [...(a<start?[[a,start]]:[]),...(end<b?[[end,b]]:[])]);
  }
  function labelWithinRoom(shape, box, viewport, obstacles, furniture, clearance) {
    const {bounds,edges,walls}=shape;
    const top=Math.max(bounds.y+clearance,viewport.y);
    const bottom=Math.min(bounds.y+bounds.depth-clearance,viewport.y+viewport.depth)-box.depth;
    if (bottom<top || bounds.width<box.width+2*clearance) return;
    const preferredX=bounds.x+(bounds.width-box.width)/2;
    const preferredY=bounds.y+(bounds.depth-box.depth)/2;
    const nearby=obstacles.filter(piece=>Gi(bounds,piece));
    const rows=new Set([top,bottom,Li(preferredY,top,bottom)]);
    for(const rect of [...nearby,...furniture]){
      rows.add(rect.y-box.depth);
      rows.add(rect.y+rect.depth);
    }
    for (const [[,y]] of edges) {
      rows.add(y+clearance+.1);
      rows.add(y-box.depth-clearance-.1);
    }
    for(let y=top;y<bottom;y+=Math.max(3,(bottom-top)/24))rows.add(y);
    let best, score=Infinity;
    for (const y of rows) {
      if (y<top || y>bottom || (y-preferredY)**2>=score) continue;
      const end=y+box.depth;
      let spans=polygonSpansAt(edges,y+box.depth/2).map(([a,b])=>
        [Math.max(a,viewport.x),Math.min(b,viewport.x+viewport.width)]);
      for (const edge of walls) {
        const cut=labelBarrierSpan(edge,y-clearance,end+clearance);
        if (cut) spans=freeLabelSpans(spans,cut[0]-clearance,cut[1]+clearance);
        if (!spans.length) break;
      }
      for(const rect of nearby) {
        if(y<rect.y+rect.depth && end>rect.y)spans=freeLabelSpans(spans,rect.x,rect.x+rect.width);
      }
      const fits=spans.filter(([a,b])=>b-a>=box.width);
      if(!fits.length)continue;
      let clear=fits;
      for (const rect of furniture) {
        if(y<rect.y+rect.depth && end>rect.y)clear=freeLabelSpans(clear,rect.x,rect.x+rect.width);
      }
      const candidates=clear.filter(([a,b])=>b-a>=box.width);
      const backdrop=!candidates.length;
      for (const [a,b] of backdrop?fits:candidates) {
        const x=Li(preferredX,a,b-box.width);
        const penalty=(x-preferredX)**2+(y-preferredY)**2+(backdrop?bounds.width**2+bounds.depth**2:0);
        if(penalty<score){best={...box,x,y,backdrop};score=penalty;}
      }
    }
    return best;
  }

  function roomLabelTitles(name) {
    const compact=name.replace(/^Séjour, cuisine et .*/, "Séjour et cuisine")
      .replace("Séjour et distribution","Séjour").replace("Cage d’escalier","Escalier")
      .replace("Gaine d’ascenseur","Ascenseur").replace("Gaine du monte-voitures","Monte-voitures")
      .replace("Cage et palier","Escalier").replace("Salle de bains","S. de bains")
      .replace(/^(Hall, escalier|Cage) et distribution/,"Escalier").replace("Salle d’eau et rangement","Salle d’eau");
    const short=compact.replace(/^Chambre (\d|A|B)$/,"Ch. $1").replace(/^Salle d’eau/,"SDE")
      .replace("S. de bains","SDB").replace("Ascenseur","Asc.").replace("Escalier","Esc.")
      .replace("Séjour et hall","Séjour").replace("Séjour et cuisine","Séjour");
    return [...new Set([name,compact,short])].flatMap(label=>{
      const words=label.split(" ");
      const lines=[[label]];
      if (words.length>1 && label.length>10) {
        const breaks=words.slice(1).map((_,i)=>[words.slice(0,i+1).join(" "),words.slice(i+1).join(" ")]);
        lines.push(breaks.sort((a,b)=>Math.max(...a.map(x=>x.length))-Math.max(...b.map(x=>x.length)))[0]);
      }
      return lines;
    });
  }

  function planLabelObstacles(plan,layout,screenX,screenY,showFlux) {
    const {scale,size}=layout;
    const obstacles=[...(layout.overlays??[])];
    const point=(p,x,y,width,depth)=>obstacles.push({x:screenX(p.x)+x,y:screenY(p.y)+y,width,depth});
    for(const room of plan.building.rooms) {
      const aisle=parkingAisleLabel(plan,room);
      if(aisle)point(aisle,-3,-13,54,17);
    }
    for (const item of plan.fires)point(item.position,-20,-20,40,40);
    for (const item of plan.fans)point(item.position,-23,-23,46,60);
    for (const item of plan.detectors)point(item.position,-16,-16,32,32);
    for (const port of plan.building.openings) {
      if (port.kind==="vertical") {
        if (plan.building.rooms.some(room=>room.role==="parking" && [port.a,port.b].includes(room.id)))
          rampShapeOf(port) ? point({x:6.2,y:2.2},0,0,9.8*scale,8*scale) :
          point(port.center,-2.6*scale,-port.width*scale/2-16,5.2*scale,port.width*scale+16);
        continue;
      }
      if (nl(port)) {
        const wall=port.kind==="lightwell" && port.wallId;
        const radius=wall?scale/2:15;
        const width=showFlux?86:60;
        point(qo(port),-width/2,-radius-(wall?32:3),width,2*radius+(showFlux?40:20));
      }
      if (port.smokeStop!==undefined)point(port.center,-20,-12,40,24);
      if (showFlux && port.fraction>0 && !nl(port) && port.kind!=="partition") {
        const dx=Math.abs(port.normal.x)*18+6, dy=Math.abs(port.normal.y)*18+6;
        point(port.center,-dx,-dy,dx*2,dy*2);
      }
    }
    const bar=scale*(2*scale<85?2:scale<85?1:.5);
    obstacles.push({x:size.w-bar-40,y:size.h-58,width:bar+22,depth:33});
    return obstacles;
  }

  function planLabelWalls(building,scale,X,Y) {
    const edges=building.walls.map(({start,end})=>[[X(start.x),Y(start.y)],[X(end.x),Y(end.y)]]);
    for(const port of building.openings) {
      if (port.kind!=="door" || port.sliding || !port.fraction) continue;
      const {x,y}=port.normal, length=port.width*scale;
      const hinge=[X(port.center.x)+y*length/2,Y(port.center.y)-x*length/2];
      const direction=port.b===null || (port.a!==null && port.swingInto===port.a) ? 1 : -1;
      const angle=Math.atan2(x,-y)+direction*port.fraction*Math.PI/2;
      edges.push([hinge,[hinge[0]+Math.cos(angle)*length,hinge[1]+Math.sin(angle)*length]]);
    }
    return edges;
  }

  function layoutPlanLabels(context,plan,entries,layout,X,Y,pieces,showFlux) {
    const {size,scale}=layout;
    const viewport={x:4,y:4,width:size.w-8,depth:size.h-8};
    const occupied=planLabelObstacles(plan,layout,X,Y,showFlux);
    const walls=planLabelWalls(plan.building,scale,X,Y);
    const clearance=Math.max(6,scale*FACADE_THICKNESS_M/2+3);
    const labels=[],pending=[],markers=[];
    const shapes=new Map();
    for (const room of plan.building.rooms) {
      const edges=polygonEdges(roomOutline(room).map(([x,y])=>[X(x),Y(y)]));
      const bounds={x:X(room.x),y:Y(room.y),width:room.width*scale,depth:room.depth*scale};
      const nearby=walls.filter(([[a,b],[c,d]])=>Math.max(a,c)>=bounds.x && Math.min(a,c)<=bounds.x+bounds.width &&
        Math.max(b,d)>=bounds.y && Math.min(b,d)<=bounds.y+bounds.depth);
      const furniture=pieces.get(room.id).filter(piece=>piece.kind!=="rug").map(piece=>({
        x:X(piece.x)-2,y:Y(piece.y)-2,width:piece.width*scale+4,depth:piece.depth*scale+4,
      }));
      shapes.set(room.id,{bounds,edges,walls:[...edges,...nearby],furniture});
    }
    const widths=new Map();
    const width=(text,font)=>{
      const key=font+text;
      if(!widths.has(key)){
        context.font=font;
        widths.set(key,Math.ceil(context.measureText(text).width));
      }
      return widths.get(key);
    };
    for(const entry of entries) {
      const {room,area,name,smokeWidth}=entry;
      if(room.unlabelled)continue;
      const shape=shapes.get(room.id);
      if(!Gi(shape.bounds,viewport))continue;
      const candidates=roomLabelTitles(name);
      let best;
      const place=title=>labelWithinRoom(shape,{title,number:entry.number,
        width:4+Math.max(...[...title.map(text=>width(text,PLAN_NAME_FONT)),width(area,PLAN_MEASUREMENT_FONT),smokeWidth]),
        depth:(title.length+1+(smokeWidth?1:0))*PLAN_LABEL_LINE_HEIGHT+2,
      },viewport,occupied,shape.furniture,clearance);
      for(const title of candidates) {
        best=place(title);
        if(best)break;
      }
      if(best){
        if(room.role==="parking")best.backdrop=true;
        labels.push(best);
        occupied.push(best);
        continue;
      }
      const marker=labelWithinRoom(shape,{width:Math.max(16,width(String(entry.number),PLAN_SYMBOL_FONT)+3),depth:16,
        number:entry.number},viewport,occupied,[],Math.max(3.5,scale*.08+1));
      if(marker){
        markers.push(marker);
        occupied.push(marker);
        pending.push({entry,marker});
      }
    }
    // Keep references in clear margins, never on another room or across a wall.
    const roomBounds=Array.from(shapes.values(),shape=>shape.bounds);
    if (!pending.length) return {labels,markers};
    const margin=clearance+3;
    const top=Math.min(...roomBounds.map(b=>b.y))-margin;
    const bottom=Math.max(...roomBounds.map(b=>b.y+b.depth))+margin;
    const slots=[];
    const slotWidth=124;
    const rowHeight=pending.some(({entry})=>entry.smokeWidth)?43:30;
    let gaps=[[5,size.w-5]];
    for (const bounds of roomBounds)
      gaps=freeLabelSpans(gaps,bounds.x-margin,bounds.x+bounds.width+margin);
    for(const [left,right] of gaps) {
      if(right-left<slotWidth) continue;
      const x=left===5?right-slotWidth:right===size.w-5?left:(left+right-slotWidth)/2;
      for(let y=8;y+rowHeight<=size.h-4;y+=rowHeight+4)
        slots.push({x,y,width:slotWidth,depth:rowHeight});
    }
    const columns=slots.length;
    for(const y of [top-rowHeight,bottom]) {
      if(y<4 || y+rowHeight>size.h-4)continue;
      for(let x=8;x+slotWidth<=size.w;x+=slotWidth+4)slots.push({x,y,width:slotWidth,depth:rowHeight});
    }
    const fitsSlot=slot=>!occupied.some(box=>Gi(box,slot)) &&
      !walls.some(edge=>{
        const cut=labelBarrierSpan(edge,slot.y-clearance,slot.y+slot.depth+clearance);
        return cut && cut[0]<slot.x+slot.width+clearance && cut[1]>slot.x-clearance;
      });
    // Prefer a compact, ordered column over a scattering of labels on all four sides.
    const vertical=slots.slice(0,columns).filter(fitsSlot);
    const available=vertical.length>=pending.length ? vertical : slots.filter(fitsSlot);
    const singleColumn=available.length>=pending.length && new Set(available.map(s=>s.x)).size===1;
    const firstRow=Math.floor((available.length-pending.length)/2);
    if(!singleColumn)pending.sort((a,b)=>a.marker.y-b.marker.y);
    for (const [index,{entry,marker}] of pending.entries()) {
      const title=roomLabelTitles(entry.name).find(lines=>lines.length===1 && width(lines[0],PLAN_NAME_FONT)<=slotWidth-22);
      if (!title || Math.max(entry.smokeWidth,width(entry.area,PLAN_MEASUREMENT_FONT))>slotWidth-22)continue;
      const distance=slot=>Math.hypot(slot.x+slot.width/2-marker.x,slot.y+slot.depth/2-marker.y);
      const slot=singleColumn ? available[firstRow+index] :
        available.filter(s=>!occupied.some(box=>Gi(box,s))).sort((a,b)=>distance(a)-distance(b))[0];
      if(!slot)continue;
      labels.push({...slot,number:entry.number,title,external:true});
      occupied.push(slot);
    }
    return {labels,markers};
  }

  // Only the selected room is captioned, so that smoke and equipment stay readable.
  const selectedVolumes = (entries,selected) => selected.type==="room" ?
    entries.filter(entry=>entry.members.some(room=>room.id===selected.id)) : [];
  function drawPlanVolumeLabels(context,plan,snapshot,layout,X,Y,pieces,showFlux,selected) {
    context.save();
    const cache=planLabelCache.get(context);
    const samePlan=cache?.scenario===layout.scenario && cache?.entries &&
      cache.rooms.length===plan.building.rooms.length && cache.rooms.every((room,i)=>room===plan.building.rooms[i]);
    const entries=samePlan ? cache.entries : planVolumes(plan.building);
    const captioned=selectedVolumes(entries,selected);
    context.font=PLAN_MEASUREMENT_FONT;
    for(const entry of captioned) {
      entry.smoke=labelSmoke(entry,snapshot);
      entry.smokeWidth=entry.smoke?Math.ceil(context.measureText(entry.smoke).width/8)*8:0;
    }
    const signature=JSON.stringify([layout.size,layout.scale,layout.offset,layout.overlays,showFlux,
      document.fonts.status,captioned.map(e=>[e.room.id,e.smokeWidth])]);
    const result=samePlan && cache.signature===signature ? cache :
      {...layoutPlanLabels(context,plan,captioned,layout,X,Y,pieces,showFlux),scenario:layout.scenario,rooms:plan.building.rooms,entries,signature};
    planLabelCache.set(context,result);
    context.textAlign="center";
    context.textBaseline="middle";
    function numberTag(number,x,y) {
      context.beginPath();
      context.arc(x,y,8,0,2*Math.PI);
      context.fillStyle="#545456";
      context.fill();
      context.fillStyle="white";
      context.font=PLAN_SYMBOL_FONT;
      context.fillText(String(number),x,y+.5);
    }
    for(const marker of result.markers)numberTag(marker.number,marker.x+marker.width/2,marker.y+8);
    for(const label of result.labels) {
      const {x,y,width,depth,number,title,external,backdrop}=label;
      const entry=entries[number-1];
      if(external)numberTag(number,x+8,y+8);
      else if(backdrop || entry.smoke) {
        context.fillStyle="rgba(255,255,255,.91)";
        context.fillRect(x,y,width,depth);
      }
      context.textAlign=external?"left":"center";
      const lines=[...title,entry.area,...(entry.smoke?[entry.smoke]:[])];
      lines.forEach((text,index)=>{
        context.font=index<title.length?PLAN_NAME_FONT:PLAN_MEASUREMENT_FONT;
        context.fillStyle=index<title.length?"#0b0b0e":"#343436";
        context.fillText(text,x+(external?20:width/2),y+(index+.5)*PLAN_LABEL_LINE_HEIGHT+1);
      });
      context.textAlign="center";
    }
    context.restore();
  }

  function PlanRoomKey({plan,snapshot,selected,onSelect,onHover}) {
    const entries=tt.useMemo(()=>planVolumes(plan.building),[plan]);
    const details=tt.useRef(null);
    const close=()=>{details.current.open=false;onHover(null);};
    tt.useEffect(()=>{
      const outside=event=>{
        const node=details.current;
        if(node?.open && !node.contains(event.target))node.open=false;
      };
      document.addEventListener("pointerdown",outside);
      return ()=>document.removeEventListener("pointerdown",outside);
    },[]);
    return el("details",{ref:details,className:"room-key",onKeyDown:event=>{
      if(event.key==="Escape")close();
    },onBlur:event=>{if(event.relatedTarget && !event.currentTarget.contains(event.relatedTarget))close();}},
      el("summary",{title:"Noms, surfaces et mesures des locaux"},"Locaux"),
      el("div",{className:"room-key-list"},...entries.map(entry=>{
        const {room,name,area,number}=entry;
        const smoke=labelSmoke(entry,snapshot);
        return el("button",{key:room.id,
          "aria-pressed":selected.type==="room" && entry.members.some(r=>r.id===selected.id),
          onPointerEnter:()=>onHover({type:"room",id:room.id}),onPointerLeave:()=>onHover(null),
          onClick:()=>{onSelect(room.id);close();}},
          el("span",null,number),el("span",null,room.planBuilding && !name.startsWith(room.planBuilding+" · ") ?
            room.planBuilding+" · "+name:name),el("b",null,area),smoke&&el("small",null,smoke));
      })));
  }

  const SMOKE_OPACITY_REFERENCE_G_M3 = 0.15;
  const smokeOpacity = concentration => 1 - Math.exp(-concentration / SMOKE_OPACITY_REFERENCE_G_M3);

  function outgoingSmoke(opening, flow, readings) {
    if (!flow || (opening.a === null) === (opening.b === null)) return;
    const insideAtA = opening.b === null;
    const outflow = insideAtA ? (flow.actualAB??flow.ab) : (flow.actualBA??flow.ba);
    const concentration = readings[insideAtA ? opening.a : opening.b]?.concentration ?? 0;
    if (outflow > 1e-7) return { outflow, concentration };
  }

  function exteriorSmokePlume(opening, flow, readings, environment) {
    const smoke = outgoingSmoke(opening, flow, readings);
    if (!smoke || smoke.concentration <= 0) return;

    const rises = opening.kind === "roof" || (opening.kind === "lightwell" && !opening.wallId);
    const origin = qo(opening);
    const length = 1.3 + 3 * (1 - Math.exp(-smoke.outflow / 1.5));
    const outwardSign = opening.b === null ? 1 : -1;
    const normal = rises ? { x: 0, y: 0 }
      : { x: opening.normal.x * outwardSign, y: opening.normal.y * outwardSign };
    const wind = Ra(environment.windAngle);
    const drift = length * 1.45 * (1 - Math.exp(-environment.windMPS / 6));
    const openingFraction = isPermanentlyOpen(opening) ? 1 : opening.fraction;
    const radius = Li(opening.width * openingFraction / 2, 0.24, 1.6) + (rises ? 0.55 : 0);
    const opacity = smokeOpacity(smoke.concentration);
    if (rises && drift < 0.01) {
      return { rises, puffs: [{ ...origin, radius, opacity: opacity * 0.72 }] };
    }

    const puffs = Array.from({ length: 10 }, (_, index) => {
      const distance = index / 9;
      const deflection = drift * distance ** 2;
      const strength = rises ? (index === 0 ? 0.72 : 0.30 * Math.min(1, drift / 2)) : 0.42;
      return {
        x: origin.x + normal.x * length * distance + wind.x * deflection,
        y: origin.y + normal.y * length * distance + wind.y * deflection,
        radius: radius + (0.8 + length * 0.16) * distance,
        opacity: opacity * strength * (1 - 0.88 * distance) ** 1.35,
      };
    });
    return { rises, puffs };
  }

  function ductPoints(fan) {
    return [{outlet:fan.position, floor:R(fan)}, ...(fan.duct.joints ?? []), fan.duct];
  }
  function removeSleeve(fan, index) {
    const duct = fan.duct;
    if (index < (duct.joints?.length ?? 0)) duct.joints.splice(index, 1);
    else if (duct.joints?.length) Object.assign(duct, duct.joints.pop());
    else delete fan.duct;
    if (!duct.joints?.length) delete duct.joints;
  }
  function ductDirection(fan) {
    const start = fan.duct.joints?.at(-1)?.outlet ?? fan.position;
    const dx = fan.duct.outlet.x - start.x, dy = fan.duct.outlet.y - start.y;
    const length = Math.hypot(dx, dy) || 1;
    return { x: dx / length, y: dy / length };
  }

  function ductPlume(fan, flow, readings, environment) {
    if (!fan.active || !fan.duct || !flow?.a || flow.b !== null || !nn(fan)) return;
    return exteriorSmokePlume({
      kind: "duct", a: flow.a, b: null, center: fan.duct.outlet,
      normal: ductDirection(fan), width: nn(fan), fraction: 1,
    }, flow, readings, environment);
  }

  function drawExteriorSmoke(context, plan, snapshot, { size, scale }, screenX, screenY, fans, floor) {
    const flows = new Map(snapshot.flows.map(flow => [flow.id, flow]));
    const outlets = new Set();
    const plumes = plan.building.openings.flatMap(opening => {
      const plume = exteriorSmokePlume(opening, flows.get(opening.id), snapshot.rooms, plan.environment);
      if (!plume) return [];
      outlets.add(opening.id);
      // The lightwell grille sits half a metre outside the wall.
      if (opening.kind === "lightwell" && opening.wallId) {
        const first = plume.puffs[0];
        plume.puffs.unshift({ ...first, ...opening.center, radius: Math.max(first.radius, .65) });
      }
      return [plume];
    });
    for (const fan of fans) {
      if (fan.duct?.floor !== floor) continue;
      const plume = ductPlume(fan, flows.get("duct-" + fan.id), snapshot.rooms, plan.environment);
      if (plume) {
        outlets.add("duct-" + fan.id);
        plumes.push(plume);
      }
    }
    const drawPlume = ({ puffs }) => {
      for (const puff of puffs) {
        const x = screenX(puff.x);
        const y = screenY(puff.y);
        const radius = puff.radius * scale;
        if (x + radius < 0 || y + radius < 0 || x - radius > size.w || y - radius > size.h) continue;
        const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, `rgba(66,66,70,${puff.opacity})`);
        gradient.addColorStop(0.5, `rgba(66,66,70,${puff.opacity * 0.42})`);
        gradient.addColorStop(1, "rgba(66,66,70,0)");
        context.fillStyle = gradient;
        context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      }
    };
    const lateral = plumes.filter(plume => !plume.rises);
    if (lateral.length) {
      context.save();
      context.beginPath();
      context.rect(0, 0, size.w, size.h);
      for (const room of plan.building.rooms) appendPlanPolygon(context, roomOutline(room), screenX, screenY);
      context.clip("evenodd");
      lateral.forEach(drawPlume);
      context.restore();
    }
    plumes.filter(plume => plume.rises).forEach(drawPlume);
    return outlets;
  }

  // Cut openings out of the wall paint so the room and plume remain visible underneath.
  function clipSmokeOutlets(ctx, openings, outlets, size, scale, screenX, screenY) {
    ctx.beginPath();
    ctx.rect(0, 0, size.w, size.h);
    for (const port of openings) {
      if (!outlets.has(port.id) || !port.wallId) continue;
      const width = port.width * scale * (isPermanentlyOpen(port) ? 1 : port.fraction);
      ctx.save();
      ctx.translate(screenX(port.center.x), screenY(port.center.y));
      ctx.rotate(Math.atan2(port.normal.y, port.normal.x));
      const depth = openingWallPixels(port, scale) + 2;
      ctx.rect(-depth / 2, -width / 2, depth, width);
      ctx.restore();
    }
    ctx.clip("evenodd");
  }

  // A saved exercise keeps its own walls. The marks of a later plan would not match them.
  function matchingPlanMarks(scenario, floor) {
    const plan = residentialPlans[scenario.residentialPlan]?.floors.find(level => level.floor === floor)?.plan;
    if (!plan?.marks) return;
    const saved = scenario.building.rooms.filter(room => R(room) === floor);
    const same = plan.rooms.every(({ key, outline }) => {
      const room = saved.find(item => item.id === planId(floor, "", key));
      return room?.outline?.length === outline.length &&
        outline.every(([x, y], i) => Math.hypot(x - room.outline[i][0], y - room.outline[i][1]) < 0.01);
    });
    return same ? plan.marks : undefined;
  }

  // Drawing only: oblique stalls, ramp curves and outlines that carry no air flow.
  function drawPlanMarks(context, marks, screenX, screenY, scale) {
    context.save();
    context.lineJoin = "round";
    for (const { kind, points, label, labelBelow } of marks) {
      const closed = kind === "green" || kind === "vent";
      const path = points.map(([x, y]) => [screenX(x), screenY(y)]);
      context.beginPath();
      path.forEach(([x, y], index) => index ? context.lineTo(x, y) : context.moveTo(x, y));
      if (closed) context.closePath();
      context.setLineDash(kind === "footprint" ? [2, 5] : []);
      context.lineCap = kind === "footprint" ? "round" : "butt";
      context.strokeStyle = kind === "footprint" ? "#545456" : kind === "green" ? "#4b9a68"
        : kind === "vent" ? "#2457b8" : kind === "ramp" || kind === "arrow" ? "#6d6d6e" : "#bfc1c4";
      context.lineWidth = kind === "footprint" ? 3 : kind === "vent" ? 2 : kind === "ramp" ? 1.5
        : Math.max(0.8, 0.025 * scale);
      if (kind === "green") {
        context.fillStyle = "rgba(75,154,104,.16)";
        context.fill();
      }
      context.stroke();
      if (kind === "vent") {
        context.fillStyle = "rgba(36,87,184,.14)";
        context.fill();
        context.fillStyle = "#2457b8";
        context.font = PLAN_SYMBOL_FONT;
        context.textAlign = "center";
        context.fillText(label, path.reduce((sum, [x]) => sum + x, 0) / path.length,
          labelBelow ? Math.max(...path.map(([, y]) => y)) + 19 : Math.min(...path.map(([, y]) => y)) - 9);
      }
      if (kind === "green" && label) {
        context.fillStyle = "#2f6b47";
        context.font = PLAN_NAME_FONT;
        context.textAlign = "center";
        context.fillText(label, (path[0][0] + path[2][0]) / 2, (path[0][1] + path[2][1]) / 2);
      }
      if (kind === "arrow") {
        const [[x0, y0], [x, y]] = path.slice(-2);
        const angle = Math.atan2(y - y0, x - x0);
        context.beginPath();
        context.moveTo(x - 8 * Math.cos(angle - .5), y - 8 * Math.sin(angle - .5));
        context.lineTo(x, y);
        context.lineTo(x - 8 * Math.cos(angle + .5), y - 8 * Math.sin(angle + .5));
        context.stroke();
      }
      if (kind === "label") {
        context.fillStyle = "#4d4d50";
        context.font = PLAN_SYMBOL_FONT;
        context.textAlign = "center";
        context.fillText(label, ...path[0]);
      }
    }
    context.restore();
  }

  function $b(t, e, n) {
    let { state: l, selected: a } = e,
      i = J1(e.scenario, e.floor, e.planBuilding),
      { size: u, scale: o, offset: f } = n,
      h = Math.min(window.devicePixelRatio || 1, 2);
    (t.width !== Math.round(u.w * h) || t.height !== Math.round(u.h * h)) &&
      ((t.width = Math.round(u.w * h)),
      (t.height = Math.round(u.h * h)),
      (t.style.width = `${u.w}px`),
      (t.style.height = `${u.h}px`));
    let r = t.getContext("2d");
    (r.setTransform(h, 0, 0, h, 0, 0),
      (r.fillStyle = "#ffffff"),
      r.fillRect(0, 0, u.w, u.h));
    let s = (c) => f.x + c * o,
      m = (c) => f.y + c * o;
    let g = (c, p, b, z = 2) => {
      let w = Math.atan2(p.y - c.y, p.x - c.x);
      ((r.strokeStyle = b),
        (r.fillStyle = b),
        (r.lineWidth = z),
        (r.lineCap = "round"),
        r.beginPath(),
        r.moveTo(c.x, c.y),
        r.lineTo(p.x, p.y),
        r.stroke(),
        r.beginPath(),
        r.moveTo(p.x, p.y),
        r.lineTo(p.x - 7 * Math.cos(w - 0.5), p.y - 7 * Math.sin(w - 0.5)),
        r.lineTo(p.x - 7 * Math.cos(w + 0.5), p.y - 7 * Math.sin(w + 0.5)),
        r.closePath(),
        r.fill());
    };
    if(e.scenario.thermalStudy==="rama")ramaLandings(r,e.floor,s,m,o);
    const dimensioned = e.dimensions && hasPlanDimensions(e.scenario) && o > 0;
    const planMarks = matchingPlanMarks(e.scenario, e.floor);
    const furnishingsByRoom = new Map();
    for (let c of i.building.rooms) {
      const pieces = Z1(e.scenario, c);
      furnishingsByRoom.set(c.id, pieces);
      if (isWetRoom(c)) drawFloorTiles(r, c, s, m, o);
      k1(r, e.scenario, c, s, m, o, pieces);
      let p = l.rooms[c.id];
      if (e.smoke && p && p.massG > 1e-6) {
        let U = smokeOpacity(p.concentration);
        r.save();
        traceRoom(r, c, s, m);
        (r.clip(),
          (r.fillStyle = `rgba(80,80,84,${U * 0.35})`),
          r.fillRect(s(c.x), m(c.y), c.width * o, c.depth * o));
        for (let q = 0; q < 9; q++) {
          let X = q * 2.399 + c.x,
            k = s(c.x + c.width * (0.5 + 0.4 * Math.sin(X + l.time * 0.03))),
            L = m(
              c.y + c.depth * (0.5 + 0.4 * Math.cos(X * 1.3 + l.time * 0.02)),
            ),
            et = Math.max(c.width, c.depth) * o * 0.6,
            It = r.createRadialGradient(k, L, 0, k, L, et);
          (It.addColorStop(0, `rgba(66,66,70,${U * 0.18})`),
            It.addColorStop(1, "rgba(66,66,70,0)"),
            (r.fillStyle = It),
            r.fillRect(s(c.x), m(c.y), c.width * o, c.depth * o));
        }
        r.restore();
      }
      if (c.id==="f0-isolated" && e.scenario.thermalStudy==="rama") {
        const door=i.building.openings.find(port=>port.id===ramaIsolationDoor);
        r.save();
        r.strokeStyle="#77777a";
        r.lineWidth=Math.max(1.5,.055*o);
        r.stroke(new Path2D(ramaLining(s(c.x),m(c.y),c.width*o,c.depth*o,.21*o,(door?.width??.98)*o)));
        r.restore();
      }
      if (a.type === "room" && a.id === c.id && !c.outline) drawRoomSelection(r, c, o, s, m);
    }
    if (planMarks) drawPlanMarks(r, planMarks, s, m, o);
    const outlets = e.smoke && o > 0
      ? drawExteriorSmoke(r, i, l, n, s, m, e.scenario.fans, e.floor) : new Set();
    r.save();
    if (outlets.size) clipSmokeOutlets(r, i.building.openings, outlets, u, o, s, m);
    drawPlanWalls(r, i.building, s, m, o);
    r.restore();
    if (dimensioned) drawPlanDimensions(r, i.building.rooms, s, m, o);
    const drawnParkingRamps = new Set();
    for (let c of i.building.openings) {
      if ((e.scenario.residentialPlan || e.scenario.thermalStudy==="rama") && c.route) continue;
      if (nl(c)) {
        let A = qo(c),
          E = s(A.x),
          _ = m(A.y),
          U = l.flows.find((et) => et.id === c.id),
          q = e.scenario.building.rooms.find((et) => et.id === c.a);
        if (c.route) {
          const departure = R(c) === e.floor;
          const slot = E + (departure ? -8 : 8);
          r.fillStyle = "#fff";
          r.strokeStyle = Math.abs(U?.actualNet ?? 0) > 0.005 ||
            (U?.exchange ?? 0) > 0.005 ? U.mechanical ? "#216ba5" : "#15734a" : "#6d6d6e";
          r.lineWidth = a.id === c.id ? 2 : 1;
          r.beginPath();
          r.arc(slot, _ - 11, 7, 0, 2 * Math.PI);
          r.fill();
          r.stroke();
          r.fillStyle = r.strokeStyle;
          r.font = PLAN_SYMBOL_FONT;
          r.textAlign = "center";
          r.fillText(departure ? "↑" : "↓", slot, _ - 8);
          continue;
        }
        if (c.kind === "vertical" && q?.role === "stair") {
          a.type === "opening" &&
            a.id === c.id &&
            ((r.strokeStyle = "#da1b28"),
            (r.lineWidth = 1),
            r.setLineDash([3, 3]),
            r.strokeRect(
              s(q.x + 0.2),
              m(q.y + 0.1),
              (q.width - 0.4) * o,
              Math.min(2.2, q.depth - 1.4) * o,
            ),
            r.setLineDash([]));
          continue;
        }
        if (c.kind === "vertical" && q?.role === "parking") {
          if (drawnParkingRamps.has(c.id)) continue;
          const levelRoomId = e.floor === R(c) ? c.a : c.b;
          const connectedRamps = i.building.openings.filter(
            (opening) =>
              opening.kind === "vertical" &&
              (opening.a === levelRoomId || opening.b === levelRoomId) &&
              opening.center.x === c.center.x &&
              opening.center.y === c.center.y &&
              opening.width === c.width,
          );
          const directions = [];
          for (const ramp of connectedRamps) {
            drawnParkingRamps.add(ramp.id);
            const goesDown = ramp.b === levelRoomId;
            const destinationId = goesDown ? ramp.a : ramp.b;
            const destination = e.scenario.building.rooms.find(
              (room) => room.id === destinationId,
            );
            if (destination) {
              const direction = { goesDown, destination: Xt(R(destination)) };
              if (goesDown) directions.push(direction);
              else directions.unshift(direction);
            }
          }
          const shape = rampShapeOf(c);
          if (shape) {
            // Level names: one at the start of the lane going down, one where the upper ramp arrives.
            const { covered } = shape.path;
            r.font = PLAN_SYMBOL_FONT;
            r.textAlign = "center";
            for (const { goesDown, destination } of directions) {
              const [x, y] = goesDown ? covered ? [13, 10.1] : [13.6, 9.6] : covered ? [7.6, 3.8] : [6.2, 4.3];
              const text = "Rampe · " + destination, width = r.measureText(text).width + 6;
              r.fillStyle = "#fff";
              r.fillRect(s(x) - width / 2, m(y) - 10, width, 14);
              r.fillStyle = "#4b4d52";
              r.fillText(text, s(x), m(y));
            }
            continue;
          }
          const halfLength = 2.6 * o;
          const halfWidth = c.width * o / 2;
          r.strokeStyle = "#a1a6ad";
          r.lineWidth = 1;
          r.setLineDash([4, 4]);
          r.strokeRect(E - halfLength, _ - halfWidth, 2 * halfLength, 2 * halfWidth);
          r.setLineDash([]);
          r.font = PLAN_SYMBOL_FONT;
          r.fillStyle = "#6d6d6e";
          r.textAlign = "center";
          r.fillText(`Rampe · ${c.width} m`, E, _ - halfWidth - 4);
          for (const [index, { goesDown, destination }] of directions.entries()) {
            const laneOffset = directions.length === 1 ? 0 : (index === 0 ? -0.5 : 0.5) * halfWidth;
            const y = _ + laneOffset;
            const arrowLength = halfLength * 0.78 * (goesDown ? -1 : 1);
            r.fillText(destination, E, y - 2);
            g({ x: E - arrowLength, y: y + 4 }, { x: E + arrowLength, y: y + 4 }, "#6d6d6e", 1.2);
          }
          continue;
        }
        let X = c.kind === "lightwell" && c.wallId,
          // Neighbouring shafts leave no room for the full symbol.
          shaftLabel = c.kind === "roof" && /^Exutoire (S\d)/.exec(c.name)?.[1],
          k = X ? (c.width * o) / 2 : shaftLabel ? 11 : 25,
          L = X ? o / 2 : shaftLabel ? 9 : 15;
        const roof = c.kind === "roof";
        const symbolColour = roof ? openingStateColour(c) : "#216ba5";
        r.fillStyle = roof || c.fraction > 0 ? "#ffffff" : "#ededed";
        r.strokeStyle = roof || a.id !== c.id ? symbolColour : "#da1b28";
        r.lineWidth = a.id === c.id ? 2.5 : 1.5;
        r.beginPath();
        if (typeof r.roundRect === "function") r.roundRect(E - k, _ - L, k * 2, L * 2, X ? 1 : 5);
        else r.rect(E - k, _ - L, k * 2, L * 2);
        if (!outlets.has(c.id)) r.fill();
        r.stroke();
        if (X) {
          ((r.strokeStyle = "#bdc9d2"), (r.lineWidth = 0.7));
          for (let et = -0.3; et < 0.5; et += 0.2)
            (r.beginPath(),
              r.moveTo(E + o * et, _ - L),
              r.lineTo(E + o * et, _ + L),
              r.stroke());
        }
        ((r.fillStyle = symbolColour),
          (r.textAlign = "center"),
          (r.font = PLAN_SYMBOL_FONT),
          r.fillText(
            c.kind === "roof"
              ? shaftLabel || "EXUTOIRE"
              : c.kind === "lightwell"
                ? "SDL"
                : "LIAISON",
            E,
            X ? _ - L - 7 : _ + 3,
          ));
        if (e.flux && U && (c.fraction > 0 || isPermanentlyOpen(c))) {
          const direction = openingFlowDirection(c, U);
          r.font = PLAN_SYMBOL_FONT;
          r.fillStyle = direction ? (U.mechanical ? "#216ba5" : "#15734a") : "#6d6d6e";
          r.fillText(`${direction ? direction + " " : ""}${yt((Math.max(U.actualAB,U.actualBA)) * 3600)} m³/h`,
            E, X ? _ - L - 19 : _ + 27);
        }
        continue;
      }
      let p = { x: -c.normal.y, y: c.normal.x },
        b = s(c.center.x),
        z = m(c.center.y),
        w = (c.width * o) / 2;
      const isPartition = c.kind === "partition";
      const openingColour = isPartition ? "#8a5a36" : hasOpeningStateColour(c)
        ? openingStateColour(c)
        : c.fraction > 0 ? "#216ba5" : "#77777a";
      r.lineCap = "butt";
      if (!outlets.has(c.id)) {
        r.lineWidth = openingWallPixels(c, o) + 2;
        r.strokeStyle = "#ffffff";
        r.beginPath();
        r.moveTo(b - p.x * w, z - p.y * w);
        r.lineTo(b + p.x * w, z + p.y * w);
        r.stroke();
      }
      if (!isPartition) {
        // Jambs, and the two faces of the wall in front of a window.
        const face = openingWallPixels(c, o) / 2;
        const edge = (along, across) => [b + p.x * along + c.normal.x * across, z + p.y * along + c.normal.y * across];
        r.strokeStyle = PLAN_WALL;
        r.lineWidth = 1.2;
        r.beginPath();
        for (const side of [-w, w]) { r.moveTo(...edge(side, -face)); r.lineTo(...edge(side, face)); }
        if (c.kind === "window") for (const side of [-face, face]) { r.moveTo(...edge(-w, side)); r.lineTo(...edge(w, side)); }
        r.stroke();
      }
      r.lineWidth = c.kind === "window" ? 4 : 3;
      r.strokeStyle = openingColour;
      if (c.permanentlyOpen) continue;
      if (isPartition) {
        r.setLineDash([4, 3]);
        r.stroke();
        r.setLineDash([]);
      }
      let O = c.fraction * w;
      if (
        (c.fraction < 1 &&
          (r.beginPath(),
          r.moveTo(b - p.x * w, z - p.y * w),
          r.lineTo(b - p.x * O, z - p.y * O),
          r.moveTo(b + p.x * O, z + p.y * O),
          r.lineTo(b + p.x * w, z + p.y * w),
          r.stroke()),
        c.kind === "door" && !c.sliding && c.fraction > 0)
      ) {
        const opensTowardsA = c.b === null || (c.a !== null && c.swingInto === c.a);
        const swingAngle = (opensTowardsA ? 1 : -1) * c.fraction * Math.PI / 2;
        const closedAngle = Math.atan2(p.y, p.x);
        const openAngle = closedAngle + swingAngle;
        const hingeX = b - p.x * w;
        const hingeY = z - p.y * w;
        ((r.strokeStyle = PLAN_LINE), (r.lineWidth = 1));
        (r.beginPath(),
          r.arc(hingeX, hingeY, w * 2, closedAngle, openAngle, !opensTowardsA),
          r.stroke(),
          (r.strokeStyle = openingColour),
          (r.lineWidth = 3),
          r.beginPath(),
          r.moveTo(hingeX, hingeY),
          r.lineTo(hingeX + Math.cos(openAngle) * 2 * w, hingeY + Math.sin(openAngle) * 2 * w),
          r.stroke());
      }
      if ((c.sliding || isGarageDoor(c)) && c.fraction === 1) {
        r.beginPath();
        for (const side of [-1, 1]) {
          const x = b + side * p.x * w;
          const y = z + side * p.y * w;
          r.moveTo(x - c.normal.x * 3, y - c.normal.y * 3);
          r.lineTo(x + c.normal.x * 3, y + c.normal.y * 3);
        }
        r.stroke();
      }
      (a.type === "opening" &&
        a.id === c.id &&
        ((r.strokeStyle = "#da1b28"),
        (r.lineWidth = 1.5),
        r.setLineDash([3, 3]),
        r.strokeRect(
          b - Math.abs(p.x * w) - 9,
          z - Math.abs(p.y * w) - 9,
          Math.abs(p.x * w) * 2 + 18,
          Math.abs(p.y * w) * 2 + 18,
        ),
        r.setLineDash([])),
        c.smokeStop !== void 0 &&
          ((r.fillStyle = "#fff"),
          r.fillRect(b - 18, z - 10, 36, 20),
          (r.strokeStyle = "#da1b28"),
          (r.lineWidth = 2),
          r.strokeRect(b - 18, z - 10, 36, 20),
          (r.fillStyle = "#da1b28"),
          (r.font = PLAN_SYMBOL_FONT),
          (r.textAlign = "center"),
          r.fillText(ductDoors(e.scenario).has(c.id) ? "Stop" : `S${Math.round(c.smokeStop * 100)}%`, b, z + 3)));
      let x = l.flows.find((A) => A.id === c.id);
      const flowColour = x?.mechanical ? "#216ba5" : "#15734a";
      if (e.flux && x && Math.abs(x.actualNet) > 0.005) {
        let A = Math.sign(x.actualNet),
          E = isPartition ? 8 : Li(Math.abs(x.actualNet) * 12, 16, 32);
        g(
          { x: b - c.normal.x * A * E, y: z - c.normal.y * A * E },
          { x: b + c.normal.x * A * E, y: z + c.normal.y * A * E },
          flowColour,
          Li(Math.abs(x.actualNet), 1.5, 3.5),
        );
      } else if (e.flux && x && x.exchange > 0.005) {
        const distance = isPartition ? 7 : 12;
        for (let A of [-1, 1])
          g(
            {
              x: b - c.normal.x * A * distance + p.x * A * 4,
              y: z - c.normal.y * A * distance + p.y * A * 4,
            },
            {
              x: b + c.normal.x * A * distance + p.x * A * 4,
              y: z + c.normal.y * A * distance + p.y * A * 4,
            },
            flowColour,
            1.5,
          );
      }
    }
    const selectedOutline = a.type === "room" && i.building.rooms.find(room => room.id === a.id && room.outline);
    if (selectedOutline) drawRoomSelection(r, selectedOutline, o, s, m);
    for (let c of i.fans) {
      let p = s(c.position.x),
        b = m(c.position.y),
        z = c.active ? "#216ba5" : "#9d9d9f";
      if (c.active && e.flux && !c.duct) {
        (r.beginPath(), r.moveTo(p, b));
        for (let O = 0; O <= 24; O++) {
          let x = Ra(c.angle - c.cone / 2 + (O / 24) * c.cone),
            A = 0.15;
          for (
            ;
            A < 3 &&
            ks(
              i,
              c.position,
              { x: c.position.x + x.x * A, y: c.position.y + x.y * A },
              e.floor,
            );
            A += 0.08
          );
          r.lineTo(
            s(c.position.x + x.x * (A - 0.08)),
            m(c.position.y + x.y * (A - 0.08)),
          );
        }
        (r.closePath(), (r.fillStyle = "#216ba518"), r.fill());
        let w = Ra(c.angle);
        g(
          { x: p + w.x * 23, y: b + w.y * 23 },
          { x: p + w.x * 51, y: b + w.y * 51 },
          z,
        );
      }
      ((r.fillStyle = "#ffffff"),
        (r.strokeStyle = z),
        (r.lineWidth = 2),
        r.beginPath(),
        r.arc(p, b, 16, 0, Math.PI * 2),
        r.fill(),
        r.stroke());
      for (let w = 0; w < 3; w++) {
        let O = (w * Math.PI * 2) / 3 + (c.active ? l.time * 2 : 0);
        (r.beginPath(),
          r.moveTo(p, b),
          r.bezierCurveTo(
            p + Math.cos(O) * 14,
            b + Math.sin(O) * 14,
            p + Math.cos(O + 1) * 14,
            b + Math.sin(O + 1) * 14,
            p + Math.cos(O + 0.7) * 4,
            b + Math.sin(O + 0.7) * 4,
          ),
          r.closePath(),
          (r.fillStyle = z),
          r.fill());
      }
      (a.type === "fan" &&
        a.id === c.id &&
        (r.setLineDash([3, 4]),
        (r.strokeStyle = z),
        (r.lineWidth = 1),
        r.beginPath(),
        r.arc(p, b, 23, 0, Math.PI * 2),
        r.stroke(),
        r.setLineDash([])),
        (r.textAlign = "center"),
        (r.font = PLAN_SYMBOL_FONT),
        (r.fillStyle = z),
        r.fillText(
          `V${e.scenario.fans.findIndex((w) => w.id === c.id) + 1}`,
          p,
          b + 33,
        ));
    }
    for (const [index, fan] of e.scenario.fans.entries()) {
      if (!fan.duct) continue;
      const joints = fan.duct.joints ?? [];
      const points = ductPoints(fan);
      r.save();
      r.strokeStyle = "#216ba5";
      r.lineWidth = 5;
      r.setLineDash([6, 4]);
      r.beginPath();
      for (let j = 1; j < points.length; j++) {
        const previous = points[j - 1];
        const current = points[j];
        if (previous.floor !== e.floor || current.floor !== e.floor) continue;
        if (a.type === "duct" && a.id === fan.id && a.index === j-1) {
          r.save();
          r.setLineDash([]);
          r.globalAlpha = .24;
          r.lineWidth = 14;
          r.beginPath();
          r.moveTo(s(previous.outlet.x), m(previous.outlet.y));
          r.lineTo(s(current.outlet.x), m(current.outlet.y));
          r.stroke();
          r.restore();
        }
        r.beginPath();
        r.moveTo(s(previous.outlet.x), m(previous.outlet.y));
        r.lineTo(s(current.outlet.x), m(current.outlet.y));
        r.stroke();
      }
      r.setLineDash([]);
      r.fillStyle = "#fff";
      r.lineWidth = 2;
      for (const joint of joints) {
        if (joint.floor !== e.floor) continue;
        r.beginPath();
        r.arc(s(joint.outlet.x), m(joint.outlet.y), 3.5, 0, Math.PI * 2);
        r.fill();
        r.stroke();
      }
      if (fan.duct.floor === e.floor) {
        const x = s(fan.duct.outlet.x);
        const y = m(fan.duct.outlet.y);
        r.lineWidth = 5;
        r.beginPath();
        r.arc(x, y, 10, 0, Math.PI * 2);
        if (!outlets.has("duct-" + fan.id)) r.fill();
        r.stroke();
        r.fillStyle = "#216ba5";
        r.font = PLAN_SYMBOL_FONT;
        r.textAlign = "center";
        const flow = l.flows.find(item => item.id === "duct-" + fan.id);
        const dir = ductDirection(fan);
        if (e.flux && flow?.b === null && flow.actualAB > .005) {
          g({x, y}, {x: x + dir.x * 29, y: y + dir.y * 29}, r.fillStyle, 2.5);
        }
        const sideLabel = Math.abs(dir.y) > .7;
        if (sideLabel) r.textAlign = "left";
        r.fillText(`G${index + 1} · ${nn(fan) ? Math.round(nn(fan) * 1e3) + " mm" : "Ø ?"}`, sideLabel ? x + 16 : x, sideLabel ? y + 4 : y + 24);
      }
      r.restore();
    }
    for (let c of i.fires) {
      let p = s(c.position.x),
        b = m(c.position.y),
        z = c.rama ? ramaFlameVisible(c,l) : c.active && l.time >= c.delay;
      if(c.rama) {
        r.save();
        const size=Math.min(1,Math.max(.55,o/27));
        r.translate(p,b);
        r.scale(size,size);
        r.translate(-p,-b);
        r.strokeStyle=inRamaCell(c)?"#15734a":"#216ba5";
        r.lineWidth=3;
        r.strokeRect(p-17,b-17,34,34);
      }

      if(c.rama && !z) {
        r.beginPath();
        r.moveTo(p-6,b);
        r.lineTo(p+6,b);
        r.stroke();
      } else {
        ((r.fillStyle = z ? "#dc794b17" : "#9b9f9815"),
          r.beginPath(),
          r.arc(p, b, 26, 0, Math.PI * 2),
          r.fill(),
          r.save(),
          r.translate(p - 12, b - 13),
          r.beginPath(),
          r.moveTo(13, 0),
          r.bezierCurveTo(18, 9, 9, 10, 13, 17),
          r.bezierCurveTo(17, 15, 17, 11, 17, 10),
          r.bezierCurveTo(28, 22, 20, 29, 12, 28),
          r.bezierCurveTo(0, 28, 0, 18, 6, 12),
          r.bezierCurveTo(10, 8, 12, 4, 13, 0),
          (r.fillStyle = z ? "#dd713f" : "#9d9d9f"),
          r.fill(),
          z &&
            (r.beginPath(),
            r.moveTo(12, 16),
            r.bezierCurveTo(5, 24, 10, 29, 15, 25),
            r.bezierCurveTo(19, 23, 14, 20, 12, 16),
            (r.fillStyle = "#ffd58a"),
            r.fill()),
          r.restore());
      }
      if (a.type === "fire" && a.id === c.id) {
        r.strokeStyle = "#da1b28";
        r.lineWidth = 1;
        r.setLineDash([3, 4]);
        r.beginPath();
        r.arc(p, b, 28, 0, Math.PI * 2);
        r.stroke();
        r.setLineDash([]);
      }
      if(c.rama)r.restore();
    }
    const host=t.getBoundingClientRect();
    const overlays=Array.from(t.parentNode.querySelectorAll(".plan-readouts,.north,.zoom-controls,.plan-hint,.detector-pin"))
      .map(node=>node.getBoundingClientRect()).filter(rect=>rect.width && rect.height)
      .map(rect=>({x:rect.left-host.left-3,y:rect.top-host.top-3,width:rect.width+6,depth:rect.height+6}));
    if (dimensioned) {
      const { left, right, top, bottom } = planDimensions(i.building.rooms);
      overlays.push({x:s(left),y:m(bottom),width:(right-left)*o,depth:52+FACADE_THICKNESS_M*o/2},
        {x:s(right),y:m(top),width:52+FACADE_THICKNESS_M*o/2,depth:(bottom-top)*o});
    }
    drawPlanVolumeLabels(r, i, l, {...n,overlays,scenario:e.scenario}, s, m, furnishingsByRoom, e.flux, a);
    if (e.hovered) {
      const {type,id}=e.hovered;
      const room=i.building.rooms.find(room=>room.id===id);
      const opening=i.building.openings.find(port=>port.id===id);
      const point=opening?qo(opening):[...i.fans,...i.fires,...i.detectors].find(item=>item.id===id)?.position;
      r.save();
      r.beginPath();
      if (type==="room" && room) traceRoom(r,room,s,m);
      else if(point) r.arc(s(point.x),m(point.y),19,0,Math.PI*2);
      r.strokeStyle="#216ba5";
      r.lineWidth=3;
      r.setLineDash([6,4]);
      r.stroke();
      r.restore();
    }
    let S = 2 * o < 85 ? 2 : o < 85 ? 1 : 0.5,
      T = S * o,
      C = u.w - 30 - T,
      v = u.h - 35;
    r.fillStyle = PLAN_WALL;
    r.fillRect(C, v - 4, T / 2, 4);
    r.strokeStyle = PLAN_WALL;
    r.lineWidth = 1;
    r.strokeRect(C + 0.5, v - 3.5, T - 1, 3);
    ((r.fillStyle = "#6d6d6e"),
      (r.font = PLAN_SYMBOL_FONT),
      (r.textAlign = "center"),
      r.fillText(`${S.toLocaleString("fr-CH")} m`, C + T / 2, v - 8));
  }
  var d = Pt(He(), 1),
    yt = (t, e = 0) =>
      t.toLocaleString("fr-CH", {
        maximumFractionDigits: e,
        minimumFractionDigits: e,
      }),
    Bo = (t) =>
      `${Math.floor(t / 60)
        .toString()
        .padStart(2, "0")}:${Math.floor(t % 60)
        .toString()
        .padStart(2, "0")}`,
    I1 = "ecasmoke-scenario-v1";
  const SMOKE_CONCENTRATION_UNIT = "mg/m³";
  function formatSmokeConcentration(concentration) {
    const mgPerM3 = concentration * 1000;
    if (mgPerM3 === 0) return "0";
    return mgPerM3 < 0.1 ? "<0,1" : yt(mgPerM3, 1);
  }
  const smokeConcentrationLabel = concentration => `${formatSmokeConcentration(concentration)} ${SMOKE_CONCENTRATION_UNIT}`;
  const legacyExercisePresets = new Map([
    ["Appartement · foyer dans la chambre", "apartment"],
    ["Appartement · initiation", "apartment"],
    ["Immeuble · cage cloisonnée · sans exutoire", "housing-true-false"],
    ["Immeuble · cage cloisonnée · exutoire toiture", "housing-true-true"],
    ["Immeuble · cage ouverte · sans exutoire", "housing-false-false"],
    ["Immeuble · cage ouverte · exutoire toiture", "housing-false-true"],
    ["Parking 1 niveau · rampe commune", "parking-1-false"],
    ["Parking 3 niveaux · rampe commune", "parking-3-false"],
  ]);
  function normalizeBasementLabel(label, maxLength = MAX_SCENARIO_NAME_LENGTH) {
    const updated = label.replace(/\bS([1-9]\d*)\b/g, "R-$1")
      .replace(/\bParking [−-]([1-9]\d*)\b/g, "R-$1 · Parking")
      .replace(/\bCouloir des caves [−-]([1-9]\d*)\b/g, "Couloir des caves · R-$1");
    return updated.length <= maxLength ? updated : label;
  }

  // Stop fans at the start of an exercise, never during solver updates or playback.
  function withFansOff(scenario) {
    if (!scenario.fans.some(fan=>fan.active)) return scenario;
    return {...scenario, fans:scenario.fans.map(fan=>({...fan,active:false}))};
  }

  function loadScenarioForLibrary(json) {
    const scenario = Ho(json);
    const preset = startingPresetFor(scenario) ?? presetById(legacyExercisePresets.get(scenario.name));

    if (scenario.residentialPlan) {
      restoreResidentialLayout(scenario);
    } else {
      if (preset && (typeof scenario.situation !== "string" || !hasOwnKey(preset.situations, scenario.situation)))
        scenario.situation = preset.exerciseSituation;
    }
    const { building } = scenario;
    if (scenario.thermalStudy === "rama") {
      const hall = building.rooms.find(room => room.id === "f1-hall");
      if (hall?.name === "Salle de formation") hall.name = ramaHallName;
      const cell = building.rooms.find(room => room.id === "f0-isolated");
      if (cell?.name === "Local isolé") cell.name = "Foyer isolé";
    }
    for (const item of [scenario, building, ...building.rooms, ...building.openings])
      item.name = normalizeBasementLabel(item.name);
    if (scenario.objective !== undefined)
      scenario.objective = normalizeBasementLabel(scenario.objective, MAX_SCENARIO_OBJECTIVE_LENGTH);
    return withFansOff(scenario);
  }

  function restoreResidentialLayout(scenario) {
    const reference = residentialPlans[scenario.residentialPlan];
    const preset = presetById(scenario.residentialPlan);
    const { rooms, openings } = scenario.building;
    const usesArchivedLevels = reference.archiveTitle && rooms.some(room =>
      !reference.floors.some(level => level.floor === R(room)),
    );
    scenario.name = scenario.building.name = usesArchivedLevels
      ? numberedScenarioTitle(preset.number, reference.archiveTitle) : preset.title;
    if (scenario.planSource && typeof scenario.planSource === "object") {
      scenario.planSource.reference = reference.source;
      delete scenario.planSource.url;
    }
    const assumptions = scenario.planSource?.assumptions;
    if (Array.isArray(assumptions)) {
      const previous = assumptions.findIndex(note => typeof note === "string" &&
        (note.startsWith("Hauteurs libres estimées à 2,40 m au parking") ||
          note.startsWith("Les altitudes proviennent des plans et de la coupe AA. Les hauteurs libres sont estimées")));
      if (previous >= 0) assumptions[previous] = reference.assumptions[1];
    }
    if (scenario.residentialPlan === "levels") {
      // The basements were called S1 and S2 up to v0.39.0. Names are updated with the other labels.
      if (Array.isArray(assumptions)) scenario.planSource.assumptions = assumptions.map(note =>
        typeof note === "string" ? note.replace(/\bS([12])\b/g, "R-$1") : note);
    }
    if (scenario.residentialPlan === "moliere") {
      // Older exports still contain the two bay markings across the vehicle lift.
      for (const room of rooms) {
        const blocked = room.id === "f-1-parking" ? 7 : room.id === "f-2-parking" ? 17 : null;
        if (blocked && Array.isArray(room.bays)) room.bays = room.bays.filter(bay => bay.number !== blocked);
      }
    }
    if (scenario.residentialPlan === "ferrajo") {
      addFerrajoRoofVent(scenario);
      const definitions = reference.floors.find(level => level.floor === -1).plan.openings;
      const garage = openings.find(opening => opening.id === ferrajoGarageId);
      if (garage?.kind === "ramp") {
        garage.name = definitions.find(opening => opening.key === "parking-ramp").name;
        garage.kind = "door";
        garage.sliding = true;
      }
      if (garage) delete garage.smokeStop;
      const exterior = openings.find(opening => opening.id === planId(-1, "", "opening-ramp-out"));
      if (exterior?.kind === "ramp" && (exterior.a === null || exterior.b === null)) {
        exterior.name = definitions.find(opening => opening.key === "ramp-out").name;
        exterior.permanentlyOpen = true;
        exterior.fraction = 1;
      }
    }
    for (const item of [...rooms, ...openings]) {
      item.name = item.name.replace(/^Lot \d+ · /, "")
        .replace(/\bCave (?:lot )?\d+$/, "Cave")
        .replace(/\bPorte cave \d+$/, "Porte de cave")
        .replace(/^(?:Entrée|Porte) du lot \d+$/, "Porte palière")
        .replace(/^Accès à la cave \d+$/, "Accès à la cave");
    }
    if (rooms.some(room => room.role === "cellar-corridor") || openings.some(opening => opening.kind === "partition")) return;
    const corridorIds = new Set(reference.floors.flatMap(({floor, group, plan}) =>
      plan.rooms.filter(room => room.role === "cellar-corridor").map(room => planId(floor, group, room.key)),
    ));
    for (const room of rooms)
      if (room.role === "room" && corridorIds.has(room.id)) room.role = "cellar-corridor";
    addCellarPartitions(scenario);
    if (Array.isArray(assumptions) && !assumptions.includes(cellarPartitionNote)) assumptions.push(cellarPartitionNote);
  }
  function Fb() {
    try {
      let t =
        localStorage.getItem(I1) ?? localStorage.getItem("aeris-scenario-v1");
      if (t) return loadScenarioForLibrary(t);
    } catch {}
    return Yi[0].create();
  }
  function F1(t, e, n = "application/json") {
    let l = URL.createObjectURL(new Blob([e], { type: n })),
      a = document.createElement("a");
    ((a.href = l),
      (a.download = t),
      a.click(),
      setTimeout(() => URL.revokeObjectURL(l), 5e3));
  }
  function ll({
    label: t,
    value: e,
    min: n,
    max: l,
    step: a = 1,
    unit: i = "",
    onChange: u,
    showCaption = true,
  }) {
    let o = String(a).split(".")[1]?.length ?? 0;
    return (0, d.jsxs)("label", {
      className: "range-field",
      children: [
        showCaption && (0, d.jsxs)("span", {
          children: [
            t,
            (0, d.jsxs)("strong", {
              children: [yt(e, o), " ", (0, d.jsx)("small", { children: i })],
            }),
          ],
        }),
        (0, d.jsx)("input", {
          "aria-label": t,
          type: "range",
          min: n,
          max: l,
          step: a,
          value: e,
          onChange: (f) => u(Number(f.target.value)),
        }),
      ],
    });
  }
  function Vi({ label, value, min, max, step = 1, unit, onChange, decimalComma = false }) {
    const displayValue = decimalComma ? String(value).replace(".", ",") : String(value);
    const [draft, setDraft] = (0, tt.useState)(displayValue);
    const readNumber = text => {
      const input = text.trim();
      if (!input) return;
      const number = Number(decimalComma ? input.replace(",", ".") : input);
      if (Number.isFinite(number) && number >= min && number <= max) return number;
    };
    const invalid = decimalComma && draft.trim() !== "" && readNumber(draft) === undefined;
    (0, tt.useEffect)(() => {
      setDraft(previous => decimalComma && readNumber(previous) === value ? previous : displayValue);
    }, [value, displayValue, decimalComma]);
    return (0, d.jsxs)("label", {
      className: "number-field",
      children: [
        (0, d.jsx)("span", { children: label }),
        (0, d.jsxs)("div", {
          children: [
            (0, d.jsx)("input", {
              "aria-label": label,
              "aria-invalid": invalid || undefined,
              type: decimalComma ? "text" : "number",
              inputMode: decimalComma ? "decimal" : undefined,
              value: draft,
              ...(!decimalComma && { min, max, step }),
              onChange: event => {
                const input = event.target.value;
                setDraft(input);
                const number = readNumber(input);
                if (number !== undefined) onChange(number);
              },
              onBlur: () => setDraft(displayValue),
              onKeyDown: event => {
                if (event.key === "Enter") event.currentTarget.blur();
              },
            }),
            unit && (0, d.jsx)("small", { children: unit }),
          ],
        }),
      ],
    });
  }
  function W1({ checked: t, onChange: e, label: n }) {
    return (0, d.jsx)("button", {
      className: `switch ${t ? "on" : ""}`,
      role: "switch",
      "aria-checked": t,
      "aria-label": n,
      onClick: e,
      children: (0, d.jsx)("span", {}),
    });
  }

  function EquipmentActions({ active, toggleLabel, onToggle, removeLabel, onRemove }) {
    return (0, d.jsxs)("div", {
      className: "equipment-actions",
      children: [
        onToggle && (0, d.jsx)(W1, { checked: active, label: toggleLabel, onChange: onToggle }),
        (0, d.jsx)("button", {
          type: "button",
          className: "equipment-delete",
          "aria-label": removeLabel,
          title: removeLabel,
          onClick: onRemove,
          children: (0, d.jsx)(G, { name: "trash", size: 17 }),
        }),
      ],
    });
  }

  function DetectorAlarmChannel({ channel, settings, onApply }) {
    const isOxygen = channel.key === "o2";
    const format = value => value === undefined ? "" : String(value).replace(".", ",");
    const [a1Draft, setA1Draft] = (0, tt.useState)(() => format(settings.a1));
    const [a2Draft, setA2Draft] = (0, tt.useState)(() => format(settings.a2));
    const [direction, setDirection] = (0, tt.useState)(settings.direction ?? "low");
    const [error, setError] = (0, tt.useState)("");
    (0, tt.useEffect)(() => {
      setA1Draft(format(settings.a1));
      setA2Draft(format(settings.a2));
      setDirection(settings.direction ?? "low");
      setError("");
    }, [settings.a1, settings.a2, settings.direction]);
    const field = (label, draft, setDraft) => (0, d.jsxs)("label", {
      className: "number-field",
      children: [
        (0, d.jsx)("span", { children: label }),
        (0, d.jsxs)("div", {
          children: [
            (0, d.jsx)("input", {
              "aria-label": `${label} ${channel.label}`,
              type: "text",
              inputMode: "decimal",
              value: draft,
              onChange: event => setDraft(event.target.value),
            }),
            (0, d.jsx)("small", { children: channel.unit }),
          ],
        }),
      ],
    });
    const apply = event => {
      event.preventDefault();
      const parse = value => value.trim() === "" ? undefined : Number(value.trim().replace(",", "."));
      const a1 = parse(a1Draft);
      const a2 = parse(a2Draft);
      const max = isOxygen ? 100 : 1e6;
      if ([a1, a2].some(value => value !== undefined && (!Number.isFinite(value) || value < 0 || value > max))) {
        setError(`Saisis une valeur comprise entre 0 et ${yt(max)} ${channel.unit}.`);
        return;
      }
      if (!detectorThresholdOrderIsValid(channel.key, direction, a1, a2)) {
        setError(!isOxygen || direction === "high" ? "A2 doit être supérieur ou égal à A1."
          : direction === "split" ? "A1 doit être strictement inférieur à A2."
          : "A2 doit être inférieur ou égal à A1.");
        return;
      }
      const thresholds = isOxygen ? { direction } : {};
      if (a1 !== undefined) thresholds.a1 = a1;
      if (a2 !== undefined) thresholds.a2 = a2;
      onApply(thresholds);
      setError("");
    };
    return (0, d.jsxs)("details", {
      children: [
        (0, d.jsx)("summary", { children: `${channel.label} · ${channel.unit}` }),
        (0, d.jsxs)("form", {
          onSubmit: apply,
          children: [
            isOxygen && (0, d.jsxs)("label", {
              className: "model-field",
              children: [
                "Sens de l’alarme",
                (0, d.jsxs)("select", {
                  value: direction,
                  onChange: event => setDirection(event.target.value),
                  children: [
                    (0, d.jsx)("option", { value: "split", children: "A1 en baisse, A2 en hausse" }),
                    (0, d.jsx)("option", { value: "low", children: "Appauvrissement" }),
                    (0, d.jsx)("option", { value: "high", children: "Enrichissement" }),
                  ],
                }),
              ],
            }),
            field("A1", a1Draft, setA1Draft),
            field("A2", a2Draft, setA2Draft),
            error && (0, d.jsx)("p", { className: "info-card", role: "alert", children: error }),
            (0, d.jsx)("button", {
              type: "submit",
              className: "button",
              "aria-label": `Appliquer les seuils ${channel.label}`,
              children: "Appliquer",
            }),
          ],
        }),
      ],
    });
  }

  function DetectorInspector({ detector, scenario, onApply, onRemove }) {
    const room = jt(scenario, detector.position, R(detector));
    return (0, d.jsxs)(d.Fragment, {
      children: [
        (0, d.jsxs)("div", {
          className: "element-title",
          children: [
            (0, d.jsx)("span", {
              className: "element-icon teal",
              children: (0, d.jsx)(G, { name: "detector", size: 23 }),
            }),
            (0, d.jsxs)("div", {
              children: [
                (0, d.jsx)("h2", { children: "Multigaz" }),
                (0, d.jsx)("span", {
                  children: [room?.name, planFloorLabel(scenario, R(detector))].filter(Boolean).join(" · "),
                }),
              ],
            }),
            (0, d.jsx)(EquipmentActions, {
              removeLabel: "Supprimer ce détecteur multigaz",
              onRemove,
            }),
          ],
        }),
        (0, d.jsx)("p", {
          className: "inspector-hint",
          children: "Le CO et l’O₂ sont estimés dans le volume du détecteur. Le profil d’émissions de CO est indiqué dans l’inspecteur de chaque foyer. Les voies H₂S et Ex affichent un tiret.",
        }),
        (0, d.jsxs)("section", {
          className: "parameter-group detector-alarm-settings",
          children: [
            (0, d.jsx)("h3", { children: "ALARMES A1 ET A2" }),
            (0, d.jsx)("p", {
              className: "inspector-hint",
              children: "Règle les seuils d’exercice par gaz. Un champ vide laisse le seuil désactivé.",
            }),
            ...DETECTOR_CHANNELS.map(channel => (0, d.jsx)(DetectorAlarmChannel, {
              channel,
              settings: detectorAlarmSettings(detector, channel.key),
              onApply: settings => onApply(channel.key, settings),
            }, channel.key)),
            (0, d.jsx)("p", {
              className: "inspector-hint",
              children: `Le repère pédagogique de réintégration utilise un CO inférieur à ${CO_RESIDENT_CRITERION_PPM} ppm. Une réintégration réelle dépend de l’ensemble des contrôles.`,
            }),
          ],
        }),
      ],
    });
  }

  function DuctControls({ fan, scenario, onTool, onEdit }) {
    const duct = fan.duct;
    const adapter = Qs(fan);
    const joints = duct?.joints ?? [];
    return (0, d.jsxs)("div", {
      className: "duct-controls",
      children: [
        (0, d.jsx)("button", {
          className: "button",
          onClick: () => onTool("duct"),
          children: duct ? "Ajouter une manche" : "Raccorder une manche",
        }),
        duct && (0, d.jsxs)(d.Fragment, {
          children: [
            (0, d.jsx)("p", {
              children: `${joints.length + 1} ${joints.length ? "manches" : "manche"} · ${yt(joints.reduce((total, sleeve) => total + sleeve.length, duct.length), 1)} m au total · Sortie ${jt(scenario, duct.outlet, duct.floor) ? "" : "extérieure · "}${planFloorLabel(scenario, duct.floor)}`,
            }),
            (0, d.jsxs)("label", {
              className: "number-field",
              children: [
                (0, d.jsx)("span", { children: "Diamètre de gaine" }),
                (0, d.jsx)("div", {
                  children: (0, d.jsx)("input", {
                    "aria-label": "Diamètre de gaine",
                    readOnly: true,
                    value: adapter ? `${Math.round(adapter.diameter * 1e3)} mm` : "À confirmer",
                  }),
                }),
              ],
            }),
            (0, d.jsx)("p", {
              className: "duct-reference",
              children: adapter
                ? `${adapter.source} · ${adapter.accessory}. ${adapter.note}`
                : "En attente d’une référence constructeur pour calculer le débit de la gaine.",
            }),
            (0, d.jsx)(Vi, {
              label: "Longueur de la dernière manche", value: duct.length, min: 0.1, max: 200,
              step: 1, unit: "m", onChange: length => onEdit(selected => { selected.duct.length = length; }),
            }),
            (0, d.jsxs)("div", {
              className: "duct-actions",
              children: [
                (0, d.jsx)("button", {
                  className: "text-button",
                  onClick: () => onTool("duct-move"),
                  children: "Déplacer la sortie",
                }),
                joints.length > 0 && (0, d.jsx)("button", {
                  className: "text-button",
                  onClick: () => onEdit(selected => {
                    removeSleeve(selected, joints.length);
                  }),
                  children: "Retirer la dernière manche",
                }),
                (0, d.jsx)("button", {
                  className: "text-button",
                  onClick: () => {
                    onEdit(selected => { delete selected.duct; });
                    onTool("select");
                  },
                  children: "Retirer la gaine",
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }

  function ThermalDemonstration({
    pause, stages, style, label,
  }) {
    const [stage, setStage] = (0, tt.useState)(null);
    return stage === null
      ? (0, d.jsx)("button", {
          className: "button thermal-demo-start",
          onClick: () => {
            pause();
            setStage(0);
          },
          children: "Voir la chronologie de l’essai",
        })
      : (0, d.jsxs)("section", {
          className: "thermal-demo",
          "aria-label": label,
          children: [
            (0, d.jsx)("h4", { children: "Démonstration du formateur" }),
            (0, d.jsx)("p", {
              children: "Relecture pédagogique de l’essai. Les étapes laissent les mesures du simulateur intactes.",
            }),
            (0, d.jsxs)("div", {
              className: `thermal-demo-room thermal-demo-stage-${stage} ${style}`,
              "aria-hidden": true,
              children: [
                (0, d.jsx)("div", { className: "thermal-demo-layer" }),
                (0, d.jsx)("div", { className: "thermal-demo-radiation" }),
                (0, d.jsx)("div", { className: "thermal-demo-fire" }),
              ],
            }),
            (0, d.jsxs)("div", {
              "aria-live": "polite",
              children: [
                (0, d.jsx)("strong", { children: stages[stage].title }),
                (0, d.jsx)("p", { children: stages[stage].description }),
              ],
            }),
            (0, d.jsxs)("div", {
              className: "thermal-demo-actions",
              children: [
                (0, d.jsx)("button", {
                  className: "text-button",
                  onClick: () => setStage(stage === 0 ? null : stage - 1),
                  children: stage === 0 ? "Fermer" : "Étape précédente",
                }),
                (0, d.jsx)("button", {
                  className: "button",
                  onClick: () => setStage(stage === stages.length - 1 ? null : stage + 1),
                  children: stage === stages.length - 1 ? "Terminer" : "Étape suivante",
                }),
              ],
            }),
          ],
        });
  }

  function ramaFireName(fire) {
    return inRamaCell(fire) ? "Foyer isolé" : fire.rama?.closed ? "Foyer fermé" : "Foyer ouvert";
  }

  function palletLabel(count) {
    return count+" palette"+(count>1?"s":"")+" EURO";
  }

  function VehicleFireData({fire,reading}) {
    const {powerKW,peakSeconds,fuelMJ,sootGPerMJ,coGPerMJ}=vehicleOf(fire);
    return el("section",{className:"parameter-group"},
      el("h3",null,"FEU DE VÉHICULE"),
      el("div",{className:"room-data"},...[
        ["Phase",reading?.phase ?? "En attente"],
        ["Puissance maximale à l’air libre",yt(powerKW)+" kW"],
        ["Maximum atteint vers",yt(peakSeconds/60)+" min"],
        ["Énergie totale",yt(fuelMJ)+" MJ"],
        ["Suie",yt(sootGPerMJ,1)+" g/MJ"],
        ["CO à l’air libre",yt(coGPerMJ,1)+" g/MJ"],
      ].map(([label,value])=>el("div",{key:label},el("span",null,label),el("b",null,value)))),
      el("p",{className:"inspector-hint"},
        "Moyennes d’essais publiés sur des voitures. Un véhicule réel peut s’en écarter nettement."));
  }

  function UpholsteryFireData({fire,environment}) {
    return el("section",{className:"parameter-group"},
      el("h3",null,"MOBILIER REMBOURRÉ"),
      el("div",{className:"room-data"},...[
        ["Suie",yt(upholstery.sootGPerMJ,1)+" g/MJ"],
        ["CO à l’air libre",yt(upholstery.coGPerMJ,1)+" g/MJ"],
        ["Extinction sous",yt(extinctionOxygen(environment,fire),1)+" % d’O₂"],
      ].map(([label,value])=>el("div",{key:label},el("span",null,label),el("b",null,value)))),
      el("p",{className:"inspector-hint"},
        "Valeurs publiées pour des canapés et des fauteuils. Un meuble réel peut s’en écarter nettement."));
  }

  function RamaFuelSettings({fire,edit,reading}) {
    const wood=usesPallets(fire);
    const count=fire.rama.pallets ?? defaultRamaFire().pallets;
    const load=palletLoad(count);
    const remaining=reading?.fuelRemainingPct ?? 100;
    return el("div",{className:"rama-fuel"},
      el("div",{className:"binary-buttons",role:"group","aria-label":"Combustible"},
        ...[true,false].map(pallets=>el("button",{key:String(pallets),type:"button",
          className:wood===pallets?"active":"","aria-pressed":wood===pallets,
          onClick:()=>edit({manual:!pallets,pallets:count})},pallets?"Palette EURO":"Manuel"))),
      wood && el("div",{className:"pallet-control"},
        el("button",{type:"button","aria-label":"Retirer une palette",disabled:count<=1,
          onClick:()=>edit({pallets:count-1})},"−"),
        el("output",null,el("strong",null,palletLabel(count)),
          el("span",null,count+" × "+euroPallet.massKg+" kg · "+load.massKg+" kg")),
        el("button",{type:"button","aria-label":"Ajouter une palette",disabled:count>=maxPallets,
          onClick:()=>edit({pallets:count+1})},"+")),
      wood && el("div",{className:"pallet-data"},
        reading?.phase && el("div",null,"Phase théorique",el("b",null,reading.phase)),
        reading?.phase && el("div",null,"Puissance effective",el("b",null,yt(reading.powerKW,1)+" kW")),
        el("div",null,"Énergie théorique",el("b",null,yt(load.theoreticalMJ)+" MJ")),
        el("div",null,"Réserve initiale",el("b",null,yt(load.usableMJ,1)+" MJ")),
        el("div",null,"Combustible restant",el("b",null,yt(remaining,1)+" %")),
        el("progress",{value:remaining,max:100,"aria-label":"Combustible restant"}),
        el("span",null,"Après déduction de 5,9 % de résidus. Estimation sur bois non calibrée au RAMA.")));
  }

  function RamaFireSettings({fire,edit,door,toggleDoor,reading}) {
    const profile=fire.rama;
    return el("section",{className:"parameter-group"},
      el("h3",null,"FOYER DU RAMA"),
      door && inRamaCell(fire) && el("button",{className:"rama-door",type:"button",onClick:toggleDoor},
        door.fraction>0?"Fermer la porte du foyer isolé":"Ouvrir la porte du foyer isolé"),
      profile.closed===undefined && el(RamaFuelSettings,{fire,edit,reading}),
      profile.closed!==undefined && el("div",{className:"binary-buttons"},...[false,true].map(closed=>
        el("button",{key:String(closed),className:closed===profile.closed?"active":"",
          "aria-pressed":closed===profile.closed,onClick:()=>edit({closed})},closed?"Fermé":"Ouvert"))),
      el(Vi,{label:"Chaleur transmise à l’air du local",value:profile.heatPct,
        min:0,max:100,unit:"%",onChange:heatPct=>edit({heatPct})}),
      profile.closed && el(Vi,{label:"Fumées et CO rejetés dans le local",value:profile.releasePct,
        min:0,max:100,unit:"%",onChange:releasePct=>edit({releasePct})}),
      el("p",{className:"inspector-hint"},inRamaCell(fire)
        ? "Les fumées et le CO s’accumulent dans le compartiment. La porte s’ouvre vers le caisson nord et permet les échanges d’air et de fumées."
        : profile.closed
        ? "Hypothèse d’exercice · le reste des fumées et du CO est évacué directement dehors. L’air de combustion vient du local. Le tirage du conduit n’est pas calculé."
        : "Les fumées et le CO sont rejetés dans le local. La puissance et le débit de fumée sont des valeurs d’exercice."));
  }

  function RamaFireSummary({scenario,snapshot,onPick}) {
    const fires=scenario.fires.filter(f=>f.rama);
    if(!fires.length)return null;
    const total=key=>fires.reduce((sum,f)=>sum+snapshot.combustion.fires[f.id][key],0);
    return el("details",{className:"rama-readings"},
      el("summary",null,"Foyers du RAMA"),
      el("p",null,"Apports à l’air des locaux · valeurs d’exercice. Sélectionne un foyer pour modifier ses réglages."),
      ...fires.map(fire=>{
        const reading=snapshot.combustion.fires[fire.id];
        return el("button",{type:"button",key:fire.id,onClick:()=>onPick(fire)},
          el("strong",{className:inRamaCell(fire)?"rama-green":"rama-blue"},ramaFireName(fire)+" · "+Xt(R(fire))),
          el("span",null,(fire.active?"Activé":"Éteint")+(usesPallets(fire)?" · "+palletLabel(fire.rama.pallets):"")),
          el("span",null,yt(reading.roomHeatKW,1)+" kW · "+yt(reading.roomSmokeGPS,3)+" g/s"),
          el("span",null,"Fumée · "+smokeConcentrationLabel(snapshot.rooms[fire.roomId].concentration)),
          el("span",null,"CO du volume · "+yt(snapshot.rooms[fire.roomId].coPPM,1)+" ppm"),
          el("span",null,"Couche haute · "+yt(snapshot.rooms[fire.roomId].thermal.upperC,1)+" °C"));
      }),
      el("p",null,"Total · "+yt(total("roomHeatKW"),1)+" kW · "+yt(total("roomSmokeGPS"),3)+" g/s"));
  }

  function ThermalInspector({ reading, flashoverIndicator }) {
    const thermal = reading.thermal;
    const measures = [
      ["Température moyenne du local", `${yt(reading.temperatureC, 1)} °C`],
      ["Température de la couche haute", `${yt(thermal.upperC, 1)} °C`],
      ["Température de la couche basse", `${yt(thermal.lowerC, 1)} °C`],
      ["Flux radiatif net estimé au sol", `${yt(thermal.floorFluxKWm2, 1)} kW/m²`],
    ];
    return (0, d.jsxs)("section", {
      className: "parameter-group thermal-inspector",
      children: [
        (0, d.jsx)("h3", { children: "COMPORTEMENT THERMIQUE" }),
        (0, d.jsx)("div", {
          className: "room-data",
          children: measures.map(([label, value]) =>
            (0, d.jsxs)("div", {
              children: [
                (0, d.jsx)("span", { children: label }),
                (0, d.jsx)("b", { children: value }),
              ],
            }, label),
          ),
        }),
        flashoverIndicator && (0, d.jsx)("p", {
          className: thermal.flashoverIndicatorsReached
            ? "thermal-status is-reached"
            : "thermal-status",
          role: "status",
          children: thermal.flashoverIndicatorsReached
            ? "Conditions compatibles avec un embrasement généralisé selon les repères du modèle."
            : "Repères d’embrasement généralisé non atteints.",
        }),
        flashoverIndicator && (0, d.jsx)("p", {
          className: "inspector-hint",
          children: `Repères indicatifs : couche haute ≥ ${FLASHOVER_UPPER_C} °C et flux au sol ≥ ${FLASHOVER_FLOOR_KW_M2} kW/m².`,
        }),
      ],
    });
  }

  const TIMELINE_HISTORY_LIMIT = 1200;

  function timelineFrame(scenario, snapshot) {
    const power = new Map();
    for (const fire of scenario.fires) {
      if (!fire.active) continue;
      const effectiveKW = snapshot.combustion.fires[fire.id]?.powerKW ?? 0;
      power.set(fire.roomId, (power.get(fire.roomId) ?? 0) + effectiveKW);
    }
    const rooms = Object.fromEntries(Object.entries(snapshot.rooms).map(([id, room]) => [id, {
      power: power.get(id) ?? 0,
      temperature: room.thermal.upperC,
      meanTemperature: room.temperatureC,
      oxygen: room.oxygenVolumePercent,
      co: room.coPPM,
      smoke: room.concentration * 1000,
    }]));
    return { time: snapshot.time, rooms };
  }

  function timelineActions(before, after, time) {
    const actions = [];
    const openings = new Map(before.building.openings.map(opening => [opening.id, opening.fraction]));
    for (const opening of after.building.openings) {
      if (!openings.has(opening.id) || openings.get(opening.id) === opening.fraction) continue;
      const label = opening.fraction === 0 ? "fermé" : opening.fraction === 1 ? "ouvert" : `${yt(opening.fraction * 100)} %`;
      actions.push({ time, id: opening.id, label: `${opening.name} · ${label}` });
    }
    const stops = new Map(before.building.openings.map(opening => [opening.id, opening.smokeStop]));
    for (const opening of after.building.openings) {
      if ((stops.get(opening.id) === undefined) === (opening.smokeStop === undefined)) continue;
      actions.push({ time, id: opening.id,
        label: `${opening.name} · stop-fumée ${opening.smokeStop === undefined ? "retiré" : "posé"}` });
    }
    for (const [kind, name] of [["fires", "Foyer"], ["fans", "Ventilateur"]]) {
      const previous = new Map(before[kind].map(item => [item.id, item.active]));
      for (const [index, item] of after[kind].entries()) {
        if (previous.get(item.id) === item.active || (!previous.has(item.id) && !item.active)) continue;
        actions.push({ time, id: item.id, label: `${name} ${index + 1} · ${item.active ? "activé" : "arrêté"}` });
      }
    }
    return actions;
  }

  const TIMELINE_MEASURES = [
    { key: "power", label: "Puissance effective", unit: "kW" },
    { key: "temperature", label: "Température de la couche haute", unit: "°C" },
    { key: "oxygen", label: "Oxygène du volume", unit: "% vol." },
    { key: "co", label: "CO du volume", unit: "ppm" },
    { key: "smoke", label: "Fumée du volume", unit: SMOKE_CONCENTRATION_UNIT },
  ];

  function SimulationTimeline({ history, scenario, snapshot, ...selection }) {
    const [open, setOpen] = (0, tt.useState)(false);
    return (0, d.jsxs)("details", {
      className: "parameter-group exercise-timeline",
      onToggle: event => setOpen(event.currentTarget.open),
      children: [
        (0, d.jsx)("summary", { children: "Chronologie des mesures" }),
        open && (0, d.jsx)(TimelineMeasures, {
          ...selection, history, live: timelineFrame(scenario, snapshot), rooms: scenario.building.rooms,
          thermalStudy: scenario.thermalStudy,
        }),
      ],
    });
  }

  function TimelineMeasures({ history, live, rooms, roomId, selectRoom, thermalStudy }) {
    const [readTime, setReadTime] = (0, tt.useState)(null);
    (0, tt.useEffect)(() => setReadTime(null), [history.revision]);
    const recorded = history.frames;
    const last = recorded[recorded.length - 1];
    const frames = last?.time === live.time ? [...recorded.slice(0, -1), live] : [...recorded, live];
    const start = frames[0].time;
    const end = live.time;
    const requested = readTime === null ? end : Li(readTime, start, end);
    const nextIndex = frames.findIndex(frame => frame.time > requested);
    const index = nextIndex === -1 ? frames.length - 1 : nextIndex - 1;
    const selected = frames[index];
    const x = time => 32 + 206 * (time - start) / Math.max(0.1, end - start);
    const actions = history.actions.filter(action => action.time >= start && action.time <= end);
    const recent = actions.filter(action => action.time <= selected.time).slice(-3);
    const readAt = event => {
      const box = event.currentTarget.getBoundingClientRect();
      const time = start + ((event.clientX - box.left) * 240 / box.width - 32) * (end - start) / 206;
      setReadTime(time >= end ? null : Math.max(start, time));
    };
    return (0, d.jsxs)(d.Fragment, {
      children: [
        rooms.length > 1 && (0, d.jsxs)("label", {
          className: "model-field",
          children: ["Volume suivi", (0, d.jsx)("select", {
            value: roomId,
            onChange: event => selectRoom(event.target.value),
            children: rooms.map(room => (0, d.jsx)("option", { value: room.id, children: room.name }, room.id)),
          })],
        }),
        (0, d.jsxs)("div", {
          className: "exercise-timeline-cursor",
          children: [
            (0, d.jsx)("strong", { children: Bo(selected.time) }),
            (0, d.jsx)("input", {
              type: "range", min: 0, max: frames.length - 1, step: 1, value: index,
              disabled: frames.length === 1,
              "aria-label": "Temps de la chronologie",
              "aria-valuetext": Bo(selected.time),
              onChange: event => {
                const point = Number(event.target.value);
                setReadTime(point === frames.length - 1 ? null : frames[point].time);
              },
            }),
            (0, d.jsx)("button", {
              type: "button", className: "button", disabled: readTime === null,
              onClick: () => setReadTime(null), children: "Direct",
            }),
          ],
        }),
        ...TIMELINE_MEASURES.map(({ key, label, unit }) => {
          const useMeanTemperature = key === "temperature" && !thermalStudy;
          const measure = useMeanTemperature ? "meanTemperature" : key;
          const title = useMeanTemperature ? "Température moyenne du volume" : label;
          const samples = frames.map(frame => frame.rooms[roomId][measure]);
          const actualMax = Math.max(1, ...samples);
          // Keep the temperature detail readable while it is far below the flashover reference.
          const threshold = thermalStudy === "flashover-m12" && key === "temperature" && actualMax >= FLASHOVER_UPPER_C / 2
            ? FLASHOVER_UPPER_C : undefined;
          const upper = Math.max(actualMax, threshold ?? 0, key === "oxygen" ? 21 : 0);
          const lower = Math.min(0, ...samples);
          const y = value => 43 - 39 * (value - lower) / (upper - lower);
          const path = samples.map((value, point) => `${x(frames[point].time)},${y(value)}`).join(" ");
          return (0, d.jsxs)("div", {
            className: `exercise-timeline-measure measure-${key}`,
            children: [
              (0, d.jsxs)("div", {
                className: "exercise-timeline-reading",
                children: [
                  (0, d.jsx)("span", { children: title }),
                  (0, d.jsx)("b", { children: `${yt(samples[index], 1)} ${unit}` }),
                ],
              }),
              (0, d.jsxs)("svg", {
                viewBox: "0 0 240 46", role: "img", "aria-label": `Évolution · ${title}`,
                onPointerDown: event => {
                  if (event.button !== 0) return;
                  event.currentTarget.setPointerCapture(event.pointerId);
                  readAt(event);
                },
                onPointerMove: event => {
                  if (event.currentTarget.hasPointerCapture(event.pointerId)) readAt(event);
                },
                children: [
                  (0, d.jsx)("path", { className: "exercise-chart-grid", d: "M32 4H238M32 23.5H238M32 43H238" }),
                  (0, d.jsx)("text", { className: "exercise-chart-axis", x: 29, y: 8, children: yt(upper, upper < 100 ? 1 : 0) }),
                  (0, d.jsx)("text", { className: "exercise-chart-axis", x: 29, y: 44, children: yt(lower) }),
                  threshold !== undefined && (0, d.jsx)("line", {
                    className: "exercise-chart-threshold", x1: 32, x2: 238, y1: y(threshold), y2: y(threshold),
                    children: (0, d.jsx)("title", { children: `Repère de température ${threshold} °C` }),
                  }),
                  ...actions.map((action, i) => (0, d.jsx)("line", {
                    className: "exercise-chart-action", x1: x(action.time), x2: x(action.time), y1: 4, y2: 43,
                    children: (0, d.jsx)("title", { children: `${Bo(action.time)} · ${action.label}` }),
                  }, i)),
                  (0, d.jsx)("polyline", { className: "exercise-chart-curve", points: path }),
                  (0, d.jsx)("line", { className: "exercise-chart-cursor", x1: x(selected.time), x2: x(selected.time), y1: 4, y2: 43 }),
                  (0, d.jsx)("circle", { className: "exercise-chart-sample", cx: x(selected.time), cy: y(samples[index]), r: 2.5 }),
                ],
              }),
            ],
          }, key);
        }),
        (0, d.jsxs)("div", {
          className: "chart-axis",
          children: [(0, d.jsx)("span", { children: Bo(start) }), (0, d.jsx)("span", { children: Bo(end) })],
        }),
        recent.length > 0 && (0, d.jsx)("ul", {
          className: "exercise-timeline-actions", "aria-label": "Actions récentes à ce temps",
          children: recent.map((action, i) => (0, d.jsxs)("li", {
            children: [(0, d.jsx)("span", { children: Bo(action.time) }), action.label],
          }, i)),
        }),
      ],
    });
  }

  function ThermalStudyInspector({ study, backdraft, pause }) {
    return (0, d.jsxs)("section", {
      className: "parameter-group thermal-study",
      "aria-label": "Essai de référence",
      children: [
        (0, d.jsx)("h3", { children: "ESSAI DE RÉFÉRENCE" }),
        (0, d.jsx)("h2", { children: study.name }),
        (0, d.jsx)("p", { children: study.observation }),
        (0, d.jsx)("p", { children: study.model }),
        (0, d.jsxs)("p", {
          children: [
            (0, d.jsx)("a", {
              href: study.url,
              target: "_blank",
              rel: "noopener noreferrer",
              children: study.reference,
            }),
            study.geometrySource && (0, d.jsx)("a", {
              href: study.geometrySource,
              target: "_blank",
              rel: "noopener noreferrer",
              children: "Géométrie de l’ouverture · cas FDS",
            }),
          ],
        }),
        (0, d.jsx)(ThermalDemonstration, {
          pause,
          stages: study.stages,
          style: backdraft ? "thermal-demo-backdraft" : "",
          label: backdraft ? "Chronologie de l’essai backdraft" : "Chronologie de l’essai flashover",
        }),
      ],
    });
  }

  const blindRoomGuide = {
    objectives: ["Observer la fumée qui entre dans le parking par la porte du local borgne.", "Comparer la propagation avant et après la pose du stop-fumée, porte de garage fermée."],
    watch: "Le stop-fumée bloque le passage vers le parking. La fumée déjà présente dans le parking reste à évacuer.",
  };
  const exerciseGuides = {
    rama:{
      description:"Centre de formation RAMA · Les deux foyers sont au RDC. Le carré bleu indique le foyer ouvert du caisson sud. Le carré vert désigne le foyer isolé, accolé au caisson nord. Deux escaliers intérieurs relient les trois niveaux.",
      objectives:["Repérer les accès, la galerie, les deux escaliers et la terrasse sur le plan et en vue 3D.",
        "Comparer les températures, la fumée et l’oxygène avant et après l’ouverture de la porte du foyer isolé vers le caisson nord."],
      watch:"La porte du foyer isolé est fermée au départ. La taille du compartiment vert, certains ouvrants et la prolongation nord sont estimés. Les puissances et les rejets sont des valeurs d’exercice. Le modèle ne prédit pas le comportement du caisson réel.",
    },
    apartment: {
      description: "Appartement de plain-pied avec un séjour, une cuisine, deux chambres et une salle d’eau reliés par un couloir.",
      prepare: "Repérer les pièces, la porte d’entrée et les fenêtres avant de placer un foyer.",
      objectives: ["Suivre les fumées de la chambre 1 vers le couloir.", "Comparer la fumée et le CO dans les deux volumes après un changement d’ouverture."],
      watch: "La fermeture de la porte de la chambre change les échanges avec le couloir et l’alimentation en air du foyer.",
    },
    "housing-true-false": {
      description: "Immeuble de trois niveaux, avec deux appartements par étage et une cage d’escalier cloisonnée.",
      prepare: "Repérer les portes qui séparent les appartements, les paliers et la cage.",
      objectives: ["Suivre les fumées de la chambre A vers le séjour et le hall.", "Comparer les échanges avec la cage selon l’état des portes."],
      watch: "Vérifier l’état des portes à chaque niveau avant de comparer les mesures prises dans la cage.",
    },
    "housing-true-true": {
      description: "Immeuble de trois niveaux, avec deux appartements par étage et une cage cloisonnée équipée d’un exutoire.",
      prepare: "Repérer la liaison entre le foyer choisi, la cage et l’exutoire en toiture.",
      objectives: ["Observer la propagation des fumées vers le palier et la cage.", "Comparer les débits avant et après la commande de l’exutoire au R+2."],
      watch: "Une porte fermée peut isoler un niveau même lorsque l’exutoire de la cage est ouvert.",
      situations: {
        [kitchenFireSituation]: {
          objectives: ["Suivre les fumées depuis la cuisine B jusqu’à la cage par le palier du R+1.", "Comparer les débits avant et après l’ouverture de l’exutoire au R+2."],
          watch: "La porte de la chambre A est fermée au R+1. Vérifier le chemin de l’air au RDC. Sans entrée d’air, le débit de l’exutoire peut rester nul malgré son ouverture.",
        },
        [failedVentSituation]: {
          objectives: ["Suivre les fumées depuis le canapé du séjour A au R+1.", "Commander l’exutoire au R+2 et vérifier son état et son débit dans l’inspecteur."],
          watch: "Au R+1, la porte du hall A vers le palier est ouverte et celle de l’appartement B est fermée. Vérifier le débit après la commande de l’exutoire.",
        },
      },
    },
    "housing-false-false": {
      description: "Immeuble de trois niveaux, avec deux appartements par étage et une cage d’escalier ouverte entre les niveaux.",
      prepare: "Repérer les passages continus de la cage et les portes des appartements.",
      objectives: ["Observer la propagation de la chambre A vers le séjour et le hall.", "Suivre la montée des fumées lorsqu’elles atteignent la cage ouverte."],
      watch: "Comparer les mêmes niveaux avant et après une action sur la porte d’un appartement.",
    },
    "housing-false-true": {
      description: "Immeuble de trois niveaux, avec une cage ouverte entre les étages et un exutoire en toiture.",
      prepare: "Identifier les cheminements entre les appartements, la cage ouverte et l’exutoire.",
      objectives: ["Suivre les fumées du foyer et l’effet du ventilateur.", "Comparer les niveaux de la cage lorsque l’exutoire passe de fermé à ouvert."],
      watch: "Le débit à l’exutoire et la concentration dans les appartements peuvent évoluer différemment.",
    },
    "parking-1-false": {
      description: "Parking à un niveau desservi par une rampe commune et deux cages. Un local borgne se trouve à droite, accessible près de la place P5.",
      prepare: "Repérer la rampe, les deux cages, les sauts-de-loup et l’accès du local borgne.",
      objectives: ["Suivre la propagation du foyer vers la cage A avec la porte du garage fermée.", "Comparer les mesures du parking, de la cage et du local borgne selon l’état des accès."],
      watch: "Les sauts-de-loup sont permanents. Un accès fermé change les communications avec la cage ou le local borgne.",
      situations: {
        "parking-1-false-blind": blindRoomGuide,
      },
    },
    "parking-3-false": {
      description: "Parking sur trois niveaux, reliés par une rampe en face de la porte du garage, entre les deux sauts-de-loup, et desservis par deux cages d’escalier. Au R-1, un local borgne se trouve à droite, accessible par l’angle nord-est du parking.",
      prepare: "Suivre en vue 3D les rampes et les liaisons des deux cages entre R-3 et R-1.",
      objectives: ["Observer la propagation depuis le R-3 dans la cage A ouverte aux trois niveaux.", "Comparer les mesures aux trois niveaux et contrôler les échanges avec la cage B."],
      watch: "Distinguer une hausse de fumée dans un autre niveau d’un changement de sens du débit. La réserve de combustible limite la durée du foyer.",
      situations: { "parking-3-false-blind": blindRoomGuide },
    },
    levels: {
      description: residentialPlans.levels.description,
      prepare: "Repérer les deux portes coupe-feu, les cages et les rampes sur les trois niveaux.",
      watch: "Les portes coupe-feu sont ouvertes au départ et se ferment à la main. Les autres portes et les deux exutoires sont fermés. Les prises des exutoires sont ouvertes aux sous-sols. Les deux ailes est et le parking ouest forment trois volumes à chaque sous-sol.",
      situations: Object.fromEntries(["conventional","electric"].map(key => [key, {
        objectives: [
          "Suivre les fumées et le CO depuis l’aile sud-est du R-2 vers le parking ouest, l’aile nord-est et la rampe vers le R-1.",
          "Comparer l’effet de la fermeture des portes coupe-feu et de l’ouverture de l’exutoire R-2.",
          "Fermer la porte coupe-feu sud du R-1 et vérifier que la fumée venue de la rampe ne gagne pas le reste du R-1.",
        ],
        watch: `Le feu grandit lentement. Sa puissance maximale est atteinte vers ${Math.round(vehicleFires[key].peakSeconds/60)} min, alors que la visibilité baisse bien avant. Portes coupe-feu fermées, l’exutoire R-2 ne tire pas faute d’arrivée d’air. La fumée peut monter au R-1 par la rampe, sans porte. La porte coupe-feu sud du R-1 se ferme à la main et la retient dans l’aile sud-est du R-1. Les portes coupe-feu sont ouvertes au départ.`,
      }])),
    },
    ferrajo: {
      description: residentialPlans.ferrajo.description,
      situations: {
        empty: {
          objectives: ["Localiser les deux cages et les buanderies au R-1.", "Préparer le cheminement des fumées en choisissant le foyer et les accès."],
          watch: "Les portes sont fermées. Les cloisons ajourées des caves laissent passer les fumées.",
        },
        laundry: {
          objectives: ["Suivre les fumées de la buanderie B vers la cage B.", "Comparer les concentrations dans les deux cages au RDC."],
          watch: "Au R-1, seule la porte de la buanderie B est ouverte. Les accès du parking aux deux cages sont fermés.",
        },
        p2: {
          objectives: ["Repérer le foyer sur la place P2 du parking commun.", "Suivre les fumées par le sas et la cage A jusqu’au R+2."],
          watch: "Seul l’accès du parking au sas et à la cage A est ouvert. La porte du garage et les accès aux caves sont fermés.",
        },
      },
    },
    moliere: {
      description: residentialPlans.moliere.description,
      situations: {
        empty: {
          objectives: ["Repérer les deux parkings, les caves et la cage.", "Choisir le foyer et les accès à ouvrir pour l’exercice."],
          watch: "Les portes sont fermées. Distinguer le monte-voitures et la cage d’escalier.",
        },
        stair: {
          objectives: ["Suivre les échanges entre le R-2 et la cage ouverte.", "Comparer les mesures des deux parkings pour distinguer la cage du monte-voitures."],
          watch: "Vérifier le niveau et la liaison sélectionnés avant de comparer les débits.",
        },
        ventilation: {
          objectives: ["Activer le ventilateur près du monte-voitures et suivre son effet.", "Comparer le R-2, le R-1 et le RDC avec les portes de gaine ouvertes."],
          watch: "L’ouverture simultanée des portes du monte-voitures est une hypothèse de l’exercice.",
        },
      },
    },
    "flashover-m12": {
      description: "Local d’essai ISO 9705 avec une ouverture et un brûleur nominal de 100 kW dans la situation de référence. L’étude se rapporte à l’essai M12.",
      prepare: "Repérer l’ouverture d’essai et le volume avant de créer un foyer ou de charger la situation de référence.",
      objectives: ["Suivre la température de la couche haute et le flux radiatif estimé au sol.", "Comparer les repères affichés par le moteur avec la chronologie observée à l’essai M12."],
      watch: "L’embrasement observé appartient à l’essai de référence. Les calculs d’ECASmoke utilisent un foyer simplifié.",
    },
    "backdraft-nist": {
      description: "Enceinte réduite à une ouverture inspirée des essais NIST sur l’inflammation après un apport d’air.",
      prepare: "Repérer le compartiment et son unique ouverture en préparant la comparaison entre confinement et apport d’air.",
      objectives: ["Suivre l’évolution de l’O₂, du CO et de la puissance dans l’enceinte fermée.", "Comparer les mesures avant et après l’ouverture, puis consulter la chronologie de l’essai."],
      watch: "La chronologie décrit une inflammation observée dans des essais NIST. Le moteur calcule les échanges d’air et les concentrations du volume.",
    },
  };

  function ExerciseGuide({ initial, snapshot }) {
    const preset = displayedPreset(initial);
    const guide = preset?.id==="rama" && !initial.building.rooms.some(room=>room.id==="f0-isolated")
      ? {description:"RAMA · Ancien plan d’exercice.",watch:"Les positions et les rejets sont ceux de la sauvegarde d’origine."}
      : exerciseGuides[preset?.id ?? initial.thermalStudy];
    const residential = initial.residentialPlan && residentialPlans[initial.residentialPlan];
    const situationGuide = guide?.situations?.[initial.situation] ?? guide;
    const hasFire = initial.fires.some(fire => fire.active);
    const description = guide?.description ?? initial.building.name;
    const objectives = hasFire || !guide?.prepare
      ? situationGuide?.objectives ?? [initial.objective || "Suivre la propagation des fumées dans les volumes.", "Comparer les mesures avant et après une modification."]
      : [guide.prepare, "Mémoriser les réglages de départ pour pouvoir reprendre l’exercice."];
    const watch = situationGuide?.watch ?? "Vérifier l’état des ouvrants, du foyer et des ventilateurs avant de comparer les résultats.";
    const temperature = `${yt(initial.environment.temperatureC, 1)} °C`;
    const guideFloor = floor => initial.residentialPlan==="ferrajo" ? Xt(floor) : planFloorLabel(initial,floor);
    const fireDescriptions = initial.fires.map(fire => {
      const room = initial.building.rooms.find(room => room.id === fire.roomId);
      const state = !fire.active ? " · désactivé" : fire.delay > 0 ? ` · départ à ${yt(fire.delay, 1)} s` : "";
      if(fire.rama) {
        const name=ramaFireName(fire)+(room.name===ramaFireName(fire)?"":" · "+room.name);
        const fuel=usesPallets(fire)?" · "+palletLabel(fire.rama.pallets):"";
        return name+" ("+planFloorLabel(initial,R(fire))+")"+(fire.active?" · "+yt(fire.powerKW)+" kW"+fuel:"")+state;
      }
      const bay=room.bays?.find(b=>fire.position.x>=b.x && fire.position.x<=b.x+b.width &&
        fire.position.y>=b.y && fire.position.y<=b.y+b.depth);
      return `${room.name}${bay?" · P"+bay.number:""}, ${guideFloor(R(fire))} · ${fire.vehicle ? vehicleOf(fire).name.toLowerCase()+", maximum" : "foyer nominal"} de ${yt(fire.powerKW)} kW${state}`;
    });
    const windows = initial.building.openings.filter(opening => opening.kind === "window" && opening.fraction > 0).length;
    const fans = initial.fans.filter(fan => fan.active).length;
    const accesses = initial.building.openings.filter(opening =>
      !isPermanentlyOpen(opening) && !["window","vertical"].includes(opening.kind) && opening.fraction > 0);
    const situation = situationLabel(initial);
    const smokeInShafts = residential && initial.building.rooms.filter(room =>
      ["stair", "shaft"].includes(room.role) && snapshot.rooms[room.id]?.concentration * 1000 >= 1).length;
    return (0, d.jsxs)("section", {
      className: "exercise-guide",
      children: [
        (0, d.jsxs)("details", {
          children: [
            (0, d.jsx)("summary", { children: "Fiche pédagogique" }),
            (0, d.jsx)("p", { children: description }),
            (0, d.jsx)("h3", { children: "Situation initiale" }),
            situation && (0, d.jsx)("p", { children: (0, d.jsx)("strong", { children: situation }) }),
            (0, d.jsx)("p", {
              children: `${fireDescriptions.join(" · ") || "Aucun foyer au départ"} · ${temperature}.`,
            }),
            (0, d.jsx)("p", {
              children: `${windows} fenêtre${windows > 1 ? "s ouvertes" : " ouverte"} · ${fans} ventilateur${fans > 1 ? "s actifs" : " actif"} · vent ${yt(initial.environment.windMPS, 1)} m/s.`,
            }),
            (0, d.jsx)("p", { children: "Accès ouverts ou entrouverts au départ" }),
            accesses.length ? (0, d.jsx)("ul", {
              children: accesses.map(opening => {
                const level = guideFloor(R(opening));
                const name = opening.name.endsWith(` · ${level}`) ? opening.name : `${opening.name} · ${level}`;
                return (0, d.jsx)("li", { children: `${name} · ${yt(opening.fraction * 100)} %` }, opening.id);
              }),
            }) : (0, d.jsx)("p", { children: "Aucun accès ouvert ou entrouvert." }),
            (0, d.jsx)("h3", { children: "Objectifs" }),
            (0, d.jsx)("ul", {
              children: objectives.map(objective => (0, d.jsx)("li", { children: objective }, objective)),
            }),
            (0, d.jsx)("h3", { children: "Points de vigilance" }),
            (0, d.jsx)("p", { children: watch }),
            residential && (0, d.jsx)("p", { className: "plan-reference", children: residential.source }),
          ],
        }),
        Boolean(residential) && snapshot.time > 0 && (0, d.jsx)("p", {
          className: smokeInShafts ? "residential-alert" : "residential-reading",
          role: "status",
          children: smokeInShafts
            ? `Fumée calculée dans ${smokeInShafts} volume(s) de cage ou de gaine. Voir la vue 3D.`
            : "Cages et gaines sous le repère d’affichage de 1 mg/m³.",
        }),
      ],
    });
  }

  function DetectorExerciseSummary({ history }) {
    if (!history.sessions.length) return null;
    return (0, d.jsxs)("details", {
      className: "parameter-group",
      children: [
        (0, d.jsx)("summary", { children: "Bilan CO · Multigaz" }),
        (0, d.jsx)("div", {
          className: "room-data",
          children: history.sessions.slice(-MAX_DETECTORS).map(session => {
            const segment = session.segments[session.segments.length - 1];
            const state = {
              indisponible: "Mesure indisponible",
              "déjà-sous-le-seuil": "Déjà sous 20 ppm",
              "seuil-non-atteint": "Critère CO à atteindre",
              "franchissement-indéterminé": "Franchissement indéterminé",
              "remontée-au-seuil": "Remontée à 20 ppm ou plus",
              "seuil-atteint": "Critère CO atteint",
            }[detectorSegmentStatus(segment)];
            const timing = segment.firstCrossing ? ` · ${yt(segment.firstCrossing.elapsedS, 1)} s` : "";
            return (0, d.jsxs)("div", {
              children: [
                (0, d.jsx)("span", { children: `${session.detectorId.replace(/^detector-/, "D")} · ${segment.roomName ?? Xt(segment.floor)}` }),
                (0, d.jsx)("b", { children: state + timing }),
              ],
            }, session.exerciseId);
          }),
        }),
      ],
    });
  }

  function PanelHeading({ side, title, panelName, collapsed, onToggle }) {
    const label = `${collapsed ? "Déplier" : "Replier"} ${panelName}`;
    const pointsLeft = side === "left" ? !collapsed : collapsed;
    return (0, d.jsxs)("div", {
      className: side === "left" ? "sidebar-heading" : "inspector-heading",
      children: [
        !collapsed && (0, d.jsx)("span", { children: title }),
        (0, d.jsx)("button", {
          type: "button",
          className: "panel-toggle",
          "aria-label": label,
          "aria-expanded": !collapsed,
          "aria-controls": `${side}-panel`,
          title: label,
          onClick: onToggle,
          children: (0, d.jsx)(G, { name: "chevron", size: 17, className: pointsLeft ? "points-left" : "" }),
        }),
      ],
    });
  }

  const el = (tag, props, ...children) => tt.createElement(tag, props, ...children);
  function cutAxis(rooms, view) {
    const cross = view.orientation === "cross", axis = cross ? "x" : "y";
    const start = Math.min(...rooms.map(room => room[axis]));
    const length = Math.max(...rooms.map(room => room[axis] + (cross ? room.width : room.depth))) - start;
    return { cross, axis, start, length, value: start + Math.min(view.position,.99999999) * length };
  }

  // A-A reads west to east, B-B reads the plan from top to bottom.
  // Keep the simulated opening itself as the sole target, even when its room
  // is split into several disjoint spans by the cut.
  function projectSectionOpenings(boxes, openings, cross, scale) {
    const axis=cross?"y":"x", depth=cross?"x":"y";
    const compare=(a,b)=>a.center[axis]-b.center[axis] ||
      a.center[depth]-b.center[depth] || a.id.localeCompare(b.id);
    const spans=new Map();
    for(const box of boxes) {
      box.fixtures=[];
      for(const room of box.group) {
        if(!spans.has(room.id))spans.set(room.id,[]);
        spans.get(room.id).push(box);
      }
    }
    function nearest(id,at) {
      const distance=box=>Math.max(box.start-at,at-box.end,0);
      return spans.get(id)?.reduce((a,b)=>distance(a)<=distance(b)?a:b);
    }
    for(const port of openings) {
      const at=port.center[axis];
      const a=nearest(port.a,at), b=nearest(port.b,at);
      if(a===b)continue; // Both off the cut, or inside one group of cellars.
      const owner=a??b;
      owner.ports.push(port);
    }
    const wallKey=(box,x)=>R(box.group[0])+"/"+x.toFixed(4);
    const walls=new Map();
    for(const box of boxes) {
      box.ports.sort(compare);
      const base=box.ports.filter(port=>!nl(port));
      for(const port of box.ports) {
        const at=port.center[axis];
        const fixture={port,overhead:nl(port),side:0};
        box.fixtures.push(fixture);
        if(fixture.overhead || port.kind==="partition" || Math.abs(port.normal[axis])<.95)continue;
        const side=Math.abs(at-box.start)<.01?-1:Math.abs(at-box.end)<.01?1:0;
        // A recessed room can have another opening beyond this edge, off the
        // cut. In that case project both on the base in their true order.
        if(!side || port!==(side<0?base[0]:base[base.length-1]))continue;
        const cx=side<0?box.x:box.x+box.w;
        const neighbour=boxes.find(other=>other!==box && R(other.group[0])===R(box.group[0]) &&
          Math.abs((side<0?other.x+other.w:other.x)-cx)<.01);
        if(box.w<62 || neighbour?.w<62)continue; // Reserve the 11-unit side inset even in narrow cuts.
        const otherId=box.group.some(r=>r.id===port.a)?port.b:port.a;
        // Never draw a facade window in a partition or imply a connection
        // between neighbours which only touch in the schematic.
        if(otherId==null ? neighbour : !neighbour?.group.some(r=>r.id===otherId))continue;
        const key=wallKey(box,cx);
        if(!walls.has(key))walls.set(key,[]);
        walls.get(key).push({box,fixture,cx,side});
      }
    }
    const margins=new Set();
    for(const [key,matches] of walls) {
      if(matches.length!==1)continue;
      const [{box,fixture,cx,side}]=matches;
      const {port}=fixture;
      const isolatedDoor=port.id===ramaIsolationDoor;
      const length=isolatedDoor ? box.h*ramaDoorRatio : Math.min(port.height*scale,box.h-6);
      const cy=isolatedDoor ? box.y+box.h/2 : box.y+box.h-(port.sill+port.height/2)*scale;
      Object.assign(fixture,{cx,cy,length,side});
      margins.add(key);
    }
    for(const box of boxes) {
      const inset=x=>margins.has(wallKey(box,x))?11:2;
      for(const overhead of [false,true]) {
        const row=box.fixtures.filter(f=>!f.side && f.overhead===overhead);
        if(!row.length)continue;
        // Fit the symbols around their projected coordinates, preserving order
        // and disjoint click targets even for openings sharing a coordinate.
        const left=box.x+Math.min(box.w*.18,inset(box.x));
        const right=box.x+box.w-Math.min(box.w*.18,inset(box.x+box.w));
        const step=Math.min(30,(right-left)/row.length);
        const preferred=row.map(({port})=>box.x+box.w*(port.center[axis]-box.start)/(box.end-box.start));
        // Balance the two passes so that a pair with identical coordinates
        // straddles the intended centre instead of drifting to the right.
        let previous=left-step/2;
        for(let i=0;i<row.length;i++) {
          previous=Li(preferred[i],previous+step,right-step*(row.length-i-.5));
          row[i].cx=previous;
          row[i].cy=overhead && row[i].port.outletHeight!==0?box.y:box.y+box.h;
          row[i].size=step*.72;
        }
        let next=right+step/2;
        for(let i=row.length-1;i>=0;i--) {
          next=Li(preferred[i],left+step*(i+.5),next-step);
          row[i].cx=(row[i].cx+next)/2;
        }
      }
    }
  }

  // Geometry only. Adjacency in this drawing never creates a flow path.
  function sectionGeometry(scenario, view) {
    const { rooms, openings } = scenario.building;
    const { cross, value } = cutAxis(rooms, view);
    const schematic = view.orientation === "auto";
    const { levels, columnCount } = buildingSectionLayout(scenario.building);
    const low = Math.min(...rooms.map(roomBase));
    const high = Math.max(...rooms.map(room => roomBase(room) + room.height));
    const ramaCut=scenario.thermalStudy==="rama" && view.orientation==="long";
    const left = Math.min(...rooms.map(room => cross ? room.y : room.x))-(ramaCut?2.6:0);
    const span = Math.max(...rooms.map(room => cross ? room.y + room.depth : room.x + room.width)) - left;
    const scale = Math.min(92, Math.max(41, 415 / (high - low)));
    const width = scenario.thermalStudy==="rama" && !schematic ? scale*span :
      Math.max(330, ...levels.map(row => row.columns.reduce((n, col) => n + col.volumes.length * 116, 0)));
    const altitude = z => 52 + (high - z) * scale;
    const boxes = [], byRoom = new Map();
    const weights = Array.from({ length: columnCount }, (_, i) =>
      Math.max(...levels.map(row => row.columns[i].volumes.length), 1));
    for (const row of levels) {
      const parts = row.columns.flatMap(column => column.volumes);
      const members = parts.flatMap(part => part.rooms);
      row.bottom = altitude(Math.min(...members.map(roomBase)));
      row.top = altitude(Math.max(...members.map(room => roomBase(room) + room.height)));
      function add(group, name, x, w, start, end) {
        const room = group[0], y = altitude(roomBase(room) + room.height);
        const box = { group, name, x: x + 74, w, y, h: room.height * scale, start, end, ports: [], items: [] };
        boxes.push(box);
        for (const member of group) {
          if (!byRoom.has(member.id) || byRoom.get(member.id).w < w) byRoom.set(member.id, box);
        }
      }
      if (schematic) {
        let x = 0;
        const filled = row.columns.filter(column => column.volumes.length);
        for (const column of filled) {
          const extent = width * weights[row.columns.indexOf(column)] /
            filled.reduce((sum, c) => sum + weights[row.columns.indexOf(c)], 0);
          const proportions = column.volumes.map(part => Math.sqrt(part.rooms.reduce((sum, room) => sum + roomArea(room), 0)));
          column.volumes.forEach((part, i) => {
            const w = extent * (.75 / proportions.length + .25 * proportions[i] / proportions.reduce((a,b) => a+b));
            add(part.rooms, part.name, x, w, Math.min(...part.rooms.map(r=>r.x)),
              Math.max(...part.rooms.map(r=>r.x+r.width)));
            x += w;
          });
        }
      } else {
        for (const room of members) {
          const points = roomOutline(room).map(([x,y]) => cross ? [y,x] : [x,y]);
          for (const [a,b] of polygonSpansAt(polygonEdges(points), value))
            if (b > a) add([room], room.name, width * (a-left) / span, width * (b-a) / span, a, b);
        }
      }
    }
    projectSectionOpenings(boxes,openings,cross,scale);
    // The cut keeps a stopped outside fan at its intended opening. Only the
    // drawing needs this projection, the solver still sees zero fan pressure.
    const captures = j1({...scenario,fans:scenario.fans.map(fan=>({...fan,active:true}))});
    for (const [type, items] of [["fan",scenario.fans],["fire",scenario.fires],["detector",scenario.detectors ?? []]]) {
      for (const item of items) {
        const room = rooms.find(room => room.id === item.roomId) ?? jt(scenario,item.position,R(item));
        if (room) {
          byRoom.get(room.id)?.items.push({type,item});
          continue;
        }
        // Project an outside fan at its captured facade instead of assigning it to the nearest room.
        const capture = captures.find(c=>c.fanId===item.id);
        const port = openings.find(p=>p.id===capture?.openingId);
        const exterior = boxes.filter(box=>R(box.group[0])===R(item));
        const box = byRoom.get(port?.a??port?.b) ?? exterior[0];
        box?.items.push({type,item,outside:true});
      }
    }
    return { levels, boxes, byRoom, width, scale, altitude, height: altitude(low) + 42 };
  }

  const sectionOptions = {
    smoke: "Fumées", particles: "Particules", flows: "Flux", fresh: "Air frais", hot: "Fumées et gaz chauds",
    pressures: "Pressions", temperatures: "Températures", rates: "Débits", names: "Noms des locaux",
    line: "Ligne de coupe", neutral: "Afficher le plan neutre", numbers: "Valeurs numériques", table: "Tableau des volumes",
  };
  // Exterior walkways are drawn only in the longitudinal sections. They are
  // open to the atmosphere and are never added to the simulated room volume.
  function ramaSectionAccess(geometry) {
    const {scale,altitude}=geometry;
    const {width,pitch,upper}=ramaModule;
    const x=74+2.6*scale, tower=x+(upper-width)*scale;
    const paths=[];
    function rail(left,right,y) {
      const top=y-.88*scale;
      paths.push("M"+left+" "+top+" H"+right,"M"+left+" "+y+" H"+right);
      const count=Math.ceil((right-left)/(.2*scale));
      for(let i=0;i<=count;i++)paths.push("M"+(left+(right-left)*i/count)+" "+y+" V"+top);
    }
    for(let level=0;level<2;level++){
      const base=altitude(level*pitch);
      paths.push("M74 "+base+" v"+(-pitch*scale)+" H"+x);
      for(let i=0;i<=14;i++)paths.push("M74 "+(base-i*pitch*scale/14)+" h"+(1.25*scale));
      rail(74+1.25*scale,x,base);
    }
    rail(74,tower,altitude(2*pitch));
    return el("path",{d:paths.join(" "),fill:"none",stroke:"#92969b",strokeWidth:1.5,pointerEvents:"none"});
  }

  function VerticalSection(props) {
    const { scenario, snapshot, view, update, floor, selected, hovered, onHover, onRoom, onFloor, onItem } = props;
    const geometry = tt.useMemo(() => sectionGeometry(scenario, view), [scenario,view.orientation,view.position]);
    tt.useEffect(()=>setZoom(1),[scenario.building.name]);
    const { levels, boxes, width, height } = geometry;
    const flowById = new Map(snapshot.flows.map(flow=>[flow.id,flow]));
    const [zoom, setZoom] = tt.useState(1), stage = tt.useRef(null), drag = tt.useRef(null);
    const [size, setSize] = tt.useState({ w: 500, h: 460 });
    tt.useLayoutEffect(() => {
      if (!stage.current) return;
      const resize = new ResizeObserver(([entry]) => setSize({ w: entry.contentRect.width, h: entry.contentRect.height }));
      resize.observe(stage.current);
      return () => resize.disconnect();
    }, [view.table]);
    const fit = Math.min(size.w / (width+120), size.h / height);
    const factor = fit * zoom;
    const textScale=Li(11/(14*Math.max(.1,factor)),.8,1.4);
    const sectionText=tt.useMemo(()=>document.createElement("canvas").getContext("2d"),[]);
    const center = () => {
      const node = stage.current;
      if (node) node.scrollTo((node.scrollWidth-node.clientWidth)/2,(node.scrollHeight-node.clientHeight)/2);
    };
    tt.useLayoutEffect(center,[factor,view.orientation,scenario.building.name]);
    const control = (name,label,action) => el("button",{ title:name,"aria-label":name,onClick:action },label);
    function hit(type, id, label, select) {
      return { role:"button", tabIndex:0, "aria-label":label, "data-element":id,
        onPointerEnter:()=>onHover({type,id}), onPointerLeave:()=>onHover(null),
        onClick:select, onKeyDown:event=>{
          if (event.key === "Enter" || event.key === " ") { event.preventDefault(); select(); }
        },
      };
    }
    const smokeId = tt.useId();
    const risingSmoke = new Map();
    if (view.smoke && view.particles) {
      for (const port of scenario.building.openings) {
        if (port.kind!=="vertical") continue;
        const flow=flowById.get(port.id);
        // All inter-storey ports run from the lower room (a) to the upper room (b).
        if (flow?.actualAB>.005 && snapshot.rooms[port.a]?.concentration>.0001)
          risingSmoke.set(port.b,(risingSmoke.get(port.b)??0)+flow.actualAB);
      }
    }
    function roomShape(box,index) {
      const { group, x,y,w,h,name } = box, room = group[0];
      const active = selected.type === "room" && group.some(r => r.id === selected.id);
      const highlighted = hovered?.type === "room" && group.some(r => r.id === hovered.id);
      const volume = group.reduce((sum,r) => sum+roomVolume(r),0);
      const average = key => group.reduce((sum,r) => sum+snapshot.rooms[r.id][key]*roomVolume(r),0)/volume;
      const label = name+" · "+yt(volume,1)+" m³ · "+yt(average("concentration")*1000,1)+" mg/m³";
      const detail = view.numbers ? [
        view.temperatures && yt(average("temperatureC"),1)+" °C",
        view.pressures && yt(average("pressurePa"),2)+" Pa",
      ].filter(Boolean).join(" · ") : "";
      const stair = ["stair","shaft"].includes(room.role) &&
        !(rama && view.orientation==="long" && cutAxis(scenario.building.rooms,view).value > 2.55);
      const isolated=rama && room.id==="f0-isolated";
      const labelWidth=w-(isolated?32:14);
      const text = (value,dy,style) => {
        sectionText.font=(style==="cut-label"?"700 ":"550 ") + 14*textScale+"px Inter, Arial, sans-serif";
        return el("text",{x:x+w/2,y:y+h/2+dy-(isolated?10:0),className:style,
          textLength:sectionText.measureText(value).width>labelWidth ? labelWidth : undefined,lengthAdjust:"spacingAndGlyphs"},value);
      };
      return el("g",{key:"room-"+index,...hit("room",room.id,name+" · "+Xt(R(room)),()=>onRoom(room.id))},
        el("title",null,view.numbers ? label : name),
        el("rect",{x,y,width:w,height:h,fill:"white",stroke:"#535457",strokeWidth:3}),
        stair && el("path",{ d:room.role === "stair" ?
          "M"+(x+w*.08)+" "+(y+h-3)+(" h"+(w*.084)+" v-"+(h-6)/10).repeat(10) :
          "M"+x+" "+y+" l"+w+" "+h+" m0 -"+h+" l-"+w+" "+h,
          stroke:"#b9b9bb",strokeWidth:2,fill:"none"}),
        view.smoke && smokeLayers(box,average("concentration"),smokeId+"-"+index,risingSmoke.get(room.id),snapshot.time),
        isolated && el("path",{d:ramaLining(x,y,w,h,11,h*ramaDoorRatio),fill:"none",
          stroke:"#77777a",strokeWidth:3,pointerEvents:"none"}),
        (active || highlighted) && w>9 && el("rect",{x:x+4,y:y+4,width:w-8,height:h-8,fill:"none",
          stroke:highlighted?"var(--flow)":"var(--red)",strokeDasharray:"6 4",strokeWidth:2.5}),
        w>36 && view.names && text(name,detail?-5:4,"cut-label"),
        w>42 && detail && text(detail,view.names?16:5,"cut-detail"));
    }
    const rama=scenario.thermalStudy==="rama";
    const preset=rama && view.orientation==="long" && Object.keys(ramaSections).find(k=>ramaSections[k]===view.position);
    // The north container extends beyond the south wall in the front view.
    // This part of the floor outline navigates to the rear cut, not to rooms[0].
    function northShortcut() {
      const south=geometry.byRoom.get("f0-south");
      if(!rama || view.orientation!=="long" || !south || geometry.byRoom.has("f0-north") ||
         !scenario.building.rooms.some(room=>room.id==="f0-north"))return null;
      const x=south.x+south.w, right=width+90, w=right-x;
      if(w<=0)return null;
      const showNorth=()=>{
        update({position:ramaSections.rear,orientation:"long"});
        onRoom("f0-north");
      };
      const label="Afficher le caisson nord en coupe arrière";
      return el("g",{...hit("shortcut","rama-show-north",label,showNorth)},
        el("title",null,label),
        el("rect",{x,y:south.y-5,width:w,height:south.h+10,fill:"transparent",
          stroke:"transparent",strokeWidth:2}),
        el("text",{x:x+w/2,y:south.y+south.h/2+5,fill:"var(--flow)",className:"cut-detail"},
          w*factor<115?"Voir le nord":"Voir le caisson nord"));
    }
    const toolbar = el("div",{className:"cut-tools"},
      el("select",{"aria-label":"Orientation de la coupe",value:preset||view.orientation,onChange:event=>{
        const name=event.target.value;
        if(rama && hasOwnKey(ramaSections,name))update({orientation:"long",position:ramaSections[name],table:false});
        else update({orientation:name,...(rama && name==="long" && preset ? {position:.5}:{}),table:false});
      }},
        rama && el("option",{value:"front"},"Avant · RAMA"),
        rama && el("option",{value:"rear"},"Arrière · RAMA"),
        el("option",{value:"auto"},"Schéma auto"), el("option",{value:"long"},"A-A · Longitudinale"),
        el("option",{value:"cross"},"B-B · Transversale")),
      el("details",null,el("summary",{title:"Affichage de la coupe"},"Calques"),
        el("div",{className:"cut-options"},...Object.entries(sectionOptions).map(([key,label])=>
          el("label",{key},el("input",{type:"checkbox",checked:view[key],onChange:event=>update({[key]:event.target.checked})}),label)))),
      !view.table && control("Réduire la coupe","−",()=>setZoom(Math.max(.5,zoom/1.25))),
      !view.table && control("Recentrer la coupe","⊙",()=>{setZoom(1);center();}),
      !view.table && control("Agrandir la coupe","+",()=>setZoom(Math.min(16,zoom*1.35))));
    return el("section",{className:"vertical-cut","aria-label":"Coupe verticale"},toolbar,
      view.table ? el(BuildingSection,{...props,selectedRoomId:selected.type==="room"?selected.id:undefined}) :
      el("div",{className:"cut-stage",ref:stage,
        onPointerDown:event=>{ drag.current={x:event.clientX,y:event.clientY,left:stage.current.scrollLeft,top:stage.current.scrollTop}; },
        onPointerMove:event=>{
          const p=drag.current;
          if(!p || !event.buttons) return;
          if(Math.hypot(event.clientX-p.x,event.clientY-p.y)>5){
            stage.current.setPointerCapture(event.pointerId);
            stage.current.scrollTo(p.left+p.x-event.clientX,p.top+p.y-event.clientY);
          }
        },onPointerUp:()=>drag.current=null,onPointerCancel:()=>drag.current=null},
        el("svg",{style:{"--text-scale":textScale},viewBox:"0 0 "+(width+120)+" "+height,width:(width+120)*factor,height:height*factor},
          el("text",{x:75+width/2,y:14,className:"cut-detail"},preset ? (preset==="front"?"RAMA · Coupe avant":"RAMA · Coupe arrière") : "Toiture"),
          ...levels.map(({level,top,bottom})=>el("g",{key:"floor-"+level,...hit("floor",level,"Afficher "+Xt(level),()=>onFloor(level))},
            el("rect",{x:4,y:top-5,width:width+86,height:bottom-top+10,rx:5,fill:"transparent",
              stroke:level===floor?"var(--flow)":"none",strokeWidth:2}),
            el("text",{x:36,y:(top+bottom)/2+5,className:"cut-label"},planFloorLabel(scenario,level).split(" · ")[0]))),
          rama && view.orientation==="long" && ramaSectionAccess(geometry),
          northShortcut(),
          ...boxes.map(roomShape),
          ...levels.map(({level,top,bottom})=>el("path",{key:"wall"+level,pointerEvents:"none",
            d:"M74 "+top+" V"+bottom+" M"+(74+width)+" "+top+" V"+bottom,
            stroke:"#48494c",strokeWidth:6,visibility:view.orientation==="auto"?"visible":"hidden"})),
          ...boxes.map(({x,y,w,h},index)=>el("path",{key:"slab-"+index,d:"M"+x+" "+y+" h"+w+" M"+x+" "+(y+h)+" h"+w,
            stroke:"#48494c",strokeWidth:6,pointerEvents:"none"})),
          neutralLines(geometry,props),
          ...boxes.flatMap(box=>sectionFixtures(box,geometry,{...props,flowById},hit)))),
      !view.table && el("div",{className:"cut-caption"},
        view.orientation !== "auto" && el("input",{type:"range",min:0,max:1000,value:view.position*1000,
          "aria-label":"Position de la coupe",onChange:event=>update({position:+event.target.value/1000})}),
        view.neutral && snapshot.stack.columns.some(col=>col.roots.length) && el("span",{className:"neutral-key"},"Plan neutre"),
        "Ouvrants projetés · Fumée indicative"));
  }
  // Visual optical loading only. No height of a gas layer is inferred from a mass of particles.
  function sectionSmokeStyle(concentration) {
    const load = Math.sqrt(Math.max(0,concentration) / SMOKE_OPACITY_REFERENCE_G_M3);
    const strength = 1 - Math.exp(-load);
    return { opacity: .97*strength, spread: .12+.88*strength, base: strength**3 };
  }
  function smokeLayers({x,y,w,h},concentration,id,inflow,time) {
    if (!(concentration>0)) return null;
    const {opacity,spread,base}=sectionSmokeStyle(concentration);
    const tint="#282a2d";
    const rising = inflow>0 && w>12;
    return el("g",{pointerEvents:"none","data-smoke":id},
      el("defs",null,
        el("linearGradient",{id,x1:0,y1:0,x2:0,y2:1},
          el("stop",{offset:0,stopColor:tint}),
          el("stop",{offset:spread*.62,stopColor:tint,stopOpacity:.92}),
          el("stop",{offset:spread,stopColor:tint,stopOpacity:base}),
          el("stop",{offset:1,stopColor:tint,stopOpacity:base*.85})),
        rising && el("radialGradient",{id:id+"-plume"},
          el("stop",{offset:0,stopColor:tint}),
          el("stop",{offset:1,stopColor:tint,stopOpacity:0}))),
      el("rect",{x,y,width:w,height:h,fill:"url(#"+id+")",opacity}),
      rising && [0,.25,.5,.75].map(step=>{
        const phase=(time*(.12+.35*Math.sqrt(inflow))+step)%1;
        const radius=Math.min(w*.24,h*.34);
        return el("ellipse",{key:step,cx:x+w*.5+radius*.3*Math.sin(phase*7),
          cy:y+h*(.86-.72*phase),rx:radius*(.55+phase*.45),ry:h*.14,
          fill:"url(#"+id+"-plume)",opacity:opacity*.7*Math.sin(phase*Math.PI)});
      }));
  }
  function sectionFixtures(box,geometry,props,hit) {
    const {x,y,w,h,fixtures,items} = box;
    const marks = [];
    const current = id => props.hovered?.id===id || props.selected.id===id;
    for (const {port,side,cx,cy,overhead,size,length} of fixtures) {
      const partition=port.kind==="partition";
      const color=partition?"#8a5a36":port.fraction>0 ? "var(--natural-flow)" : "var(--red)";
      const roomName=id=>geometry.byRoom.get(id)?.name??(id?"hors coupe":"extérieur");
      const peers=fixtures.filter(f=>f.port.kind===port.kind && f.port.name===port.name);
      const index=peers.findIndex(f=>f.port===port);
      const position=peers.length>1 ? (index===0?"à gauche":index===peers.length-1?"à droite":(index+1)+" sur "+peers.length) : "";
      const label=[port.name,position,port.planBuilding && "Bâtiment "+port.planBuilding,Xt(R(port)),
        roomName(port.a)+" ↔ "+roomName(port.b),partition?"perméable":port.fraction>0?"ouvert":"fermé"].filter(Boolean).join(" · ");
      const opening=hit("opening",port.id,label,()=>props.onItem("opening",port));
      const fill=current(port.id)?"#c5e1f5":"white";
      if(side) {
        const d="M"+cx+" "+(cy-length/2)+" v"+length;
        marks.push(el("g",{key:port.id,...opening},el("title",null,label),
          el("rect",{x:cx-9,y:cy-length/2,width:18,height:length,fill}),
          el("path",{d,stroke:color,strokeWidth:port.kind==="window"?7:4}),
          port.kind==="window" && el("path",{d,stroke:"white",strokeWidth:2})));
      } else {
        const target=size*1.3;
        marks.push(el("g",{key:port.id,...opening},el("title",null,label),
          el("rect",{x:cx-target/2,y:cy-(overhead?4:24),width:target,height:overhead?15:28,rx:3,
            fill:current(port.id)?fill:"transparent"}),
          el("path",{d:"M"+(cx-size/2)+" "+cy+" h"+size,stroke:"white",strokeWidth:9}),
          el("path",{d:"M"+(cx-size/2)+" "+cy+" h"+size,stroke:color,strokeWidth:4,
            strokeDasharray:partition?"3 2":undefined}),
          !overhead && !partition && el("rect",{x:cx-size*.3,y:cy-(port.kind==="window"?18:22),width:size*.6,
            height:port.kind==="window"?12:22,fill:"white",stroke:color,strokeWidth:2})));
      }
      marks.push(sectionAir(box,geometry,props,port,cx,cy,overhead,side));
    }
    const cellFires=items.filter(({item})=>item.rama && inRamaCell(item));
    items.forEach(({type,item,outside},i)=>{
      const name = {fan:"Ventilateur",fire:item.rama?ramaFireName(item):"Foyer",detector:"Multigaz"}[type]+(outside?" · extérieur":"");
      const active=item.rama ? ramaFlameVisible(item,props.snapshot)
        : item.active && (type!=="fire" || props.snapshot.combustion.fires[item.id]?.powerKW>0);
      const isolated=item.rama && inRamaCell(item);
      const px=isolated ? x+w-27-cellFires.indexOf(items[i])*Math.min(30,(w-54)/Math.max(1,cellFires.length-1))
        : item.rama && props.view.orientation!=="auto" && w>32
        ? x+Li(w*(item.position[props.view.orientation==="cross"?"y":"x"]-box.start)/(box.end-box.start),16,w-16)
        : x+w*(i+1)/(items.length+1);
      marks.push(el("g",{key:item.id,...hit(type,item.id,name,()=>props.onItem(type,item)),
        transform:"translate("+px+" "+(isolated?y+h-27:outside?y+h+20:y+18)+")"},
        el("title",null,name),el(item.rama?"rect":"circle",{
          ...(item.rama?{x:-13,y:-13,width:26,height:26,rx:3}:{r:13}),
          fill:"white",stroke:item.rama?(inRamaCell(item)?"var(--natural-flow)":"var(--flow)"):current(item.id)?"var(--red)":"#aaa",
          strokeWidth:item.rama && current(item.id)?4:2}),
        item.rama && !active?el("path",{d:"M-5 0H5",stroke:"currentColor",strokeWidth:2}):
        type==="fire"?el("path",{d:"M0 -10 Q12 4 3 8 Q-10 11 -6 -3 L-3 0 Z",fill:active?"var(--red)":"#777"}):
        el("text",{y:6,fontSize:18,fill:active?"var(--flow)":"#777"},type==="fan"?"✣":"▣")));
    });
    return marks;
  }

  function CutLine({ view, update, rooms, scale, offset }) {
    if (!view.line || view.orientation === "auto") return null;
    const {cross,axis,start,length,value} = cutAxis(rooms, view);
    const point = event => {
      const bounds = event.currentTarget.parentNode.getBoundingClientRect();
      const local = (cross ? event.clientX-bounds.left : event.clientY-bounds.top) - offset[axis];
      update({position:Li((local/scale-start)/length,0,.99999)});
    };
    const letter = cross?"B":"A";
    return el("div",{className:"cut-line "+(cross?"cross":"long"),
      style:{[cross?"left":"top"]:offset[axis]+value*scale},
      role:"slider",tabIndex:0,"aria-label":"Déplacer la coupe "+letter,"aria-valuenow":Math.round(view.position*100),
      "aria-orientation":cross?"horizontal":"vertical",
      onKeyDown:event=>{
        if (event.key.startsWith("Arrow")) {
          event.preventDefault();
          update({position:Li(view.position+(/Right|Down/.test(event.key)?.01:-.01),0,.99999)});
        }
      },
      onPointerDown:event=>event.currentTarget.setPointerCapture(event.pointerId),
      onPointerMove:event=>{if(event.currentTarget.hasPointerCapture(event.pointerId))point(event);}
    },el("b",null,letter),el("b",null,letter));
  }

  function ViewControls({view, update}) {
    const modes = [["plan","Plan 2D","M3 3h18v18H3z M3 11h10V3 M13 16v5"],
      ["3d","Vue 3D","M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10"],
      ["dual","Plan et 3D","M3 4h18v16H3z M12 4v16"]];
    const full = async event => {
      const target=event.currentTarget.closest(".main-panel");
      try {
        if(document.fullscreenElement) await document.exitFullscreen();
        else if(target.requestFullscreen) await target.requestFullscreen();
        else target.classList.toggle("expanded-cut");
      } catch { target.classList.toggle("expanded-cut"); }
    };
    return el("nav",{className:"view-switch","aria-label":"Mode de visualisation"},
      ...modes.concat([["expand","Plein écran","M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"]]).map(([key,label,path])=>
        el("button",{key,title:label,"aria-label":label,"aria-pressed":key==="expand"?undefined:view.mode===key,
          onClick:key==="expand"?full:()=>update({mode:key})},
        el("svg",{width:17,height:17,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8},
          el("path",{d:path})),key!=="expand" && el("span",null,label))));
  }
  // What the 3D view reads from the application. Nothing here changes the exercise or the results.
  const spaceSignatures = new WeakMap();
  const spaceView = {
    floorOf: R, roomOutline, roomBase, plan: J1, overhead: nl, point: qo, volumes: planVolumes, wet: isWetRoom,
    permanentlyOpen: isPermanentlyOpen, turningRamp: rampShapeOf, garage: isGarageDoor, hasColour: hasOpeningStateColour, colour: openingStateColour,
    marks: matchingPlanMarks, diameter: fan => nn(fan), ductPoints, plume: exteriorSmokePlume, ductPlume, ramaFlame: ramaFlameVisible,
    smokeText: labelSmoke,
    // Same indicative profile as the vertical section. No layer height is computed.
    layer: (room, reading) => sectionSmokeStyle(reading?.massG > 1e-6 ? reading.concentration : 0),
    pieces(scenario, room) {
      const lowest = Math.min(...scenario.building.rooms.map(R));
      return Z1(scenario, room).map(piece => piece.kind === "halfturn" ? { down: R(room) > lowest, ...piece } : piece);
    },
    // Everything but the opening states, so that the model is rebuilt only when the building changes.
    signature(scenario) {
      if (!spaceSignatures.has(scenario)) spaceSignatures.set(scenario, JSON.stringify([scenario.name, scenario.thermalStudy, scenario.residentialPlan,
        scenario.building.rooms, scenario.building.walls, scenario.building.openings.map(({ fraction, smokeStop, ...port }) => port)]));
      return spaceSignatures.get(scenario);
    },
  };
  function View3D(props) {
    const { scenario, state, selected, tool, floor, view, update, floors } = props;
    const host = tt.useRef(null), model = tt.useRef(null), latest = tt.useRef(props);
    const [failed, setFailed] = tt.useState(false), [angle, setAngle] = tt.useState("iso"), [hint, setHint] = tt.useState("");
    latest.current = props;
    const allLevels = view.storeys && floors > 1;
    tt.useEffect(() => {
      if (!ECASmoke3D.supported()) { setFailed(true); return; }
      const storeys = () => latest.current.view.storeys && latest.current.floors > 1;
      const movesOnDrop = target => target.type === "detector" ||
        (target.type === "fan" && latest.current.scenario.fans.find(fan => fan.id === target.id)?.duct);
      const move = (target, point) => latest.current.planActions.current.place(target.type, point, target.id);
      try {
        model.current = ECASmoke3D.create(host.current, spaceView, {
          lost: () => setFailed(true),
          hover(target) {
            const { planTarget, scenario } = latest.current;
            planTarget.current = target && { type: target.type, id: target.id };
            setHint(target && storeys() ? "Ouvrir l’étage · " + planFloorLabel(scenario, target.floor) : target?.type === "opening" ? scenario.building.openings.find(port => port.id === target.id)?.name ?? "" : "");
          },
          drag: (target, point) => { if (!movesOnDrop(target)) move(target, point); },
          drop: (target, point) => { if (movesOnDrop(target)) move(target, point); },
          click({ target, point }) {
            const { tool, planActions, onPick, onStorey } = latest.current;
            // In the whole building, a click opens the storey. Work is done on one storey at a time.
            if (storeys()) { if (target) { setHint(""); onStorey(target); } return; }
            if (tool === "pan") return;
            if (tool === "select") { if (target) onPick(target); return; }
            if (tool === "stop") { if (target?.type === "opening") planActions.current.installSmokeStop({ type: "opening", id: target.id }); }
            else if (point) planActions.current.place(tool, point);
          },
        });
      } catch (error) { console.error(error); setFailed(true); }
      return () => { model.current?.dispose(); model.current = null; latest.current.planTarget.current = null; };
    }, []);
    tt.useEffect(() => {
      model.current?.update({ scenario, state, floor, planBuilding: props.planBuilding, allLevels, revision: props.viewRevision, selected,
        tool, smoke: view.smoke, flux: view.flows,
        label: `Vue 3D · ${scenario.building.name} · ${allLevels ? "Tous les niveaux" : planFloorLabel(scenario, floor)}` });
    });
    const turn = (label, text, action) => el("button", { title: label, "aria-label": label, onClick: action }, text);
    if (failed) return el("div", { className: "view3d" }, el("p", { className: "view3d-failed", role: "status" },
      "La vue 3D ne peut pas s’afficher, car WebGL 2 n’est pas disponible dans ce navigateur. Le plan 2D et la coupe restent utilisables."));
    return el("section", { className: "view3d tool-" + tool, "aria-label": "Vue 3D" },
      el("div", { className: "view3d-host", ref: host }),
      el("div", { className: "view3d-tools" },
        el("div", { role: "group", "aria-label": "Angle de vue" }, ...[["iso", "Trois quarts"], ["low", "Rasante"], ["top", "Dessus"]].map(([key, label]) =>
          el("button", { key, "aria-pressed": angle === key, onClick: () => { setAngle(key); model.current?.preset(key); } }, label))),
        el("div", { role: "group", "aria-label": "Orientation et zoom" },
          turn("Tourner à gauche", "⟲", () => model.current?.turn(-0.4)), turn("Tourner à droite", "⟳", () => model.current?.turn(0.4)),
          turn("Éloigner", "−", () => model.current?.zoom(1.18)), turn("Rapprocher", "+", () => model.current?.zoom(0.85))),
        floors > 1 && el("div", { role: "group", "aria-label": "Niveaux affichés" },
          el("button", { "aria-pressed": !allLevels, onClick: () => update({ storeys: false }) }, "Niveau"),
          el("button", { "aria-pressed": allLevels, onClick: () => update({ storeys: true }) }, "Immeuble"))),
      el("div", { className: "view3d-caption" }, hint || "Fumée indicative, hauteur non calculée"));
  }
  function ViewDivider({view,update}) {
    return el("div",{className:"view-divider",role:"separator",tabIndex:0,"aria-label":"Largeur du plan",
      "aria-orientation":"vertical","aria-valuemin":25,"aria-valuemax":75,"aria-valuenow":Math.round(view.split*100),
      onPointerDown:event=>event.currentTarget.setPointerCapture(event.pointerId),
      onPointerMove:event=>{
        if(!event.currentTarget.hasPointerCapture(event.pointerId))return;
        const bounds=event.currentTarget.parentNode.getBoundingClientRect();
        update({split:Li((event.clientX-bounds.left)/bounds.width,.25,.75)});
      },
      onKeyDown:event=>{
        if(["ArrowLeft","ArrowRight"].includes(event.key)){
          event.preventDefault();
          update({split:Li(view.split+(event.key==="ArrowLeft"?-.05:.05),.25,.75)});
        }
      },onDoubleClick:()=>update({split:.5})});
  }

  function sectionAir(box,geometry,props,port,cx,cy,overhead,facade=0) {
    const {snapshot,view,scenario}=props;
    if (!view.flows) return null;
    const flow=props.flowById.get(port.id);
    if(!flow)return null;
    const {byRoom}=geometry;
    const a=byRoom.get(port.a), b=byRoom.get(port.b);
    const vertical=port.kind==="vertical";
    const sense=vertical ? (a && b ? Math.sign(a.y-b.y) : 1) : (a?1:-1);
    const both=hasOpposingFlows(flow);
    const directions=[[port.a,flow.actualAB,1],[port.b,flow.actualBA,-1]];
    return el("g",{key:"air-"+port.id,pointerEvents:"none"},
      ...directions.map(([source,rate,sign])=>{
        if(rate<=.005)return null;
        const data=snapshot.rooms[source];
        const hot=data && (data.concentration>.0001 || data.temperatureC>Math.max(40,scenario.environment.temperatureC+2));
        if(hot?!view.hot:!view.fresh)return null;
        const tint=hot?"#d56319":"var(--flow)";
        const gain=Math.min(1,Math.sqrt(rate/5));
        const len=18+gain*33, stroke=2+gain*4;
        const dir=sign*sense;
        // Outside is above for roof vents and below for projected facade ports.
        const horizontal=!!(a&&b&&!vertical);
        const angle=facade?90*facade*dir:horizontal?(b.x>a.x?90:-90)*sign:dir*(overhead?1:-1)>0?0:180;
        const x=cx+(both&&!horizontal&&!facade?sign*6:0), y=cy-(horizontal?12:0)+(both&&(facade||horizontal)?sign*6:0);
        const label=view.numbers && view.rates && (vertical || (!both && box.w>150 && box.ports.length<4 && !facade));
        const offset=(snapshot.time*(16+gain*38))%12;
        return el("g",{key:sign,"data-flow":port.id,transform:"translate("+x+" "+y+")"},
          el("g",{transform:"rotate("+angle+")"},
            el("path",{d:"M0 "+len/2+" V"+(-len/2+4),stroke:"white",strokeWidth:stroke+3}),
            el("path",{d:"M0 "+len/2+" V"+(-len/2+4),stroke:tint,strokeWidth:stroke,strokeLinecap:"round",
              strokeDasharray:view.particles?"6 6":undefined,strokeDashoffset:-offset}),
            el("path",{d:"M0 "+(-len/2-4)+" l-7 12 h14 Z",fill:tint,stroke:"white",strokeWidth:1})),
          label && el("text",{x:box.w>190?(both?-sign*76:-76):0,y:box.w>190?4:both?-sign*21:20,className:"cut-detail",fill:tint},yt(rate,2)+" m³/s"));
      }));
  }
  function neutralLines(geometry,props) {
    if(!props.view.neutral)return null;
    return props.snapshot.stack.columns.flatMap((column,i)=>column.roots.map(({id,z},j)=>{
      const box=geometry.byRoom.get(id);
      if(!box)return null;
      const y=geometry.altitude(z), x=box.x+box.w/2;
      const span=Math.min(box.w/2+16,geometry.width/2);
      return el("g",{key:i+"-"+j,pointerEvents:"none"},
        el("path",{d:"M"+(x-span)+" "+y+" h"+(span*2),stroke:"#55575a",strokeWidth:2,strokeDasharray:"7 4"}),
        el("text",{x:x+span*.56,y:y+(y-box.y<box.h/2?-4:15),className:"cut-detail"},
          props.view.numbers?yt(z,2)+" m":"Neutre"));
    }));
  }

  const stackExamples = {
    balance:["Équilibre thermique",3,20,20],
    winter:["Effet hivernal",4,-5,20],
    summer:["Tirage inversé",4,35,22],
    low:["Hauteur · 2 niveaux",2,-5,20],
    medium:["Hauteur · 4 niveaux",4,-5,20],
    high:["Hauteur · 8 niveaux",8,-5,20],
    mechanical:["Extraction mécanique",4,-5,20],
    sealed:["Bâtiment fermé",4,-5,20],
  };
  function stackDemo(key) {
    const [name,count,temperatureC,indoorC]=stackExamples[key];
    const demo=R1(name,1,"Comparer le tirage thermique et le flux réel entre les niveaux de la cage.");
    Object.assign(demo.environment,{temperatureC,indoorC});
    demo.stackExample=key;
    // The whole stairwell is the subject of these examples.
    demo.view=readView({mode:"3d",storeys:true,pressures:true});
    for(let level=0;level<count;level++) {
      const room={id:"stair-"+level,name:"Cage d’escalier",floor:level,elevation:3*level,
        x:4,y:2,width:6,depth:5,height:2.5,role:"stair"};
      demo.building.rooms.push(room);
      Ue(demo,"north",level,4,2,10,2);
      Ue(demo,"south",level,4,7,10,7);
      Ue(demo,"west",level,4,2,4,7);
      Ue(demo,"east",level,10,2,10,7);
      if(level)U1(demo,"link-"+level,demo.building.rooms[level-1],room);
    }
    const open=key==="sealed"?0:1;
    ln(demo,"in","Porte basse",0,"south",7,7,"stair-0",null,0,1,open);
    Object.assign(ln(demo,"out","Fenêtre haute",count-1,"north",7,2,"stair-"+(count-1),null,0,-1,open,1.5),
      {kind:"window",sill:1,height:1.4});
    if(key==="mechanical")demo.fans.push({...Da(demo,{x:7,y:5.5},0),angle:90,speed:1});
    return demo;
  }
  // An exercise computes its first five minutes again for each height, so the value is applied on release.
  function HeightSlider({ name, value, min, max, disabled, late, apply }) {
    const [draft, setDraft] = tt.useState(null);
    const shown = draft ?? value;
    const commit = () => {
      if (draft === null) return;
      setDraft(null);
      if (draft !== value) apply(draft);
    };
    return el("label", null, el("span", null, name, el("b", null, yt(shown, 2) + " m")),
      el("input", { type: "range", "aria-label": name, min, max, step: .01, value: shown, disabled,
        onChange: event => late ? setDraft(+event.target.value) : apply(+event.target.value),
        onPointerUp: commit, onKeyUp: commit, onBlur: commit }));
  }
  function ThermalSettings({scenario,floor,edit,resize,resizable,started,load}) {
    const env=scenario.environment;
    const range=levelHeightRange(scenario.building,floor);
    const height=scenario.building.rooms.find(room=>R(room)===floor).height;
    function slider(name,value,min,max,step,unit,apply,disabled=false) {
      return el("label",null,el("span",null,name,el("b",null,yt(value,step===1?0:2)+unit)),
        el("input",{type:"range","aria-label":name,min,max,step,value,disabled,onChange:event=>apply(+event.target.value)}));
    }
    return el("details",{className:"thermal-card"},
      el("summary",null,"Conditions thermiques"),
      el("div",{className:"thermal-body"},
        el("label",{className:"thermal-check"},el("input",{type:"checkbox",checked:env.stack,
          onChange:event=>edit({stack:event.target.checked})}),"Effet de cheminée"),
        el("div",{className:"climates"},...[["Hiver",-5,20],["Mi-saison",20,20],["Été",35,22]].map(([label,temperatureC,indoorC])=>
          el("button",{key:label,title:temperatureC+" °C dehors · "+indoorC+" °C au départ",
            onClick:()=>edit({temperatureC,indoorC})},label))),
        slider("Extérieur",env.temperatureC,-20,45,1," °C",temperatureC=>edit({temperatureC})),
        slider("Intérieur initial",env.indoorC,0,40,1," °C",indoorC=>edit({indoorC})),
        scenario.thermalStudy!=="rama" && el(HeightSlider,{key:"height-"+floor,name:"HSP · "+Xt(floor),value:height,min:range.min,max:range.max,
          late:Boolean(scenario.exerciseStart),apply:resize,disabled:!resizable||range.min>=range.max}),
        slider("Coefficient Cd",env.discharge,.1,1,.01,"",discharge=>edit({discharge})),
        slider("Extinction sous O₂",extinctionLimits(scenario)[0],0,18,.5," %",limit=>edit({extinctionOxygen:limit})),
        env.extinctionOxygen===undefined && el("small",null,"Réglage automatique : 16 % pour le mobilier rembourré, 12 % pour les autres foyers."),
        el("small",null,"Sous cette limite, il ne reste que des braises. À 0 %, l’extinction est désactivée."),
        started && el("small",null,scenario.thermalStudy==="rama"?"Réinitialiser pour appliquer l’intérieur initial.":resizable?"Réinitialiser pour appliquer l’intérieur initial. Changer la hauteur recalcule les cinq premières minutes.":"Réinitialiser pour appliquer l’intérieur initial ou régler la hauteur."),
        el("label",null,"Démonstrations",el("select",{"aria-label":"Démonstrations",value:"",
          onChange:event=>load(event.target.value)},el("option",{value:"",disabled:true},"Choisir un exercice…"),
          ...Object.entries(stackExamples).map(([key,[label]])=>el("option",{key,value:key},label))))));
  }
  function StackPanel({scenario,snapshot,view,update,compare}) {
    const {columns,height}=snapshot.stack;
    const [index,setIndex]=tt.useState(0);
    const col=columns[index]??columns[0], outside=scenario.environment.temperatureC;
    const entry=(name,value,title)=>el("div",{className:"thermal-row",title},name,el("strong",null,value));
    return el("details",{className:"thermal-card stack-card"},
      el("summary",null,"Effet de cheminée"),
      el("div",{className:"thermal-body"},
        columns.length>1 && el("select",{"aria-label":"Colonne verticale",value:columns[index]?index:0,
          onChange:event=>setIndex(+event.target.value)},...columns.map((column,i)=>el("option",{key:i,value:i},(i+1)+" · "+column.name))),
        el("label",{className:"thermal-check"},el("input",{type:"checkbox",checked:view.numbers,
          onChange:event=>update({numbers:event.target.checked})}),"Valeurs numériques"),
        view.numbers && entry("Extérieur",yt(outside,1)+" °C","Température de référence de l’air extérieur."),
        view.numbers && entry("Hauteur",yt(height,2)+" m","Du sol le plus bas au plafond le plus haut."),
        col ? el("div",null,
          view.numbers && entry("Colonne",yt(col.mean,1)+" °C","Température moyenne pondérée par les volumes reliés."),
          view.numbers && entry("Écart",yt(col.mean-outside,1)+" °C","Température de la colonne moins celle de l’extérieur."),
          view.numbers && entry("ΔP théorique",yt(col.theoretical,2)+" Pa","Potentiel thermique sur la hauteur de la colonne, hors vent et ventilateur."),
          entry("Tirage théorique",!scenario.environment.stack?"Désactivé":Math.abs(col.theoretical)<.01?"Négligeable":
            col.theoretical>0?"Ascendant":"Descendant","Sens attendu d’après les densités seules."),
          el("p",{title:"Flux réel avec le vent, les ouvertures et les ventilateurs."},col.direction),
          view.numbers && col.rates.map((rate,i)=>{
            const port=scenario.building.openings.find(item=>item.id===col.portIds[i]);
            const flow=snapshot.flows.find(item=>item.id===port.id);
            if (hasOpposingFlows(flow)) return el("div",{key:port.id},
              entry(Xt(R(port))+" ↑",yt(flow.actualAB,3)+" m³/s",port.name+" · courant montant"),
              entry(Xt(R(port))+" ↓",yt(flow.actualBA,3)+" m³/s",port.name+" · courant descendant"));
            return el("div",{key:port.id},entry(Xt(R(port))+" "+(Math.abs(rate)<.005?"·":rate>0?"↑":"↓"),
              yt(Math.abs(rate),3)+" m³/s",port.name+" · débit réel dans cette liaison."));
          }),
          view.numbers && entry("Plan neutre",col.roots.length?col.roots.map(root=>yt(root.z,2)+" m").join(", "):"—",
            "Altitude estimée où la pression relative s’annule, par rapport au RDC.")) :
          el("small",null,"Aucune colonne verticale ouverte."),
        compare && el("button",{className:"button",onClick:compare},"Comparer l’effet de cheminée")));
  }

  // The live engine is never rewound. Record only mutable fields, without duplicating the plans on every drag.
  function recordExercise(log,tick,before,after) {
    if (!tick) { log.initial=tn(after); log.actions=[]; return; }
    const changes={}, openings=[];
    for(const key of ["environment","fans","fires","coModel","detectors"]) {
      if(JSON.stringify(before[key])!==JSON.stringify(after[key]))changes[key]=after[key];
    }
    after.building.openings.forEach((port,index)=>{
      const old=before.building.openings[index];
      if(["fraction","smokeStop","leakageArea"].some(key=>port[key]!==old[key]))
        openings.push([index,port.fraction,port.smokeStop,port.leakageArea]);
    });
    if(openings.length || Object.keys(changes).length)log.actions.push({tick,changes,openings});
  }
  function compareMetrics(scenario,snapshot,goals) {
    const floors=[...new Set(scenario.building.rooms.map(R))].sort((a,b)=>b-a);
    const rows=floors.map(level=>{
      const rooms=scenario.building.rooms.filter(r=>R(r)===level);
      const volume=rooms.reduce((sum,r)=>sum+roomVolume(r),0);
      const mean=key=>rooms.reduce((sum,r)=>sum+snapshot.rooms[r.id][key]*roomVolume(r),0)/volume;
      const mass=rooms.reduce((sum,r)=>sum+snapshot.rooms[r.id].massG,0);
      return {level,mass,concentration:1000*mass/volume,pressure:mean("pressurePa"),temperature:mean("temperatureC")};
    });
    const links=scenario.building.openings.filter(port=>port.kind==="vertical").map(port=>({
      name:port.name,rate:snapshot.flows.find(flow=>flow.id===port.id).actualNet,
    }));
    return {rows,links,goals,time:snapshot.time};
  }
  async function replayExercise(log,ticks,stack,progress=()=>true) {
    const scenario=tn(log.initial);
    scenario.environment.stack=stack;
    const engine=new ji(scenario);
    let next=0;
    const goals={co:null,green:null};
    let crossed=false;
    for(;;) {
      while(log.actions[next]?.tick===engine.ticks) {
        const {changes,openings}=log.actions[next++];
        Object.assign(scenario,changes);
        scenario.environment={...scenario.environment,stack};
        for (const [index,fraction,smokeStop,leakageArea] of openings)
          Object.assign(scenario.building.openings[index],{fraction,smokeStop,leakageArea});
        engine.configure(scenario);
      }
      const coBelow=engine.carbonMonoxide.masses.every((_,i)=>engine.gasReadings(i).coPPM<CO_RESIDENT_CRITERION_PPM);
      if(!coBelow)crossed=true;
      if(coBelow && crossed)goals.co??=engine.time;
      if(coBelow && engine.emitted>0 && !Array.from(engine.combustion.lastStep.values()).some(f=>f.energyKJ>0)
        && engine.masses.every((mass,i)=>1000*mass/roomVolume(scenario.building.rooms[i])<=SMOKE_GAUGE_GREEN))goals.green??=engine.time;
      if(engine.ticks===ticks)break;
      if(engine.ticks%20===0 && !await progress(engine.ticks))return null;
      engine.advance();
      if(engine.unbalanced)throw new Error("Calcul interrompu. Le réseau n’a pas convergé.");
    }
    const snapshot=engine.snapshot();
    if(!snapshot.converged)throw new Error("Pressions non convergées.");
    return compareMetrics(scenario,snapshot,goals);
  }
  function CompareDialog({job,close}) {
    const ref=tt.useRef(null);
    const [results,setResults]=tt.useState(null), [status,setStatus]=tt.useState("Préparation…");
    tt.useEffect(()=>{
      let cancelled=false;
      ref.current.showModal();
      async function calculate() {
        const pair=[];
        for(const stack of [true,false]) {
          const result=await replayExercise(job.log,job.ticks,stack,async tick=>{
            setStatus((stack?"Avec tirage":"Sans tirage")+" · "+Math.floor(100*tick/job.ticks)+" %");
            await new Promise(resolve=>setTimeout(resolve,0));
            return !cancelled;
          });
          if(cancelled)return;
          pair.push(result);
        }
        setResults(pair);
      }
      calculate().catch(error=>setStatus(error.message));
      return ()=>{cancelled=true;};
    },[job]);
    const time=value=>value==null?"—":yt(value,1)+" s";
    const row=(key,name,read)=>el("tr",{key},el("th",{scope:"row"},name),...results.map((data,index)=>el("td",{key:index},read(data))));
    return el("dialog",{ref,className:"compare-dialog",onCancel:close,"aria-label":"Comparer l’effet de cheminée"},
      el("header",null,el("h2",null,"Effet de cheminée"),el("button",{className:"button",onClick:close},"Fermer")),
      el("p",null,"Même départ et mêmes actions · "+time(job.ticks*SIMULATION_STEP_SECONDS)+
        (job.preview?" · projection sans nouvelle action":" · temps simulé")),
      !results ? el("p",{role:"status"},status) :
      el("table",null,
        el("thead",null,el("tr",null,el("th",null,"Mesure"),el("th",null,"Avec"),el("th",null,"Sans"))),
        el("tbody",null,
          ...results[0].rows.flatMap(({level},i)=>[
            ["pressure","Pression","Pa",2],["temperature","Température","°C",1],
            ["mass","Fumée","g",2],["concentration","Concentration","mg/m³",2]
          ].map(([key,name,unit,digits])=>row(key+i,Xt(level)+" · "+name,data=>yt(data.rows[i][key],digits)+" "+unit))),
          ...results[0].links.map(({name},i)=>row("link"+i,name,data=>yt(data.links[i].rate,3)+" m³/s")),
          row("co","Premier retour du CO sous 20 ppm partout",data=>time(data.goals.co)),
          row("green","Premier retour au vert de la jauge",data=>time(data.goals.green)))),
      el("p",null,"Moyennes par étage pondérées par le volume. Débit positif vers le haut. Un tiret indique un repère non franchi. Résultats pédagogiques."));
  }

  // Settings only. Elapsed time, smoke and display options are not part of the comparison.
  const settingsSignature = scenario => {
    const { view, ...settings } = scenario;
    return JSON.stringify(normalizeOpeningStates(tn(settings)));
  };
  const hasUnsavedSettings = session => settingsSignature(session.scenario) !== session.savedSettings;

  function UnsavedDialog({save,discard,close}) {
    const ref=tt.useRef(null);
    tt.useEffect(()=>ref.current.showModal(),[]);
    return el("dialog",{ref,className:"compare-dialog unsaved-dialog",onCancel:close,"aria-labelledby":"unsaved-title"},
      el("h2",{id:"unsaved-title"},"Réglages non enregistrés"),
      el("p",null,"Tes réglages seront perdus si tu ouvres un autre exercice."),
      el("div",{className:"unsaved-actions"},
        el("button",{className:"button",onClick:close,autoFocus:true},"Annuler"),
        el("button",{className:"button",onClick:discard},"Continuer sans enregistrer"),
        save && el("button",{className:"button save-button",onClick:save},"Enregistrer et continuer")));
  }

  // Name what an edit touches, so that dragging a slider or an item counts as one step.
  function editTarget(before, after, path = []) {
    if (before === after || path.length === 3) return JSON.stringify(before) === JSON.stringify(after) ? [] : [path.join(".")];
    if (!before || !after || typeof before !== "object" || typeof after !== "object") return [path.join(".")];
    return [...new Set([...Object.keys(before), ...Object.keys(after)])]
      .flatMap(key => editTarget(before[key], after[key], [...path, key]));
  }
  const UNDO_LIMIT = 100;
  const UNDO_GROUP_MS = 800;

  const AUTOSAVE_KEY = "ecasmoke-autosave-v1";
  function writeAutosave(session) {
    try {
      if (!session) localStorage.removeItem(AUTOSAVE_KEY);
      else localStorage.setItem(AUTOSAVE_KEY, JSON.stringify({
        scenario: X1(session.scenario), initial: X1(session.initial), presetId: session.presetId,
        savedSettings: session.savedSettings, savedAt: new Date().toISOString(),
      }));
    } catch {
      // The browser may refuse storage. The warning before leaving still applies.
    }
  }
  function readAutosave() {
    try {
      const saved = JSON.parse(localStorage.getItem(AUTOSAVE_KEY));
      if (!saved || typeof saved.savedSettings !== "string") return null;
      return {
        scenario: loadScenarioForLibrary(saved.scenario), initial: loadScenarioForLibrary(saved.initial),
        presetId: presetById(saved.presetId) ? saved.presetId : "",
        savedSettings: saved.savedSettings, savedAt: new Date(saved.savedAt),
      };
    } catch {
      return null;
    }
  }

  const REPORT_ROOMS = 12;
  function reportPeaks(frames, rooms) {
    return rooms.map(room => {
      const values = frames.map(frame => frame.rooms[room.id]);
      const last = values[values.length - 1];
      const max = key => Math.max(...values.map(value => value[key]));
      return { room, smoke: max("smoke"), co: max("co"), temperature: max("meanTemperature"),
        oxygen: Math.min(...values.map(value => value.oxygen)), last };
    }).filter(row => row.smoke >= 1 || row.co >= 1).sort((a, b) => b.smoke - a.smoke);
  }
  function ReportChart({ frames, actions, roomId, measure, title, unit }) {
    const values = frames.map(frame => frame.rooms[roomId][measure]);
    const start = frames[0].time, end = frames[frames.length - 1].time;
    const top = Math.max(1, ...values), bottom = Math.min(0, ...values);
    const x = time => 40 + 270 * (time - start) / Math.max(.1, end - start);
    const y = value => 74 - 66 * (value - bottom) / (top - bottom);
    return el("figure", null,
      el("figcaption", null, title + " (" + unit + ")"),
      el("svg", { viewBox: "0 0 316 90", role: "img", "aria-label": title + ", maximum " + yt(Math.max(...values), 1) + " " + unit },
        el("path", { d: "M40 8H310M40 74H310", stroke: "#ddd" }),
        el("text", { x: 36, y: 12, textAnchor: "end" }, yt(top, top < 100 ? 1 : 0)),
        el("text", { x: 36, y: 77, textAnchor: "end" }, yt(bottom)),
        el("text", { x: 40, y: 88 }, Bo(start)), el("text", { x: 310, y: 88, textAnchor: "end" }, Bo(end)),
        ...actions.filter(action => action.time >= start).map((action, index) =>
          el("path", { key: index, d: "M" + x(action.time) + " 8V74", stroke: "#8a8c90", strokeDasharray: "2 3" })),
        el("polyline", { fill: "none", stroke: "#da1b28", strokeWidth: 1.6,
          points: values.map((value, index) => x(frames[index].time) + "," + y(value)).join(" ") })));
  }
  function ExerciseReport({ scenario, snapshot, history, detectors, notes, image, close }) {
    const heading = tt.useRef(null);
    const [initialNotes] = tt.useState(notes.current);
    tt.useEffect(() => {
      const previous = document.activeElement;
      const closeOnEscape = event => { if (event.key === "Escape") close(); };
      heading.current.focus();
      document.addEventListener("keydown", closeOnEscape);
      return () => {
        document.removeEventListener("keydown", closeOnEscape);
        previous?.focus?.();
      };
    }, []);
    const live = timelineFrame(scenario, snapshot);
    const recorded = history.frames;
    const frames = recorded[recorded.length - 1].time === live.time ? [...recorded.slice(0, -1), live] : [...recorded, live];
    const rooms = scenario.building.rooms;
    const situation = situationLabel(scenario);
    const rows = reportPeaks(frames, rooms);
    const room = rows[0]?.room;
    const env = scenario.environment;
    const level = item => planFloorLabel(scenario, R(item)).split(" · ")[0];
    const print = () => {
      const title = document.title;
      document.title = "ECASMOKE · Débriefing · " + scenario.building.name;
      window.print();
      document.title = title;
    };
    return el("section", { className: "exercise-report", role: "dialog", "aria-modal": true, "aria-labelledby": "report-title" },
      el("div", { className: "report-actions" },
        el("button", { className: "button", onClick: close }, "Fermer"),
        el("button", { className: "button save-button", onClick: print }, "Imprimer ou enregistrer en PDF")),
      el("article", null,
        el("h1", { id: "report-title", tabIndex: -1, ref: heading }, "Rapport de débriefing"),
        el("p", { className: "report-lead" }, [scenario.building.name, situation].filter(Boolean).join(" · ")),
        el("p", null, new Date().toLocaleDateString("fr-CH", { dateStyle: "long" }) + " · Temps simulé " + Bo(snapshot.time) + " · ECASMOKE v" + en),
        el("p", { className: "report-warning" }, "Estimations pédagogiques. Ce rapport ne sert ni à décider d’une intervention, ni à autoriser une réintégration."),
        image && el("img", { src: image, alt: "Plan à " + Bo(snapshot.time) }),
        el("h2", null, "Conditions"),
        el("ul", null,
          ...scenario.fires.map((fire, index) => el("li", { key: fire.id }, "Foyer " + (index + 1) + " · " +
            rooms.find(item => item.id === fire.roomId)?.name + " · " + yt(fire.powerKW) + " kW nominaux · " + (fire.active ? "activé" : "arrêté"))),
          ...scenario.fans.map((fan, index) => el("li", { key: fan.id }, "Ventilateur " + (index + 1) + " · " +
            (Dl.find(model => model.id === fan.model)?.name ?? "Personnalisé") + " · " + (fan.active ? "en marche à " + yt(fan.speed * 100) + " %" : "à l’arrêt"))),
          el("li", null, "Vent " + yt(env.windMPS, 1) + " m/s · extérieur " + yt(env.temperatureC, 1) + " °C · extinction sous " + extinctionLimits(scenario).map(limit => yt(limit, 1)).join(" et ") + " % d’O₂")),
        el("h2", null, "Actions"),
        history.actions.length ? el("table", null,
          el("thead", null, el("tr", null, el("th", null, "Temps"), el("th", null, "Action"))),
          el("tbody", null, ...history.actions.map((action, index) => el("tr", { key: index }, el("td", null, Bo(action.time)), el("td", null, action.label))))) :
          el("p", null, "Aucune action enregistrée depuis le départ."),
        el("h2", null, "Valeurs extrêmes par volume"),
        rows.length ? el("table", { className: "report-values" },
          el("thead", null, el("tr", null, ...["Volume", "Fumée max. mg/m³", "Visibilité min.", "CO max. ppm", "O₂ min. %", "Temp. max. °C", "CO à la fin ppm"].map(name => el("th", { key: name }, name)))),
          el("tbody", null, ...rows.slice(0, REPORT_ROOMS).map(row => el("tr", { key: row.room.id },
            el("th", { scope: "row" }, row.room.name + " · " + level(row.room)), el("td", null, yt(row.smoke, 1)), el("td", null, visibilityLabel(row.smoke / 1000)),
            el("td", null, yt(row.co)), el("td", null, yt(row.oxygen, 1)), el("td", null, yt(row.temperature)), el("td", null, yt(row.last.co)))))) :
          el("p", null, "Aucun volume enfumé."),
        rows.length > REPORT_ROOMS && el("p", null, "Les " + REPORT_ROOMS + " volumes les plus enfumés sur " + rows.length + "."),
        frames[0].time > 0 && el("p", null, "Mesures conservées depuis " + Bo(frames[0].time) + "."),
        detectors.sessions.length > 0 && el(tt.Fragment, null, el("h2", null, "Multigaz"),
          el("ul", null, ...detectors.sessions.flatMap(session => session.segments.map((segment, index) =>
            el("li", { key: session.exerciseId + "-" + index }, session.detectorId.replace(/^detector-/, "D") + " · " + (segment.roomName ?? "Hors volume") + " · " +
              Bo(segment.startS) + " à " + Bo(segment.endS) + " · CO max. " + (segment.peakCOPPM === null ? "—" : yt(segment.peakCOPPM) + " ppm") +
              (segment.firstCrossing ? " · retour sous 20 ppm à " + Bo(segment.firstCrossing.reachedS) : "")))))),
        room && frames.length > 1 && el(tt.Fragment, null, el("h2", null, "Évolution dans le volume le plus enfumé · " + room.name),
          el("div", { className: "report-charts" }, ...[["power", "Puissance effective", "kW"], ["meanTemperature", "Température moyenne", "°C"],
            ["oxygen", "Oxygène", "% vol."], ["co", "CO", "ppm"], ["smoke", "Fumée", "mg/m³"]].map(([measure, title, unit]) =>
            el(ReportChart, { key: measure, frames, actions: history.actions, roomId: room.id, measure, title, unit })))),
        el("h2", null, "Observations"),
        el("div", { className: "report-notes", contentEditable: true, suppressContentEditableWarning: true, role: "textbox", "aria-multiline": true, "aria-label": "Observations",
          onInput: event => { notes.current = event.currentTarget.innerText; } }, initialNotes)));
  }

  const planTools = [
    ["select", "cursor", "Sélection", "S"],
    ["fire", "fire", "+ Foyer", "F"],
    ["fan", "fan", "+ Ventilateur", "V"],
    ["duct", "wind", "Manche à air", "A"],
    ["stop", "shield", "Stop-fumée", "T"],
    ["detector", "detector", "Multigaz", "M"],
  ];
  const shortcuts = Object.fromEntries(planTools.map(([tool,,, key]) => [key.toLowerCase(), tool]));
  shortcuts.h = "pan";

  const EXERCISE_TICKS = Math.round(300 / SIMULATION_STEP_SECONDS);
  // Keep physical state, including the detector Maps. Geometry is immutable between configurations.
  // Samples and crossings are never modified once recorded, so every checkpoint can share them.
  function copyDetectorHistory(history) {
    const copy=new DetectorExerciseHistory(), segments=new Map(), sessions=new Map();
    copy.sessions=history.sessions.map(session=>{
      const next={...session,segments:session.segments.map(segment=>{
        const twin={...segment,samples:segment.samples.slice(),crossings:segment.crossings.slice()};
        segments.set(segment,twin);
        return twin;
      })};
      sessions.set(session,next);
      return next;
    });
    copy.active=new Map(Array.from(history.active,([id,item])=>
      [id,{...item,session:sessions.get(item.session),segment:segments.get(item.segment)}]));
    return copy;
  }
  function copyState({detectorHistory,...state}) {
    return {...structuredClone(state),detectorHistory:copyDetectorHistory(detectorHistory)};
  }
  function checkpoint(engine,log) {
    const {scenario,...state}=engine;
    return {scenario,state:copyState(state),next:log.actions.length};
  }
  function restoreTick(log,points,tick) {
    const point=points.slice().reverse().find(p=>p.state.ticks<=tick);
    const engine=new ji(point?.scenario ?? log.initial);
    if(point) Object.assign(engine,copyState(point.state));
    let next=point?.next ?? 0;
    for (;;) {
      while (log.actions[next]?.tick===engine.ticks) {
        const {changes,openings}=log.actions[next++];
        const scenario=tn(engine.scenario);
        Object.assign(scenario,changes);
        for (const [index,fraction,smokeStop,leakageArea] of openings)
          Object.assign(scenario.building.openings[index],{fraction,smokeStop,leakageArea});
        engine.configure(scenario);
      }
      if(engine.ticks===tick)return engine;
      engine.advance();
    }
  }
  function advanceRecorded(engine,log,points) {
    engine.advance();
    if(engine.ticks%100===0 && typeof structuredClone==="function") {
      points.push(checkpoint(engine,log));
      // Beyond 20 minutes retain one checkpoint per minute for older seeks.
      const expired=engine.ticks-12000;
      if(expired>0 && expired%600!==0) {
        const index=points.findIndex(p=>p.state.ticks===expired);
        if(index>=0)points.splice(index,1);
      }
    }
  }
  // Always leave room ahead of the last computed instant.
  function railDuration(end) {
    return Math.max(900,(Math.floor(end/300)+1)*300);
  }
  function TimeRail({time,end,seek,busy,pause}) {
    const [preview,setPreview]=tt.useState(null);
    const input=tt.useRef(null), frame=tt.useRef(0), dragging=tt.useRef(false), refocus=tt.useRef(false);
    const current=preview ?? time;
    const limit=railDuration(end);
    const ahead=current>end+1e-6;
    tt.useEffect(()=>()=>cancelAnimationFrame(frame.current),[]);
    // The page is inert while the simulation is computed, which drops the keyboard focus.
    tt.useLayoutEffect(()=>{
      if(busy || !refocus.current)return;
      refocus.current=false;
      input.current.focus();
    },[busy]);
    const move=value=>{
      const target=dragging.current && Math.abs(value-end)<limit*0.01 ? end : value;
      setPreview(target);
      // Show computed instants during the drag. Later ones are computed on release.
      cancelAnimationFrame(frame.current);
      const shown=Math.min(target,end);
      if(Math.abs(shown-time)>0.05)frame.current=requestAnimationFrame(()=>seek(shown));
    };
    const release=()=>{
      cancelAnimationFrame(frame.current);
      dragging.current=false;
      setPreview(null);
    };
    const commit=()=>{
      if(preview!==null && Math.abs(preview-time)>0.05) {
        refocus.current=preview>end;
        seek(preview);
      }
      release();
    };
    return el("div",{className:"time-rail"},
      el("span",null,"00:00"),
      el("input",{ref:input,type:"range",min:0,max:limit,step:0.1,value:current,
        style:{"--position":100*current/limit+"%","--available":100*end/limit+"%","--interval":100*300/limit+"%"},
        disabled:busy,"aria-label":"Frise du temps simulé",
        "aria-valuetext":Bo(current)+(ahead ? " · à calculer" : ""),
        title:"Glisser pour aller à un instant. Après le dernier instant calculé, la simulation avance jusqu’au temps choisi.",
        onPointerDown:event=>{
          if(event.button!==0)return;
          pause();
          dragging.current=true;
          event.currentTarget.setPointerCapture(event.pointerId);
        },
        onKeyDown:event=>{
          if(event.key!=="End")return;
          event.preventDefault();
          pause();
          move(end);
        },
        onChange:event=>{pause();move(+event.target.value);},
        onPointerUp:commit,onKeyUp:commit,onBlur:commit,onPointerCancel:release}),
      el("span",null,Bo(limit)),
      preview!==null && el("output",{style:{left:(5+90*current/limit)+"%"}},Bo(current)+(ahead ? " · à calculer" : "")));
  }

  function P1() {
    let [t, e] = (0, tt.useState)(Fb),
      n = (0, tt.useRef)(null);
    n.current || (n.current = new ji(t));
    let l = (0, tt.useRef)(tn(t)),
      checkpoints = tt.useRef([]),
      future = tt.useRef(null),
      fastForward = tt.useRef(null),
      [preparing,prepare] = tt.useState(t.exerciseStart ? 0 : null),
      modeSessions = (0, tt.useRef)({}),
      exerciseLog = tt.useRef({initial:t,actions:[]}),
      [comparison,setComparison] = tt.useState(null),
      savedSettings = tt.useRef(null),
      [pendingOpen,setPendingOpen] = tt.useState(null),
      [recovered,setRecovered] = tt.useState(readAutosave),
      [report,setReport] = tt.useState(null),
      reportNotes = tt.useRef(""),
      edits = tt.useRef({undo:[],redo:[],target:"",at:0}),
      clearEdits = () => { edits.current={undo:[],redo:[],target:"",at:0}; },
      [a, i] = (0, tt.useState)(() => n.current.snapshot()),
      [u, o] = (0, tt.useState)(!1),
      [f, h] = (0, tt.useState)(1),
      [r, s] = (0, tt.useState)("select"),
      [m, g] = (0, tt.useState)(()=>initialSelection(t)),
      [S, T] = (0, tt.useState)(() => initialPlanFloor(t)),
      [selectedPlanBuilding, setPlanBuilding] = (0, tt.useState)(""),
      [planViewRevision, setPlanViewRevision] = (0, tt.useState)(0),
      [C, v] = (0, tt.useState)(() => {
        const preset = startingPresetFor(t);
        if (hiddenPresets.has(preset?.id) || (t.residentialPlan && t.name !== preset?.title)) return "";
        return preset?.id ?? "";
      }),
      [c, p] = (0, tt.useState)("batfan"),
      planTarget = tt.useRef(null),
      planActions = tt.useRef(null),
      [hovered, setHovered] = tt.useState(null),
      onHover = item => setHovered(old => old?.id===item?.id && old?.type===item?.type ? old : item),
      [view, setView] = (0, tt.useState)(() => readView(t.view)),
      updateView = changes => {
        if(changes.mode || changes.orientation || changes.table!==undefined)onHover(null);
        setView(previous => ({ ...previous, ...changes }));
      },
      [preparationCollapsed, setPreparationCollapsed] = (0, tt.useState)(false),
      [inspectorCollapsed, setInspectorCollapsed] = (0, tt.useState)(false),
      w = view.smoke, x = view.flows,
      [U, q] = (0, tt.useState)(null),
      [X, k] = (0, tt.useState)("use"),
      [L, et] = (0, tt.useState)(""),
      [It, nh] = (0, tt.useState)(!1),
      [qe, Ps] = (0, tt.useState)([{ time: 0, c: 0 }]),
      [timelineHistory, setTimelineHistory] = (0, tt.useState)(() => ({
        revision: 0, frames: [timelineFrame(t, a)], actions: [],
      })),
      [trackedRoomId, setTrackedRoomId] = (0, tt.useState)(null),
      Yo = (0, tt.useRef)(null),
      tf = (0, tt.useRef)(null),
      branch = () => {
        if (!future.current) return;
        const tick=n.current.ticks;
        future.current=null;
        checkpoints.current=checkpoints.current.filter(p=>p.state.ticks<=tick);
        exerciseLog.current.actions=exerciseLog.current.actions.filter(action=>action.tick<=tick);
      },
      seek = time => {
        if(preparing!==null)return;
        o(false);
        const tick=Math.round(time/SIMULATION_STEP_SECONDS);
        const last=Math.round((future.current?.end ?? n.current.time)/SIMULATION_STEP_SECONDS);
        if(tick>last) {
          // Continue from the last computed instant with its settings.
          const {history,curve}=future.current ?? {history:timelineHistory,curve:qe};
          if(future.current) {
            n.current=restoreTick(exerciseLog.current,checkpoints.current,last);
            future.current=null;
            e(tn(n.current.scenario));
          }
          fastForward.current={from:n.current.time,ticks:tick,history,curve};
          prepare(n.current.time);
          return;
        }
        future.current ??= {end:n.current.time,history:timelineHistory,curve:qe};
        const {history,curve}=future.current;
        const engine=restoreTick(exerciseLog.current,checkpoints.current,tick);
        n.current=engine;
        clearEdits();
        e(tn(engine.scenario));
        i(engine.snapshot());
        if(m.type!=="room" && m.type!=="opening")
          g({type:"room",id:displayedPlan.building.rooms[0].id});
        s("select");
        const samples=curve.filter(frame=>frame.time<=engine.time);
        Ps(samples.length ? samples : [{time:engine.time,c:Math.max(...engine.masses.map((mass,index)=>1000*mass/roomVolume(engine.scenario.building.rooms[index])))}]);
        const frames=history.frames.filter(frame=>frame.time<=engine.time);
        setTimelineHistory(old=>({revision:old.revision+1,
          frames:frames.length ? frames : [timelineFrame(engine.scenario,engine.snapshot())],
          actions:history.actions.filter(action=>action.time<=engine.time)}));
      },
      togglePlayback = () => {
        if(preparing!==null)return;
        if(!u)branch();
        if (u) i(n.current.snapshot());
        else if (!alarmSound.muted) alarmSound.prepare();
        o(running => !running);
      },
      an = (y, M = !1) => {
        (et(y), nh(M));
      };
    savedSettings.current ??= settingsSignature(t);
    const busy=preparing!==null;
    tt.useEffect(()=>{
      if(!busy)return;
      const engine=n.current;
      const forward=fastForward.current, target=forward?.ticks ?? EXERCISE_TICKS;
      const frames=forward ? forward.history.frames.slice() : [timelineFrame(engine.scenario,engine.snapshot())];
      const curve=forward ? forward.curve.slice() : [{time:0,c:0}];
      let timer;
      function batch(){
        if(engine!==n.current)return;
        const until=performance.now()+24;
        do {
          advanceRecorded(engine,exerciseLog.current,checkpoints.current);
          if(engine.ticks%10===0){
            const frame=timelineFrame(engine.scenario,engine.snapshot());
            frames.push(frame);
            curve.push({time:frame.time,c:Math.max(...Object.values(frame.rooms).map(room=>room.smoke))});
          }
        } while(engine.ticks<target && performance.now()<until);
        if(engine.ticks<target && !forward?.stopped){
          prepare(engine.time);
          timer=setTimeout(batch,0);
          return;
        }
        i(engine.snapshot());
        Ps(curve.slice(-TIMELINE_HISTORY_LIMIT));
        setTimelineHistory(old=>({revision:old.revision+1,frames:frames.slice(-TIMELINE_HISTORY_LIMIT),
          actions:forward?.history.actions ?? []}));
        fastForward.current=null;
        prepare(null);
      }
      timer=setTimeout(batch,0);
      return ()=>clearTimeout(timer);
    },[busy,planViewRevision]);
    const alarmSound = useDetectorAlarmSound(u ? highestDetectorAlarm(t, a) : undefined);
    ((0, tt.useEffect)(() => {
      if (!L) return;
      let y = setTimeout(() => et(""), 6e3);
      return () => clearTimeout(y);
    }, [L]),
      (0, tt.useEffect)(() => {
        if (!u) return;
        let y = 0,
          M = performance.now(),
          H = 0,
          xt = 0,
          il = (En) => {
            ((H += Math.min(0.25, (En - M) / 1e3) * f), (M = En));
            let Go = Math.floor((H + 1e-10) / 0.1);
            for (let index=0; index<Go; index++) advanceRecorded(n.current,exerciseLog.current,checkpoints.current);
            H -= Go * SIMULATION_STEP_SECONDS;
            if (En - xt > 100) {
              let Zi = n.current.snapshot();
              const scenario = n.current.scenario;
              setTimelineHistory(history => {
                const previousTime = history.frames[history.frames.length - 1].time;
                if (Zi.time - previousTime < 1 - 1e-8) return history;
                return { ...history, frames: [...history.frames.slice(1 - TIMELINE_HISTORY_LIMIT), timelineFrame(scenario, Zi)] };
              });
              (i(Zi),
                (xt = En),
                Ps((ki) =>
                  Zi.time - ki[ki.length - 1].time >= 1 - 1e-8
                    ? [
                        ...ki.slice(-1199),
                        {
                          time: Zi.time,
                          c:
                            Math.max(
                              ...Object.values(Zi.rooms).map(
                                (sh) => sh.concentration,
                              ),
                            ) * 1e3,
                        },
                      ]
                    : ki,
                ));
            }
            y = requestAnimationFrame(il);
          };
        return ((y = requestAnimationFrame(il)), () => cancelAnimationFrame(y));
      }, [u, f]));
    let ef = (y, record = true) => {
        if (y.situation === failedVentSituation && y.building.openings.some(port =>
          isFailedRoofVent(y, port) && port.fraction > 0))
          return an("L’exutoire ne fonctionne pas. Il reste fermé.", true);
        for (const fan of y.fans) {
          if (!fan.duct) continue;
          const { error, closedDoor } = ductRoute(y, fan);
          if (closedDoor && n.current.scenario.building.openings.some(port => port.id === closedDoor && port.fraction > 0))
            return an("La porte reste ouverte. Déplace ou retire d’abord la manche qui la traverse.", true);
          if (error) return an(error, true);
        }
        if (It) et("");
        branch();
        const previous = n.current.scenario;
        n.current.configure(y);
        recordExercise(exerciseLog.current,n.current.ticks,previous,n.current.scenario);
        if (n.current.time > 0) {
          const actions = timelineActions(previous, y, n.current.time);
          if (actions.length) setTimelineHistory(history => ({
            ...history, actions: [...history.actions, ...actions].slice(-TIMELINE_HISTORY_LIMIT),
          }));
        }
        if (record) {
          const target=editTarget(t,y).join(), now=performance.now(), {undo,at}=edits.current;
          if (target) {
            const grouped=undo.length>0 && target===edits.current.target && now-at<UNDO_GROUP_MS;
            edits.current={undo:grouped?undo:[...undo,t].slice(-UNDO_LIMIT),redo:[],target,at:now};
          }
        }
        e(y);
        i(n.current.snapshot());
        return true;
      },
      // Settings go back one step. The simulated time and the smoke are kept.
      stepEdit = (from,to) => {
        const target=edits.current[from].at(-1);
        if(!target || !ef(target,false))return;
        edits.current={...edits.current,[from]:edits.current[from].slice(0,-1),[to]:[...edits.current[to],t],target:"",at:0};
        const kept=[...target.fires,...target.fans,...(target.detectors??[]),...target.building.openings,...target.building.rooms];
        const duct=m.type!=="duct" || target.fans.some(fan=>fan.id===m.id && fan.duct && m.index<=(fan.duct.joints?.length??0));
        if(!duct || !kept.some(item=>item.id===m.id))
          g({type:"room",id:target.building.rooms.find(room=>R(room)===S).id});
      },
      undoEdit = () => stepEdit("undo","redo"),
      redoEdit = () => stepEdit("redo","undo"),
      ht = (y) => {
        let M = tn(t);
        (y(M), ef(M));
      },
      updateEnvironment = changes => ht(scenario => {
        Object.assign(scenario.environment, changes);
      }),
      Xi = (y = t) => {
        o(!1);
        clearEdits();
        reportNotes.current = "";
        n.current = new ji(y);
        checkpoints.current=[];
        future.current=null;
        fastForward.current=null;
        prepare(y.exerciseStart ? 0 : null);
        exerciseLog.current = {initial:tn(y),actions:[]};
        const snapshot = n.current.snapshot();
        e(tn(y));
        i(snapshot);
        Ps([{ time: 0, c: 0 }]);
        setTimelineHistory(history => ({
          revision: history.revision + 1, frames: [timelineFrame(y, snapshot)], actions: [],
        }));
      },
      W = t.fans.find((y) => y.id === m.id) ?? t.fans[0] ?? Bi().fans[0],
      al = Qs(W),
      Qt = t.fires.find((y) => y.id === m.id) ?? t.fires[0] ?? Bi().fires[0],
      fireCoSource = t.coModel?.sources.find(source => source.fireId === Qt.id),
      expertMode = Boolean(t.thermalStudy),
      currentMode = expertMode ? "expert" : t.exerciseStart ? "exercise" : "standard",
      visiblePresets = presetsForMode(currentMode),
      startingPreset = displayedPreset(t),
      parkingSection = startingPreset?.id.startsWith("parking-") ?? false,
      activeStudy = expertMode ? legacyThermalStudies[t.thermalStudy] : null,
      backdraftStudy = t.thermalStudy === "backdraft-nist",
      fireReading = a.combustion?.fires[Qt.id],
      planFloors = [...new Set(t.building.rooms.map(R))].sort((a, b) => b - a),
      planGroups = t.residentialPlan === "ferrajo" && S >= 0
        ? [...new Set(t.building.rooms.filter(room => R(room) === S).map(room => room.planBuilding).filter(Boolean))]
        : [],
      planGroup = planGroups.includes(selectedPlanBuilding) ? selectedPlanBuilding : "",
      displayedPlan = tt.useMemo(()=>J1(t, S, planGroup),[t,S,planGroup]),
      listedOpenings = t.building.openings.filter(isListedOpening),
      selectFloor = (floor) => {
        T(floor);
        if ((t.residentialPlan || t.thermalStudy==="rama") && !isDuctPlacementTool(r)) {
          const rooms = t.building.rooms.filter(room => R(room) === floor);
          const room = rooms.find(room => selectedPlanBuilding && room.planBuilding === selectedPlanBuilding) ?? rooms[0];
          g({ type: "room", id: room.id });
        }
      },
      selectRoom = id => {
        const room = t.building.rooms.find(item => item.id === id);
        T(R(room));
        setPlanBuilding(room.planBuilding ?? "");
        g({ type: "room", id });
      },
      openStorey = ({ id, floor }) => {
        T(floor);
        setPlanBuilding("");
        g({ type: "room", id });
        updateView({ storeys: false });
      },
      pickIn3D = ({ type, id, floor }) => {
        if (floor !== S) T(floor);
        g({ type, id });
        if (type === "opening" && !isPermanentlyOpen(t.building.openings.find(port => port.id === id)))
          ht(next => {
            const port = next.building.openings.find(item => item.id === id);
            port.fraction = port.fraction > 0 ? 0 : 1;
          });
      },
      resetPlanView = () => {
        setView(readView());
        setPlanViewRevision(revision => revision + 1);
      },
      currentSession = () => ({ scenario: t, presetId: C, initial: l.current, savedSettings: savedSettings.current }),
      // Ask before running an action that would replace a session with unsaved settings.
      confirmReplace = (open, session = currentSession(), canSave = true) => {
        if (session && hasUnsavedSettings(session)) setPendingOpen({ open, canSave });
        else open();
      },
      // Until the clock runs: at 00:00, or after the first five minutes computed for an exercise.
      heightEditable = () => !u && preparing === null && n.current.ticks * SIMULATION_STEP_SECONDS <= (t.exerciseStart ? 300 : 0),
      openScenario = (scenario, presetId, initial = scenario, mode = currentMode, saved) => {
        if (mode === "exercise" && !scenario.thermalStudy) {
          scenario = {...scenario,exerciseStart:true};
          initial = {...initial,exerciseStart:true};
        }
        et("");
        planTarget.current=null;
        setPlanViewRevision(revision => revision + 1);
        setView(readView(scenario.view));
        v(presetId);
        l.current = tn(withFansOff(initial));
        Xi(withFansOff(scenario));
        savedSettings.current = saved ?? settingsSignature(withFansOff(scenario));
        setTrackedRoomId(null);
        T(initialPlanFloor(scenario));
        setPlanBuilding("");
        g(initialSelection(scenario));
        s("select");
      },
      lf = (id) => {
        const preset = visiblePresets.find(item=>item.id===id);
        confirmReplace(() => openPreset(preset, id));
      },
      // A scenario already open in the other mode lends its building.
      openPreset = (preset, id, situation, mode = currentMode) => {
        const other = modeSessions.current[{ standard: "exercise", exercise: "standard" }[mode]];
        const scenario = preset.create(situation);
        openScenario(other?.presetId === id ? withBuildingOf(scenario, other.scenario) : scenario, id, scenario, mode);
      },
      rememberMode = () => {
        modeSessions.current[currentMode] = currentSession();
      },
      changeMode = (mode) => {
        rememberMode();
        const saved = modeSessions.current[mode];
        if (saved) {
          const shared = saved.presetId && saved.presetId === C;
          openScenario(shared ? withBuildingOf(saved.scenario, t) : saved.scenario, saved.presetId, saved.initial, mode, saved.savedSettings);
        }
        else {
          const preset = presetsForMode(mode)[0];
          openPreset(preset,preset.id,undefined,mode);
        }
        if (mode !== "exercise") an("Mode changé. Simulation remise à zéro.");
      },
      removeSelectedEquipment = () => {
        if (m.type === "duct" && W.id === m.id && W.duct) {
          const next = tn(t);
          const fan = next.fans.find(item => item.id === m.id);
          removeSleeve(fan, m.index);
          if (fan.duct && ductRoute(next,fan).error) {
            an("Ce retrait ferait traverser un obstacle à la manche suivante. Retire d’abord la dernière manche.",true);
            return true;
          }
          ef(next);
          s("select");
          g({type:"room",id:displayedPlan.building.rooms[0].id});
          return true;
        }
        const type = m.type;
        const collection = { fan: "fans", fire: "fires", detector: "detectors" }[type];
        if (!collection || !t[collection]?.some(item => item.id === m.id)) return false;
        ht(scenario => {
          scenario[collection] = scenario[collection].filter(item => item.id !== m.id);
          if (type === "fire" && scenario.coModel)
            scenario.coModel.sources = scenario.coModel.sources.filter(source => source.fireId !== m.id);
        });
        g({ type: "room", id: t.building.rooms.find(room => R(room) === S).id });
        if (isDuctPlacementTool(r)) s("select");
        return true;
      },
      I = t.building.openings.find((y) => y.id === m.id),
      sleevedDoor = I && ductDoors(t).has(I.id),
      Be = t.building.rooms.find((y) => y.id === m.id),
      cellarEntry = Be && isCellarSpace(Be) && planVolumes(displayedPlan.building)
        .find(entry=>entry.members.length>1 && entry.members.includes(Be)),
      selectedDetector = m.type === "detector" ? t.detectors?.find(detector => detector.id === m.id) : undefined,
      jo = a.captures.find((y) => y.fanId === W.id),
      Qi = t.building.openings.find((y) => y.id === jo?.openingId),
      lh = a.flows.find((y) => y.id === jo?.openingId),
      ah =
        Math.max(...Object.values(a.rooms).map((y) => y.concentration)),
      ih =
        a.flows.reduce(
          (y, M) => y + (M.b === null ? M.actualAB : M.a === null ? M.actualBA : 0),
          0,
        ) * 3600,
      uh = () => {
        try {
          let y = X1({ ...t, view });
          F1(`ECASMOKE-v${en}-scenario.json`, y);
          savedSettings.current = settingsSignature(t);
          if (!recovered) writeAutosave(null);
          try {
            (localStorage.setItem(I1, y),
              an("Scénario exporté et conservé sur cet appareil."));
          } catch {
            an(
              "Scénario exporté en JSON. Le stockage du navigateur est indisponible.",
            );
          }
          return true;
        } catch (y) {
          an(y.message, !0);
          return false;
        }
      },
      oh = async (y) => {
        try {
          if (y.size > 1e6) throw new Error("Le fichier dépasse 1 Mo.");
          const scenario = loadScenarioForLibrary(await y.text());
          const mode = scenario.thermalStudy ? "expert" : scenario.exerciseStart ? "exercise" : "standard";
          const id = startingPresetFor(scenario)?.id;
          const presetId = scenario.residentialPlan || hiddenPresets.has(id) ? "" : id ?? "";
          const sameMode = mode === currentMode;
          confirmReplace(() => {
            if (!sameMode) rememberMode();
            openScenario(scenario, presetId,undefined,mode);
            if (!scenario.exerciseStart) an("Scénario chargé. Temps et fumées remis à zéro, ventilateurs à l’arrêt.");
          }, sameMode ? currentSession() : modeSessions.current[mode] ?? null, sameMode);
        } catch (M) {
          an(M.message, !0);
        }
      },
      ch = () => {
        if (!Yo.current) return;
        let y = Yo.current,
          M = document.createElement("canvas");
        const drawn=planLabelCache.get(y.getContext("2d"));
        const visible=new Set(drawn?.labels.map(label=>label.number));
        const extra=planVolumes(displayedPlan.building).filter(entry=>!visible.has(entry.number));
        const lines=extra.map(entry=>[entry.name,entry.area,labelSmoke(entry,a)].filter(Boolean).join("   "));
        const measure=y.getContext("2d");
        measure.save();
        measure.font=PLAN_MEASUREMENT_FONT;
        const cellWidth=Math.ceil(Math.max(280,...lines.map(line=>measure.measureText(line).width+24)));
        measure.restore();
        M.width=Math.max(y.width,600,cellWidth+40);
        const columns=Math.max(1,Math.floor((M.width-40)/cellWidth));
        M.height=y.height+92+Math.ceil(lines.length/columns)*20;
        let H = M.getContext("2d");
        ((H.fillStyle = "#ffffff"),
          H.fillRect(0, 0, M.width, M.height),
          H.drawImage(y, Math.floor((M.width-y.width)/2), 0),
          H.font=PLAN_MEASUREMENT_FONT,
          H.fillStyle="#343436",
          lines.forEach((line,i)=>H.fillText(line,20+(i%columns)*cellWidth,y.height+86+Math.floor(i/columns)*20)),
          (H.fillStyle = "#0b0b0e"),
          (H.font = "600 16px Inter, Arial, sans-serif"),
          H.fillText(
            `ECASMOKE · ${t.building.name} · t = ${yt(a.time, 1)} s`,
            20,
            y.height + 30,
          ),
          (H.fillStyle = "#6d6d6e"),
          (H.font = "12px Inter, Arial, sans-serif"),
          H.fillText(
            "Estimation pédagogique par volumes homogènes. Non utilisable pour une intervention réelle.",
            20,
            y.height + 58,
          ),
          M.toBlob((xt) => {
            if (!xt) return;
            let il = URL.createObjectURL(xt),
              En = document.createElement("a");
            ((En.href = il),
              (En.download = `ECASMOKE-v${en}-plan.png`),
              En.click(),
              setTimeout(() => URL.revokeObjectURL(il), 5e3));
          }, "image/png"),
          an("Image du plan exportée avec le temps et les limites du modèle."));
      };
    // Keep a copy on this device in case the page closes. An unanswered recovery offer is not erased.
    tt.useEffect(() => {
      const timer = setTimeout(() => {
        const session = currentSession();
        if (hasUnsavedSettings(session)) writeAutosave(session);
        else if (!recovered) writeAutosave(null);
      }, 400);
      return () => clearTimeout(timer);
    }, [t, recovered]);
    // The browser shows its own warning when the page is closed or reloaded.
    tt.useEffect(() => {
      const warnBeforeLeaving = event => {
        const sessions = { ...modeSessions.current, [currentMode]: currentSession() };
        if (Object.values(sessions).some(hasUnsavedSettings)) event.preventDefault();
      };
      window.addEventListener("beforeunload", warnBeforeLeaving);
      return () => window.removeEventListener("beforeunload", warnBeforeLeaving);
    }, [t, currentMode]);
    (0, tt.useEffect)(() => {
      const handleShortcuts = (event) => {
        if (event.defaultPrevented || event.isComposing || busy || comparison || pendingOpen || report) return;
        if (event.key === "Escape") {
          q(null);
          s("select");
          return;
        }
        const target = event.target;
        const typing = target?.isContentEditable ||
          target?.closest?.('textarea, input:not([type="range"]):not([type="checkbox"])');
        if (!U && !typing && !event.altKey && (event.ctrlKey || event.metaKey) && /^[zy]$/i.test(event.key)) {
          event.preventDefault();
          if (event.shiftKey || event.key.toLowerCase() === "y") redoEdit();
          else undoEdit();
          return;
        }
        if (U || target?.isContentEditable || event.ctrlKey || event.metaKey || event.altKey ||
          target?.closest?.('textarea, input:not([type="range"]):not([type="checkbox"])')) return;
        const key = event.key.toLowerCase();
        if (hasOwnKey(shortcuts,key)) {
          const tool = shortcuts[key];
          if (tool==="duct" && !t.fans.length) return;
          event.preventDefault();
          if (event.repeat) return;
          s(tool);
          if (tool==="select" && planTarget.current) g(planTarget.current);
          return;
        }
        if (target?.closest?.("input, select")) return;
        if (event.key === "Delete" || event.key === "Backspace") {
          if (!event.repeat && !event.altKey && !event.ctrlKey && !event.metaKey && removeSelectedEquipment())
            event.preventDefault();
          return;
        }
        if (event.code === "Space" && target?.tagName !== "BUTTON") {
          event.preventDefault();
          togglePlayback();
        }
      };
      window.addEventListener("keydown", handleShortcuts);
      return () => window.removeEventListener("keydown", handleShortcuts);
    }, [t, m, S, r, U, u, alarmSound.muted, comparison,busy,pendingOpen,report]);
    const selectedRoomId = (m.type === "room" && Be?.id) || (m.type === "fire" && Qt.roomId) ||
      (selectedDetector && jt(t, selectedDetector.position, R(selectedDetector))?.id);
    (0, tt.useEffect)(() => {
      if (selectedRoomId) setTrackedRoomId(selectedRoomId);
    }, [selectedRoomId, planViewRevision]);
    const defaultTimelineRoomId = t.fires.find(fire => fire.active)?.roomId ??
      (displayedPlan.building.rooms[0] ?? t.building.rooms[0]).id;
    const timelineRoomId = selectedRoomId ||
      (t.building.rooms.some(room => room.id === trackedRoomId) ? trackedRoomId : defaultTimelineRoomId);
    const floorSelect = (0, d.jsx)("select", {
      "aria-label": "Niveau affiché",
      value: S,
      onChange: event => selectFloor(Number(event.target.value)),
      children: planFloors.map(floor => (0, d.jsx)("option", {
        value: floor, children: planFloorLabel(t, floor),
      }, floor)),
    });
    return (0, d.jsxs)("div", {
      className: "app-shell",
      children: [
        pendingOpen && el(UnsavedDialog,{
          close:()=>setPendingOpen(null),
          discard:()=>{setPendingOpen(null);pendingOpen.open();},
          save:pendingOpen.canSave ? ()=>{const saved=uh();setPendingOpen(null);if(saved)pendingOpen.open();} : undefined,
        }),
        report && el(ExerciseReport,{...report,close:()=>setReport(null)}),
        recovered && el("div",{className:"recovery",role:"status"},
          el("span",null,"Des réglages non enregistrés ont été retrouvés"+
            (Number.isNaN(+recovered.savedAt)?"":" ("+recovered.savedAt.toLocaleString("fr-CH",{dateStyle:"short",timeStyle:"short"})+")")+"."),
          el("button",{className:"button save-button",onClick:()=>confirmReplace(()=>{
            const {scenario,presetId,initial,savedSettings:saved}=recovered;
            setRecovered(null);
            openScenario(scenario,presetId,initial,scenario.thermalStudy?"expert":scenario.exerciseStart?"exercise":"standard",saved);
          })},"Reprendre"),
          el("button",{className:"button",onClick:()=>setRecovered(null)},"Ignorer")),
        busy && fastForward.current && el("div",{className:"exercise-preparing is-forward",role:"status"},
          el("div",null,"Calcul jusqu’à "+Bo(fastForward.current.ticks*SIMULATION_STEP_SECONDS)+" · "+Bo(preparing),
            el("progress",{value:preparing-fastForward.current.from,
              max:fastForward.current.ticks*SIMULATION_STEP_SECONDS-fastForward.current.from}),
            el("button",{className:"button",autoFocus:true,
              onClick:()=>{if(fastForward.current)fastForward.current.stopped=true;}},"Arrêter ici"))),
        busy && !fastForward.current && el("div",{className:"exercise-preparing",role:"status"},
          el("div",null,"Préparation de l’exercice · "+Bo(preparing)+" / 05:00",
            el("progress",{value:preparing,max:300}))),
        (0, d.jsxs)("header", {
          className: "app-header",
          children: [
            (0, d.jsxs)("div", {
              className: "brand",
              "aria-label": "ECASMOKE — simulateur de ventilation",
              children: [
                (0, d.jsx)("span", {
                  className: "brand-mark",
                  children: (0, d.jsx)(G, { name: "wind", size: 29 }),
                }),
                (0, d.jsxs)("div", {
                  className: "brand-copy",
                  children: [
                    (0, d.jsxs)("strong", {
                      children: [
                        (0, d.jsx)("span", { children: "ECA" }),
                        "SMOKE",
                      ],
                    }),
                    (0, d.jsxs)("span", {
                      className: "brand-descriptor",
                      children: ["Simulateur de ventilation · v", en],
                    }),
                  ],
                }),
              ],
            }),
            el("h1",{className:"sr-only"},"ECASMOKE, simulateur de ventilation pour les sapeurs-pompiers"),
            (0, d.jsxs)("div", {
              className: "project-actions",
              children: [
                el("button",{className:"button icon-only","aria-label":"Annuler la dernière modification",title:"Annuler (Ctrl+Z)",
                  disabled:busy||!edits.current.undo.length,onClick:undoEdit},el(G,{name:"undo"})),
                el("button",{className:"button icon-only","aria-label":"Rétablir la modification",title:"Rétablir (Ctrl+Maj+Z)",
                  disabled:busy||!edits.current.redo.length,onClick:redoEdit},el(G,{name:"redo"})),
                (0, d.jsxs)("button", {
                  className: "button",
                  onClick: () => tf.current?.click(),
                  children: [
                    (0, d.jsx)(G, { name: "upload", size: 16 }),
                    "Charger",
                  ],
                }),
                (0, d.jsxs)("button", {
                  className: "button save-button",
                  onClick: uh,
                  children: [
                    (0, d.jsx)(G, { name: "save", size: 16 }),
                    "Enregistrer",
                  ],
                }),
                (0, d.jsx)("button", {
                  className: "button icon-only",
                  "aria-label": "Exporter l’image du plan",
                  title: "Exporter le plan en PNG",
                  onClick: ch,
                  children: (0, d.jsx)(G, { name: "image" }),
                }),
                el("button",{className:"button",disabled:busy,title:"Préparer le rapport de débriefing",onClick:()=>{
                  o(false);
                  const live=n.current.snapshot();
                  i(live);
                  setReport({scenario:t,snapshot:live,history:timelineHistory,detectors:n.current.detectorHistory,
                    notes:reportNotes,image:Yo.current?.toDataURL("image/png")});
                }},el(G,{name:"report",size:16}),"Rapport"),
                el("button",{className:"button",title:"Aide et limites du modèle",
                  onClick:()=>{k("use");q("help");}},el(G,{name:"help",size:16}),"Aide"),
                (0, d.jsx)("input", {
                  ref: tf,
                  type: "file",
                  accept: ".json,application/json",
                  hidden: !0,
                  onChange: (y) => {
                    let M = y.target.files?.[0];
                    (M && oh(M), (y.target.value = ""));
                  },
                }),
              ],
            }),
          ],
        }),
        (0, d.jsxs)("div", {
          className: "workspace",
          inert: busy || Boolean(report),
          children: [
            (0, d.jsxs)("aside", {
              id: "left-panel",
              className: "left-panel",
              "data-collapsed": preparationCollapsed,
              children: [
                (0, d.jsx)(PanelHeading, {
                  side: "left",
                  title: "PRÉPARER L’EXERCICE",
                  panelName: "le panneau de préparation",
                  collapsed: preparationCollapsed,
                  onToggle: () => setPreparationCollapsed(collapsed => !collapsed),
                }),
                (0, d.jsxs)("section", {
                  className: "library-section",
                  children: [
                    (0, d.jsxs)("label", {
                      children: [
                        "MODE DE SIMULATION",
                        (0, d.jsxs)("select", {
                          "aria-label": "Mode de simulation",
                          value: currentMode,
                          onChange: (event) => changeMode(event.target.value),
                          children: [
                            (0, d.jsx)("option", {
                              value: "standard",
                              children: "Standard · Flux et fumées",
                            }),
                            (0, d.jsx)("option", {
                              value: "exercise",
                              children: "Exercices · Flux et fumée",
                            }),
                            (0, d.jsx)("option", {
                              value: "expert",
                              children: "Expert · Phénomènes thermiques",
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, d.jsxs)("label", {
                      children: [
                        expertMode ? "PHÉNOMÈNES THERMIQUES" : "SCÉNARIOS DE VENTILATION",
                        (0, d.jsxs)("select", {
                          "aria-label": "Scénario",
                          value: C,
                          onChange: (y) => lf(y.target.value),
                          children: [
                            C === "" && (0, d.jsx)("option", {
                              value: "",
                              disabled: !0,
                              children: t.stackExample || hiddenPresets.has(startingPreset?.id) ? t.name : "Scénario importé",
                            }),
                            visiblePresets.map((y) =>
                              (0, d.jsx)(
                                "option",
                                { value: y.id, children: y.title },
                                y.id,
                              ),
                            ),
                          ],
                        }),
                      ],
                    }),
                    startingPreset && currentMode !== "standard" && (0, d.jsxs)("label", {
                      children: [
                        "SITUATION DE DÉPART",
                        (0, d.jsx)("select", {
                          "aria-label": "Situation de départ",
                          value: t.situation,
                          onChange: event => {
                            const situation = event.target.value;
                            confirmReplace(() => openPreset(startingPreset, startingPreset.id, situation));
                          },
                          children: [
                            !hasOwnKey(startingPreset.situations,t.situation) &&
                              el("option",{value:t.situation,disabled:true,key:"legacy"},"Exercice importé"),
                            ...Object.entries(startingPreset.situations).map(([key, situation]) =>
                            (0, d.jsx)("option", {value: key, children: situation.label}, key),
                          )],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, d.jsxs)("section", {
                  className: "building-section",
                  children: [
                    (0, d.jsxs)("div", {
                      className: "building-card",
                      children: [
                        (0, d.jsx)("div", {
                          className: "building-mini",
                          children: (0, d.jsx)(G, {
                            name: "building",
                            size: 27,
                          }),
                        }),
                        (0, d.jsxs)("div", {
                          children: [
                            (0, d.jsx)("strong", { children: planFloors.length + (planFloors.length === 1 ? " niveau" : " niveaux") }),
                            (0, d.jsxs)("span", {
                              children: [
                                planVolumes(t.building).length,
                                " volumes · ",
                                yt(
                                  t.building.rooms.reduce(
                                    (y, M) => y + roomArea(M),
                                    0,
                                  ),
                                  0,
                                ),
                                " m²",
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, d.jsxs)("label", {
                      className: "floor-badge",
                      children: [
                        (0, d.jsx)(G, { name: "layers", size: 14 }),
                        !preparationCollapsed && floorSelect,
                      ],
                    }),
                    planGroups.length > 0 && (0, d.jsxs)("label", {
                      className: "plan-building-picker",
                      children: [
                        "Bâtiment",
                        (0, d.jsxs)("select", {
                          "aria-label": "Bâtiment affiché",
                          value: planGroup,
                          onChange: event => {
                            const group = event.target.value;
                            setPlanBuilding(group);
                            const room = t.building.rooms.find(room => R(room) === S &&
                              (!group || room.planBuilding === group));
                            if (!isDuctPlacementTool(r)) g({ type: "room", id: room.id });
                          },
                          children: [
                            (0, d.jsx)("option", { value: "", children: "Vue d’ensemble" }),
                            ...planGroups.map(group => (0, d.jsx)("option", {
                              value: group, children: `Bâtiment ${group}`,
                            }, group)),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, d.jsxs)("section", {
                  className: "tools-section",
                  children: [
                    (0, d.jsx)("h2", { children: "OUTILS DU PLAN" }),
                    (0, d.jsx)("div", {
                      className: "tool-grid",
                      children: planTools.map(([y, M, H, xt]) =>
                        (0, d.jsxs)(
                          "button",
                          {
                            className: `tool-button ${(r === "duct-move" ? "duct" : r) === y ? "active" : ""}`,
                            disabled: y === "duct" && t.fans.length === 0,
                            "aria-pressed": (r === "duct-move" ? "duct" : r) === y,
                            "aria-keyshortcuts": xt,
                            onClick: () => s(y),
                            ...(y === "detector" && {
                              draggable: true,
                              onDragStart: event => {
                                event.dataTransfer.setData(DETECTOR_DRAG_TYPE, "multigaz");
                                event.dataTransfer.effectAllowed = "copy";
                              },
                            }),
                            children: [
                              (0, d.jsx)(G, { name: M, size: 19 }),
                              (0, d.jsx)("span", { children: H }),
                              (0, d.jsx)("kbd", { children: xt }),
                            ],
                          },
                          y,
                        ),
                      ),
                    }),
                    (0, d.jsxs)("label", {
                      className: "add-model",
                      children: [
                        "Ventilateur à ajouter",
                        (0, d.jsx)("select", {
                          "aria-label": "Modèle à ajouter",
                          value: c,
                          onChange: (y) => p(y.target.value),
                          children: Dl.map((y) =>
                            (0, d.jsxs)(
                              "option",
                              {
                                value: y.id,
                                children: [
                                  y.name,
                                  " · ",
                                  yt(y.nominalM3H),
                                  " m³/h",
                                ],
                              },
                              y.id,
                            ),
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
                el(ThermalSettings,{scenario:t,floor:S,started:a.time>0 || u,resizable:heightEditable(),edit:updateEnvironment,
                  load:key=>confirmReplace(()=>openScenario(stackDemo(key),"")),
                  resize:height=>{
                    if (!heightEditable()) return;
                    const next=tn(t);
                    resizeLevel(next.building,S,height);
                    Xi(next);
                  }}),
                el(StackPanel,{scenario:t,snapshot:a,view,update:updateView,compare:()=>{
                  o(false);
                  i(n.current.snapshot());
                  setComparison({log:exerciseLog.current,ticks:n.current.ticks||300,preview:!n.current.ticks});
                }}),
                comparison && el(CompareDialog,{job:comparison,close:()=>setComparison(null)}),
                (0, d.jsxs)("section", {
                  className: "equipment-list",
                  children: [
                    (0, d.jsxs)("h2", {
                      children: [
                        "ÉQUIPEMENTS (",
                        t.fans.length,
                        " V / ",
                        t.fires.length,
                        " F",
                        t.detectors?.length > 0 ? ` / ${t.detectors.length} D` : "",
                        ")",
                      ],
                    }),
                    [
                      ...t.fans.map((y, M) => ({
                        type: "fan",
                        id: y.id,
                        floor: R(y),
                        name: `V${M + 1} · ${Dl.find((H) => H.id === y.model)?.name ?? "Personnalisé"}`,
                      })),
                      ...t.fans.flatMap((fan, number) => fan.duct ? ductPoints(fan).slice(1).map((point,index)=>({
                        type:"duct", id:fan.id, index, floor:point.floor, name:"V"+(number+1)+" · Manche à air "+(index+1),
                      })) : []),
                      ...t.fires.map((y, M) => ({
                        type: "fire",
                        id: y.id,
                        floor: R(y),
                        name: y.rama?ramaFireName(y):`F${M + 1} · ${t.building.rooms.find((H) => H.id === y.roomId)?.name}`,
                      })),
                      ...(t.detectors ?? []).map((detector, index) => ({
                        type: "detector",
                        id: detector.id,
                        floor: R(detector),
                        planBuilding: jt(t, detector.position, R(detector))?.planBuilding,
                        name: `D${index + 1} · Multigaz`,
                      })),
                    ].map((y) =>
                      (0, d.jsxs)(
                        "button",
                        {
                          className: m.id === y.id && m.type === y.type && m.index === y.index ? "selected" : "",
                          onClick: () => {
                            (g({ type: y.type, id: y.id, index:y.index }),
                              T(y.floor),
                              s("select"));
                            if (y.type === "detector" && y.planBuilding) setPlanBuilding(y.planBuilding);
                          },
                          children: [
                            (0, d.jsx)(G, {
                              name: y.type === "duct" ? "wind" : y.type,
                              size: 14,
                            }),
                            y.name,
                            (0, d.jsx)("small", { children: Xt(y.floor) }),
                          ],
                        },
                        y.type === "duct" ? y.id+"-duct-"+y.index : y.id,
                      ),
                    ),
                  ],
                }),
                (0, d.jsxs)("section", {
                  className: "opening-section",
                  children: [
                    (0, d.jsxs)("div", {
                      className: "section-title",
                      children: [
                        (0, d.jsx)("h2", { children: "OUVRANTS" }),
                        (0, d.jsxs)("span", {
                          children: [
                            listedOpenings.filter((y) => y.fraction > 0)
                              .length,
                            "/",
                            listedOpenings.length,
                            " ouverts",
                          ],
                        }),
                      ],
                    }),
                    (0, d.jsx)("div", {
                      className: "opening-list",
                      children: (t.residentialPlan ? displayedPlan.building.openings.filter(isListedOpening)
                        : listedOpenings.filter((y) => R(y) === S))
                        .map((y) =>
                          (0, d.jsxs)(
                            "div",
                            {
                              className: `opening-row ${m.type === "opening" && m.id === y.id ? "selected" : ""}`,
                              children: [
                                (0, d.jsxs)("button", {
                                  className: "opening-select",
                                  onClick: () => {
                                    (g({ type: "opening", id: y.id }),
                                      s("select"));
                                  },
                                  title: `Régler : ${y.name}`,
                                  children: [
                                    (0, d.jsx)(G, {
                                      name: y.kind === "door" || isGarageDoor(y) ? "door"
                                        : y.kind === "ramp" ? "arrow" : "window",
                                      size: 16,
                                    }),
                                    (0, d.jsx)("span", {
                                      children: y.name
                                        .replace("Porte de la ", "")
                                        .replace("Porte du ", "")
                                        .replace("Fenêtre de la ", "")
                                        .replace("Fenêtre du ", "")
                                        .replace("Porte d’entrée", "Entrée"),
                                    }),
                                  ],
                                }),
                                isPermanentlyOpen(y)
                                  ? (0, d.jsx)("span", {
                                      className: "opening-state is-open",
                                      children: "Toujours ouvert",
                                    })
                                  : (0, d.jsx)("button", {
                                  className: `opening-state ${y.fraction > 0 ? "is-open" : hasOpeningStateColour(y) ? "is-closed" : ""}`,
                                  "aria-label": `${y.fraction > 0 ? "Fermer" : "Ouvrir"} : ${y.name}`,
                                  onClick: () =>
                                    ht((M) => {
                                      M.building.openings.find(
                                        (H) => H.id === y.id,
                                      ).fraction = y.fraction > 0 ? 0 : 1;
                                    }),
                                  children:
                                    y.fraction === 0
                                      ? "Fermé"
                                      : y.fraction === 1
                                        ? "Ouvert"
                                        : `${Math.round(y.fraction * 100)} %`,
                                }),
                              ],
                            },
                            y.id,
                          ),
                        ),
                    }),
                  ],
                }),
                (0, d.jsxs)("div", {
                  className: "left-bottom",
                  children: [
                    (0, d.jsxs)("button", {
                      className: "text-button",
                      onClick: () => {
                        ((l.current = tn(withFansOff(t))),
                          an(
                            "Configuration de départ mémorisée, sans fumée ni temps écoulé.",
                          ));
                      },
                      children: [
                        (0, d.jsx)(G, { name: "save", size: 15 }),
                        "Mémoriser le départ",
                      ],
                    }),
                    (0, d.jsxs)("button", {
                      className: "text-button",
                      onClick: () => {
                        resetPlanView();
                        (Xi(l.current),
                          T(initialPlanFloor(l.current)),
                          g({
                            type: l.current.fans.length ? "fan" : "room",
                            id:
                              l.current.fans[0]?.id ??
                              l.current.building.rooms[0].id,
                          }),
                          an("Configuration de départ restaurée."));
                      },
                      children: [
                        (0, d.jsx)(G, { name: "reset", size: 15 }),
                        "Restaurer le départ",
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, d.jsxs)("main", {
              className: "main-panel",
              children: [
                (0, d.jsxs)("div", {
                  className: "plan-toolbar",
                  children: [
                    (0, d.jsxs)("div", {
                      children: [
                        (0, d.jsx)("span", {
                          className: "eyebrow",
                          children: "ESPACE DE SIMULATION",
                        }),
                        (0, d.jsxs)("h2", {
                          children: [
                            t.building.name,

                          ],
                        }),
                      ],
                    }),
                    preparationCollapsed && planFloors.length > 1 && (0, d.jsxs)("label", {
                      className: "floor-badge toolbar-floor-picker",
                      children: [(0, d.jsx)(G, { name: "layers", size: 14 }), floorSelect],
                    }),
                    el(ViewControls,{view,update:updateView}),
                  ],
                }),
                (0, d.jsxs)("div", {
                  className: "canvas-wrapper " + ({"3d":"space-only",dual:"dual"}[view.mode]??""),
                  style: view.mode==="dual" ? {gridTemplateColumns:`minmax(0,${view.split}fr) 12px minmax(0,${1-view.split}fr)`} : undefined,
                  children: [
                    (0, d.jsx)($1, {
                      scenario: t,
                      state: a,
                      selected: m,
                      tool: r,
                      floor: S,
                      planBuilding: planGroup,
                      viewRevision: planViewRevision,
                      hovered, onHover, planTarget, planActions,
                      panelsCollapsed: preparationCollapsed && inspectorCollapsed,
                      addModel: c,
                      smoke: w,
                      flux: x,
                      dimensions: view.dimensions,
                      onSelect: g,
                      onChange: ef,
                      onDetectorPlaced: () => s("select"),
                      alarmMuted: alarmSound.muted,
                      onToggleAlarmSound: alarmSound.toggle,
                      onEnvironmentChange: updateEnvironment,
                      onCanvas: (y) => {
                        Yo.current = y;
                      },
                    }),
                    view.mode==="dual" && el(ViewDivider,{key:"divider",view,update:updateView}),
                    view.mode!=="plan" && el(View3D,{scenario:t,state:a,selected:m,tool:r,floor:S,planBuilding:planGroup,
                      viewRevision:planViewRevision,view,update:updateView,floors:planFloors.length,
                      planTarget,planActions,onPick:pickIn3D,onStorey:openStorey}),
                  ],
                }),
                (0, d.jsxs)("div", {
                  className: "plan-legend",
                  children: [
                    (0, d.jsxs)("div", {
                      className: "legend-item",
                      children: [
                        (0, d.jsx)("span", { className: "legend-smoke" }),
                        "Concentration de fumée",
                      ],
                    }),
                    (0, d.jsxs)("div", {
                      className: "smoke-gradient",
                      children: [
                        (0, d.jsx)("span", { children: "Faible" }),
                        (0, d.jsx)("i", {}),
                        (0, d.jsx)("span", { children: "Forte" }),
                      ],
                    }),
                    (0, d.jsxs)("div", {
                      className: "legend-item air natural-flow",
                      children: [
                        (0, d.jsx)(G, { name: "arrow", size: 16 }),
                        "Flux naturel",
                      ],
                    }),
                    (0, d.jsxs)("div", {
                      className: "legend-item air mechanical-flow",
                      children: [
                        (0, d.jsx)(G, { name: "arrow", size: 16 }),
                        "Flux avec ventilateur",
                      ],
                    }),
                    displayedPlan.building.openings.some(opening => opening.kind === "partition") &&
                      (0, d.jsxs)("div", {
                        className: "legend-item",
                        children: [
                          (0, d.jsx)("span", { className: "legend-partition" }),
                          "Cloison de cave ajourée",
                        ],
                      }),
                    el(PlanRoomKey,{plan:displayedPlan,snapshot:a,selected:m,onSelect:id=>g({type:"room",id}),onHover}),
                  ],
                }),
                el(TimeRail,{time:a.time,busy,pause:()=>{if(u)togglePlayback();},
                  end:future.current?.end ?? a.time,seek}),
                (0, d.jsxs)("div", {
                  className: "simulation-controls",
                  children: [
                    (0, d.jsxs)("div", {
                      className: "transport-controls",
                      children: [
                        (0, d.jsxs)("button", {
                          className: `play-button ${u ? "is-running" : ""}`,
                          onClick: togglePlayback,
                          children: [
                            (0, d.jsx)(G, {
                              name: u ? "pause" : "play",
                              size: 17,
                            }),
                            u ? "Pause" : a.time > 0 ? "Reprendre" : "Démarrer",
                          ],
                        }),
                        (0, d.jsx)("button", {
                          className: "reset-button",
                          "aria-label": "Réinitialiser le temps et les fumées",
                          title:
                            t.exerciseStart ? "Recalculer les cinq premières minutes avec les réglages actuels, ventilateurs arrêtés" : "Remettre le temps et les fumées à zéro et arrêter les ventilateurs",
                          onClick: () => Xi(withFansOff(t)),
                          children: (0, d.jsx)(G, { name: "reset", size: 19 }),
                        }),
                        (0, d.jsxs)("div", {
                          className: "time-display",
                          children: [
                            (0, d.jsx)("span", { children: Bo(a.time) }),
                            (0, d.jsx)("small", { children: "TEMPS SIMULÉ" }),
                          ],
                        }),
                        (0, d.jsxs)("label", {
                          className: "speed-control",
                          children: [
                            (0, d.jsx)("span", {
                              className: "sr-only",
                              children: "Vitesse du temps",
                            }),
                            (0, d.jsx)("select", {
                              "aria-label": "Vitesse du temps",
                              value: f,
                              onChange: (y) => h(Number(y.target.value)),
                              children: [1, 5, 10].map((y) =>
                                (0, d.jsxs)(
                                  "option",
                                  {
                                    value: y,
                                    children: [
                                      "×",
                                      y.toString().replace(".", ","),
                                    ],
                                  },
                                  y,
                                ),
                              ),
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, d.jsxs)("div", {
                      className: "view-controls",
                      children: [
                        (0, d.jsxs)("button", {
                          className: w ? "enabled" : "",
                          "aria-label": "Fumées",
                          title: "Afficher ou masquer les fumées",
                          "aria-pressed": w,
                          onClick: () => updateView({ smoke: !w }),
                          children: [
                            (0, d.jsx)(G, { name: "cloud", size: 17 }),
                            (0, d.jsx)("span", { children: "Fumées" }),
                          ],
                        }),
                        (0, d.jsxs)("button", {
                          className: x ? "enabled" : "",
                          "aria-label": "Flux",
                          title: "Afficher ou masquer les flux",
                          "aria-pressed": x,
                          onClick: () => updateView({ flows: !x }),
                          children: [
                            (0, d.jsx)(G, { name: "wind", size: 17 }),
                            (0, d.jsx)("span", { children: "Flux" }),
                          ],
                        }),
                        el("button",{className:"grid-control "+(view.dimensions?"enabled":""),"aria-pressed":view.dimensions,
                          "aria-label":"Cotes",title:"Afficher ou masquer les cotes du plan",disabled:!hasPlanDimensions(t)||view.mode==="3d",
                          onClick:()=>updateView({dimensions:!view.dimensions})},
                          el(G,{name:"ruler",size:17}),el("span",null,"Cotes")),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, d.jsxs)("aside", {
              id: "right-panel",
              className: "right-panel",
              "data-collapsed": inspectorCollapsed,
              children: [
                (0, d.jsx)(PanelHeading, {
                  side: "right",
                  title: "INSPECTEUR",
                  panelName: "l’inspecteur",
                  collapsed: inspectorCollapsed,
                  onToggle: () => setInspectorCollapsed(collapsed => !collapsed),
                }),
                (0, d.jsxs)("div", {
                  className: "inspector-content",
                  children: [
                    (0, d.jsx)(ExerciseGuide, { initial: l.current, snapshot: a }),
                    (0, d.jsx)(SimulationTimeline, {
                      history: timelineHistory,
                      scenario: t,
                      snapshot: a,
                      roomId: timelineRoomId,
                      selectRoom,
                    }),
                    t.thermalStudy==="rama" && el(RamaFireSummary,{scenario:t,snapshot:a,onPick:fire=>{
                      T(R(fire));g({type:"fire",id:fire.id});s("select");
                    }}),
                    activeStudy && (0, d.jsx)(ThermalStudyInspector, {
                      study: activeStudy,
                      backdraft: backdraftStudy,
                      pause: () => o(!1),
                    }, t.thermalStudy),
                    selectedDetector && (0, d.jsx)(DetectorInspector, {
                      detector: selectedDetector,
                      scenario: t,
                      onRemove: removeSelectedEquipment,
                      onApply: (channel, settings) => ht(scenario => {
                        const detector = scenario.detectors.find(item => item.id === selectedDetector.id);
                        (detector.alarms ??= {})[channel] = settings;
                      }),
                    }, selectedDetector.id),
                    m.type === "duct" && W.id === m.id && W.duct &&
                      el("div",{className:"inspector-duct"},
                        el("div",{className:"element-title"},
                          el("span",{className:"element-icon teal"},el(G,{name:"wind",size:23})),
                          el("div",null,el("h2",null,"Manche à air "+(m.index+1)),
                            el("span",null,"Ventilateur "+(t.fans.indexOf(W)+1)+" · "+(W.active?"En marche":"À l’arrêt"))),
                          el(EquipmentActions,{removeLabel:"Supprimer cette manche à air",onRemove:removeSelectedEquipment})),
                        el("button",{className:"button",onClick:()=>g({type:"fan",id:W.id})},"Sélectionner le ventilateur"),
                        el("p",{className:"inspector-hint"},"Débit dans la gaine · "+(al ? yt(Math.abs(lh?.actualNet ?? 0)*3600)+" m³/h" : "Non calculé"))),
                    m.type === "fan" &&
                      t.fans.some((y) => y.id === W.id) &&
                      (0, d.jsxs)(d.Fragment, {
                        children: [
                          (0, d.jsxs)("div", {
                            className: "element-title",
                            children: [
                              (0, d.jsx)("span", {
                                className: "element-icon teal",
                                children: (0, d.jsx)(G, {
                                  name: "fan",
                                  size: 23,
                                }),
                              }),
                              (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsxs)("h2", {
                                    children: [
                                      "Ventilateur ",
                                      t.fans.findIndex((y) => y.id === W.id) +
                                        1,
                                    ],
                                  }),
                                  (0, d.jsxs)("span", {
                                    children: [
                                      W.active ? "En marche · " : "À l’arrêt · ",
                                      Xt(R(W)),
                                    ],
                                  }),
                                ],
                              }),
                              (0, d.jsx)(EquipmentActions, {
                                active: W.active,
                                toggleLabel: "Activer le ventilateur",
                                removeLabel: "Supprimer ce ventilateur",
                                onRemove: removeSelectedEquipment,
                                onToggle: () =>
                                  ht((y) => {
                                    y.fans.find((M) => M.id === W.id).active =
                                      !W.active;
                                  }),
                              }),
                            ],
                          }),
                          (0, d.jsxs)("div", {
                            className: "parameter-group",
                            children: [
                              (0, d.jsx)("h3", {
                                children: "CARACTÉRISTIQUES",
                              }),
                              (0, d.jsxs)("label", {
                                className: "model-field",
                                children: [
                                  "Type de ventilateur",
                                  (0, d.jsxs)("select", {
                                    "aria-label": "Type de ventilateur",
                                    value: W.model ?? "custom",
                                    onChange: (y) => {
                                      let M = Dl.find(
                                        (H) => H.id === y.target.value,
                                      );
                                      ht((H) => {
                                        let xt = H.fans.find(
                                          (il) => il.id === W.id,
                                        );
                                        ((xt.model = M.id),
                                          (xt.nominalM3H = M.nominalM3H),
                                          zn(xt));
                                      });
                                    },
                                    children: [
                                      (0, d.jsx)("option", {
                                        value: "custom",
                                        disabled: !0,
                                        children: "Personnalisé",
                                      }),
                                      Dl.map((y) =>
                                        (0, d.jsxs)(
                                          "option",
                                          {
                                            value: y.id,
                                            children: [
                                              y.name,
                                              " · ",
                                              yt(y.nominalM3H),
                                              " m³/h",
                                            ],
                                          },
                                          y.id,
                                        ),
                                      ),
                                    ],
                                  }),
                                ],
                              }),
                              (0, d.jsx)(Vi, {
                                label: "Débit nominal",
                                value: W.nominalM3H,
                                min: 1e3,
                                max: 5e5,
                                step: 500,
                                unit: "m³/h",
                                onChange: (y) =>
                                  ht((M) => {
                                    let H = M.fans.find((xt) => xt.id === W.id);
                                    H.nominalM3H = y;
                                  }),
                              }),
                              (0, d.jsx)(ll, {
                                label: "Vitesse",
                                value: W.speed * 100,
                                min: 0,
                                max: 100,
                                unit: "%",
                                onChange: (y) =>
                                  ht((M) => {
                                    M.fans.find((H) => H.id === W.id).speed =
                                      y / 100;
                                  }),
                              }),
                              (0, d.jsx)(ll, {
                                label: "Orientation",
                                value: W.angle,
                                min: 0,
                                max: 360,
                                unit: "°",
                                onChange: (y) =>
                                  ht((M) => {
                                    M.fans.find((H) => H.id === W.id).angle = y;
                                  }),
                              }),
                              (0, d.jsx)(ll, {
                                label: "Angle de diffusion",
                                value: W.cone,
                                min: 10,
                                max: 120,
                                unit: "°",
                                onChange: (y) =>
                                  ht((M) => {
                                    M.fans.find((H) => H.id === W.id).cone = y;
                                  }),
                              }),
                            ],
                          }),
                          (0, d.jsxs)("div", {
                            className: "coupling-card",
                            children: [
                              (0, d.jsx)("span", {
                                className: "small-label",
                                children: "CAPTATION DU JET",
                              }),
                              (0, d.jsxs)("strong", {
                                children: [
                                  (0, d.jsx)(G, { name: "door", size: 15 }),
                                  W.duct
                                    ? "Gaine raccordée"
                                    : (Qi?.name ?? "Aucun ouvrant capté"),
                                ],
                              }),
                              (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsx)("span", {
                                    children: W.duct
                                      ? "Débit net dans la gaine"
                                      : "Débit net à cet ouvrant",
                                  }),
                                  (0, d.jsx)("b", {
                                    "data-testid": "effective-flow",
                                    children:
                                      W.duct && !al
                                        ? "Non calculé"
                                        : (0, d.jsxs)(d.Fragment, {
                                            children: [
                                              yt(Math.abs(lh?.actualNet ?? 0) * 3600),
                                              " ",
                                              (0, d.jsx)("small", {
                                                children: "m³/h",
                                              }),
                                            ],
                                          }),
                                  }),
                                ],
                              }),
                              Qi &&
                                (0, d.jsxs)("small", {
                                  children: [
                                    "Distance : ",
                                    yt(
                                      Math.hypot(
                                        W.position.x - Qi.center.x,
                                        W.position.y - Qi.center.y,
                                      ),
                                      1,
                                    ),
                                    " m · Couplage : ",
                                    yt((jo?.coupling ?? 0) * 100),
                                    " %",
                                  ],
                                }),
                              W.duct && al && !jt(t, W.duct.outlet, W.duct.floor) && (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsx)("span", { children: "Fumée extraite" }),
                                  (0, d.jsx)("b", { children: yt((lh?.ab ?? 0) * (a.rooms[lh?.a]?.concentration ?? 0), 2) + " g/s" }),
                                ],
                              }),
                              (0, d.jsx)("p", {
                                children: W.duct
                                  ? "Le calcul tient compte du ventilateur et des pressions aux extrémités. La perte de charge des manches est fixée à zéro."
                                  : "Le débit traversant dépend des ouvrants et de la résistance du parcours.",
                              }),
                            ],
                          }),
                          (0, d.jsx)(DuctControls, {
                            fan: W, scenario: t, onTool: s,
                            onEdit: update => ht(scenario => update(scenario.fans.find(fan => fan.id === W.id))),
                          }),
                          (0, d.jsxs)("p", {
                            className: "inspector-hint",
                            children: [
                              (0, d.jsx)(G, { name: "cursor", size: 14 }),
                              "Glisse le ventilateur sur le plan. 0° = est, 90° = sud.",
                            ],
                          }),
                        ],
                      }),
                    m.type === "fire" &&
                      t.fires.some((y) => y.id === Qt.id) &&
                      (0, d.jsxs)(d.Fragment, {
                        children: [
                          (0, d.jsxs)("div", {
                            className: "element-title",
                            children: [
                              (0, d.jsx)("span", {
                                className: "element-icon orange",
                                children: (0, d.jsx)(G, {
                                  name: "fire",
                                  size: 23,
                                }),
                              }),
                              (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsxs)("h2", {
                                    children: Qt.rama?ramaFireName(Qt):Qt.vehicle?vehicleOf(Qt).name:[
                                      "Foyer ",
                                      t.fires.findIndex((y) => y.id === Qt.id) +
                                        1,
                                    ],
                                  }),
                                  (0, d.jsx)("span", {
                                    children: Qt.rama && inRamaCell(Qt) ? Xt(R(Qt)) : t.building.rooms.find(
                                      (y) => y.id === Qt.roomId,
                                    )?.name,
                                  }),
                                ],
                              }),
                              (0, d.jsx)(EquipmentActions, {
                                active: Qt.active,
                                toggleLabel: "Activer le foyer",
                                removeLabel: "Supprimer ce foyer",
                                onRemove: removeSelectedEquipment,
                                onToggle: () =>
                                  ht((y) => {
                                    y.fires.find((M) => M.id === Qt.id).active =
                                      !Qt.active;
                                  }),
                              }),
                            ],
                          }),
                          Qt.rama && el(RamaFireSettings,{fire:Qt,reading:fireReading,
                            door:t.building.openings.find(port=>port.id===ramaIsolationDoor),
                            toggleDoor:()=>ht(scenario=>{
                              const door=scenario.building.openings.find(port=>port.id===ramaIsolationDoor);
                              door.fraction=door.fraction>0?0:1;
                            }),
                            edit:changes=>ht(scenario=>
                            Object.assign(scenario.fires.find(f=>f.id===Qt.id).rama,changes))}),
                          Qt.vehicle && el(VehicleFireData,{fire:Qt,reading:fireReading}),
                          usesUpholstery(Qt) && el(UpholsteryFireData,{fire:Qt,environment:t.environment}),
                          (0, d.jsxs)("div", {
                            className: "parameter-group",
                            children: [
                              (0, d.jsx)("h3", {
                                children: Qt.vehicle ? "DÉPART DU FEU" : "PRODUCTION DU FOYER",
                              }),
                              !Qt.vehicle && (0, d.jsx)(Vi, {
                                label: "Puissance nominale",
                                value: Qt.powerKW,
                                min: 0,
                                max: 3e3,
                                step: 100,
                                unit: "kW",
                                onChange: (y) =>
                                  ht((M) => {
                                    const fire = M.fires.find((H) => H.id === Qt.id);
                                    fire.powerKW = y;
                                    // The soot yield of furniture is per MJ: smoke follows the power.
                                    if (usesUpholstery(fire)) fire.smokeGPS = upholsterySmokeGPS(y);
                                  }),
                              }),
                              !usesPallets(Qt) && !Qt.vehicle && (0, d.jsx)(ll, {
                                label: "Fumée nominale",
                                value: Qt.smokeGPS,
                                min: 0,
                                max: MAX_SMOKE_GPS,
                                step: 0.05,
                                unit: "g/s",
                                onChange: (y) =>
                                  ht((M) => {
                                    M.fires.find(
                                      (H) => H.id === Qt.id,
                                    ).smokeGPS = y;
                                  }),
                              }),
                              !usesPallets(Qt) && !Qt.vehicle && (0, d.jsx)(Vi, {
                                label: "Réserve initiale de combustible",
                                value: Qt.fuelMJ ?? DEFAULT_FUEL_MJ,
                                min: 0,
                                max: MAX_FUEL_MJ,
                                unit: "MJ",
                                onChange: (value) =>
                                  ht((scenario) => {
                                    scenario.fires.find((fire) => fire.id === Qt.id).fuelMJ = value;
                                  }),
                              }),
                              (0, d.jsx)(Vi, {
                                label: "Déclenchement à t =",
                                value: Qt.delay,
                                min: 0,
                                max: 3600,
                                unit: "s",
                                onChange: (y) =>
                                  ht((M) => {
                                    M.fires.find((H) => H.id === Qt.id).delay =
                                      y;
                                  }),
                              }),
                            ],
                          }),
                          !usesPallets(Qt) && !Qt.vehicle && (0, d.jsxs)("section", {
                            className: "parameter-group",
                            children: [
                              (0, d.jsx)("h3", { children: "ÉMISSIONS DE CO" }),
                              (0, d.jsx)("p", {
                                className: "inspector-hint",
                                title: fireCoSource?.reference,
                                children: fireCoSource
                                  ? `Débit fixe du profil · ${yt(fireCoSource.emissionGPerS, 4)} g/s`
                                  : `Profil d’exercice automatique · ${yt(Qt.powerKW * nominalCoGPerKJ(Qt), 4)} g/s à la puissance réglée et à l’air libre (${usesUpholstery(Qt) ? "mobilier rembourré" : "exemple propane du guide NIST FDS"}). Le rendement augmente quand l’oxygène baisse.`,
                              }),
                              (0, d.jsx)("button", {
                                className: "button",
                                disabled: !fireCoSource && Qt.powerKW <= 0,
                                children: fireCoSource ? "Revenir au profil automatique" : "Fixer le débit du profil CO",
                                onClick: () => ht(scenario => {
                                  if (fireCoSource) {
                                    scenario.coModel.sources = scenario.coModel.sources.filter(source => source.fireId !== Qt.id);
                                    if (!scenario.coModel.sources.length) delete scenario.coModel;
                                  } else {
                                    (scenario.coModel ??= { sources: [] }).sources.push(createCoSource(Qt));
                                  }
                                }),
                              }),
                            ],
                          }),
                          fireReading &&
                            (0, d.jsxs)("div", {
                              className: "parameter-group",
                              children: [
                                (0, d.jsx)("h3", { children: "COMBUSTION · DERNIER PAS" }),
                                (0, d.jsx)("div", {
                                  className: "room-data",
                                  children: [
                                    ["Puissance effective", `${yt(fireReading.powerKW, 1)} kW`],
                                    ["Débit de fumée estimé", `${yt(fireReading.smokeGPS, 3)} g/s`],
                                    ...(Qt.rama?[
                                      ["Chaleur vers le local",yt(fireReading.roomHeatKW,1)+" kW"],
                                      ["Fumée vers le local",yt(fireReading.roomSmokeGPS,3)+" g/s"],
                                      ["Débit de CO estimé",yt(fireReading.coGPS,3)+" g/s"],
                                      ["CO du volume",yt(a.rooms[Qt.roomId].coPPM,1)+" ppm"],
                                      ...(Qt.rama.closed?[["Rejet direct dehors",yt(fireReading.smokeGPS-fireReading.roomSmokeGPS,3)+" g/s"]]:[]),
                                    ]:[]),
                                    ...(Qt.vehicle?[
                                      ["Débit de CO estimé",yt(fireReading.coGPS,3)+" g/s"],
                                      ["CO du volume",yt(a.rooms[Qt.roomId].coPPM,1)+" ppm"],
                                    ]:[]),
                                    ["Oxygène dans le local", `${yt(a.rooms[Qt.roomId].oxygenVolumePercent, 1)} % vol.`],
                                    ["Combustible restant", `${yt(fireReading.fuelRemainingMJ, 1)} MJ`],
                                  ].map(([label, value]) =>
                                    (0, d.jsxs)("div", {
                                      children: [
                                        (0, d.jsx)("span", { children: label }),
                                        (0, d.jsx)("b", { children: value }),
                                      ],
                                    }, label),
                                  ),
                                }),
                              ],
                            }),
                          expertMode && fireReading && (0, d.jsx)(ThermalInspector, {
                            reading: a.rooms[Qt.roomId],
                            flashoverIndicator: !backdraftStudy,
                          }, Qt.roomId),
                          (0, d.jsxs)("div", {
                            className: "info-card",
                            children: [
                              (0, d.jsx)(G, { name: "fire", size: 18 }),
                              (0, d.jsx)("p", {
                                children: Qt.active
                                  ? a.time < Qt.delay
                                    ? `Foyer en attente jusqu’à ${Bo(Qt.delay)}.`
                                    : fireReading?.fuelRemainingMJ === 0
                                      ? "Réserve de combustible épuisée."
                                      : fireReading?.embers
                                      ? "Flammes éteintes par manque d’air. Les braises produisent encore du CO. Une arrivée d’air peut relancer le feu."
                                      : "Foyer activé. Les paramètres peuvent être modifiés en cours d’exercice."
                                  : "Foyer éteint. La fumée présente continue de circuler.",
                              }),
                            ],
                          }),
                          (0, d.jsx)("p", {
                            className: "inspector-hint",
                            children: "Les valeurs nominales sont des réglages de référence. Les valeurs effectives varient selon l’oxygène et le combustible. Glisse le foyer pour changer de pièce.",
                          }),
                        ],
                      }),
                    m.type === "opening" &&
                      I &&
                      (0, d.jsxs)(d.Fragment, {
                        children: [
                          (0, d.jsxs)("div", {
                            className: "element-title",
                            children: [
                              (0, d.jsx)("span", {
                                className: "element-icon teal",
                                children: (0, d.jsx)(G, {
                                  name: I.kind === "partition" ? "building" : I.kind === "door" || isGarageDoor(I) ? "door" : "window",
                                  size: 23,
                                }),
                              }),
                              (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsx)("h2", { children: I.name }),
                                  (0, d.jsxs)("span", {
                                    children: [
                                      I.kind === "door" || isGarageDoor(I)
                                        ? "Porte"
                                        : I.kind === "window"
                                          ? "Fenêtre"
                                          : I.kind === "roof"
                                            ? "Exutoire en toiture"
                                            : I.kind === "lightwell"
                                              ? "Saut-de-loup"
                                              : I.kind === "partition" ? "Cloison perméable" : "Communication verticale",
                                      " · ",
                                      yt(I.width, 1),
                                      " × ",
                                      yt(I.height, 1),
                                      " m",
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, d.jsxs)("div", {
                            className: "parameter-group",
                            children: [
                              (0, d.jsx)("h3", {
                                children: I.kind === "partition" ? "PASSAGE DE L’AIR ET DES FUMÉES" : "ÉTAT DE L’OUVRANT",
                              }),
                              canInstallSmokeStop(t, I) &&
                                (0, d.jsxs)("div", {
                                  className: "stop-controls",
                                  children: [
                                    (0, d.jsx)("button", {
                                      className: "button",
                                      onClick: () =>
                                        ht((y) => {
                                          let M = y.building.openings.find(
                                            (H) => H.id === I.id,
                                          );
                                          M.smokeStop !== void 0
                                            ? delete M.smokeStop
                                            : (M.smokeStop = 0.75);
                                        }),
                                      children:
                                        I.smokeStop !== void 0
                                          ? "Retirer le stop-fumée"
                                          : "Poser un stop-fumée",
                                    }),
                                    I.smokeStop !== void 0 && (isBlindDoor(I) || !sleevedDoor || !I.a || !I.b) &&
                                      (0, d.jsx)(ll, {
                                        label: sleevedDoor || isBlindDoor(I) ? "Réduction de l’entrée d’air" : "Réduction des échanges",
                                        value: I.smokeStop * 100,
                                        min: 0,
                                        max: 100,
                                        unit: "%",
                                        onChange: (y) =>
                                          ht((M) => {
                                            M.building.openings.find(
                                              (H) => H.id === I.id,
                                            ).smokeStop = y / 100;
                                          }),
                                      }),
                                    (0, d.jsx)("p", {
                                      children:
                                        isBlindDoor(I) && I.smokeStop !== undefined
                                          ? "La fumée ne passe plus du local vers le parking. L’air du parking peut entrer dans le local pour alimenter l’extraction."
                                          : sleevedDoor && I.smokeStop !== undefined
                                          ? I.a && I.b
                                            ? "Le stop-fumée bloque les échanges autour de la manche."
                                            : "Seule la manche peut évacuer la fumée ici. L’air extérieur peut encore entrer sous le stop-fumée selon le réglage."
                                          : "À 75 %, il reste 25 % de la conductance à pression identique. Le réseau recalcule les débits.",
                                    }),
                                  ],
                                }),
                              isPermanentlyOpen(I) && (0, d.jsx)("p", {
                                className: "inspector-hint",
                                children: I.kind === "partition"
                                  ? `Passage permanent entre les lattes · ${yt(I.porosity * 100)} % de section libre.`
                                  : I.route
                                    ? `Communication permanente · dénivelé ${yt(I.rise,1)} m · développé estimé ${yt(I.runM,1)} m.`
                                    : I.a && I.b ? "Passage intérieur permanent." : "Toujours ouvert · ouverture permanente vers l’extérieur.",
                              }),
                              !isPermanentlyOpen(I) && (0, d.jsxs)("div", {
                                className: "binary-buttons",
                                children: [
                                  (0, d.jsx)("button", {
                                    className: I.fraction === 0 ? "active" : "",
                                    style: I.fraction === 0 && hasOpeningStateColour(I)
                                      ? { background: openingStateColour(I) } : undefined,
                                    onClick: () =>
                                      ht((y) => {
                                        y.building.openings.find(
                                          (M) => M.id === I.id,
                                        ).fraction = 0;
                                      }),
                                    children: "Fermé",
                                  }),
                                  (0, d.jsx)("button", {
                                    className: I.fraction === 1 ? "active" : "",
                                    style: I.fraction === 1 && hasOpeningStateColour(I)
                                      ? { background: openingStateColour(I) } : undefined,
                                    onClick: () =>
                                      ht((y) => {
                                        y.building.openings.find(
                                          (M) => M.id === I.id,
                                        ).fraction = 1;
                                      }),
                                    children: "Ouvert",
                                  }),
                                ],
                              }),
                              !isPermanentlyOpen(I) && !isLiftDoor(I, t.building.rooms) && (0, d.jsx)(ll, {
                                label: "Ouverture partielle",
                                value: I.fraction * 100,
                                min: 0,
                                max: 100,
                                unit: "%",
                                onChange: (y) =>
                                  ht((M) => {
                                    M.building.openings.find(
                                      (H) => H.id === I.id,
                                    ).fraction = y / 100;
                                  }),
                              }),
                            ],
                          }),
                          (0, d.jsxs)("div", {
                            className: "coupling-card",
                            children: [
                              (0, d.jsx)("span", {
                                className: "small-label",
                                children: "ÉCHANGES CALCULÉS",
                              }),
                              (() => {
                                let y = a.flows.find((H) => H.id === I.id),
                                  M = (H) =>
                                    H === null
                                      ? "Extérieur"
                                      : t.building.rooms.find(
                                          (xt) => xt.id === H,
                                        ).name;
                                const smoke = outgoingSmoke(I, y, a.rooms);
                                return (0, d.jsxs)(d.Fragment, {
                                  children: [
                                    (0, d.jsxs)("strong", {
                                      children: [M(I.a), " ↔ ", M(I.b)],
                                    }),
                                    (0, d.jsxs)("div", {
                                      children: [
                                        (0, d.jsx)("span", {
                                          children: "Débit net",
                                        }),
                                        (0, d.jsxs)("b", {
                                          children: [
                                            yt(Math.abs(y.actualNet) * 3600),
                                            " ",
                                            (0, d.jsx)("small", {
                                              children: "m³/h",
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, d.jsxs)("div", {
                                      children: [
                                        (0, d.jsx)("span", {
                                          children: "Contre-courant thermique",
                                        }),
                                        (0, d.jsxs)("b", {
                                          children: [
                                            yt(Math.min(y.actualAB,y.actualBA) * 3600),
                                            " ",
                                            (0, d.jsx)("small", {
                                              children: "m³/h / sens",
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    el("div",null,el("span",null,"Débit massique net"),
                                      el("b",null,yt(Math.abs(y.kgS),3)+" kg/s")),
                                    smoke && (0, d.jsxs)("div", {
                                      children: [
                                        (0, d.jsx)("span", { children: "Fumée sortante" }),
                                        (0, d.jsx)("b", { children: smokeConcentrationLabel(smoke.concentration) }),
                                      ],
                                    }),
                                    (0, d.jsx)("p", {
                                      children:
                                        I.fraction === 0 && I.leakageArea === 0
                                          ? "Aucun passage de fumée par cet ouvrant fermé."
                                          : Math.abs(y.actualNet) < 0.005
                                            ? "Pas de débit net significatif ; un échange thermique reste possible."
                                            : `Sens net : ${M(y.actualNet > 0 ? I.a : I.b)} → ${M(y.actualNet > 0 ? I.b : I.a)}.`,
                                    }),
                                  ],
                                });
                              })(),
                            ],
                          }),
                        ],
                      }),
                    m.type === "room" &&
                      Be &&
                      (0, d.jsxs)(d.Fragment, {
                        children: [
                          (0, d.jsxs)("div", {
                            className: "element-title",
                            children: [
                              (0, d.jsx)("span", {
                                className: "element-icon teal",
                                children: (0, d.jsx)(G, {
                                  name: "building",
                                  size: 22,
                                }),
                              }),
                              (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsx)("h2", { children: Be.name }),
                                  (0, d.jsx)("span", {
                                    children: expertMode ? "Couches thermiques estimées" : "Volume homogène",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, d.jsxs)("div", {
                            className: "room-data room-properties",
                            children: [
                              cellarEntry && el("div",null,el("span",null,cellarEntry.name+" · surface totale"),el("b",null,cellarEntry.area)),
                              (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsx)("span", { children: "Oxygène" }),
                                  (0, d.jsx)("b", {
                                    children: `${yt(a.rooms[Be.id].oxygenVolumePercent, 1)} % vol.`,
                                  }),
                                ],
                              }),
                              (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsx)("span", {
                                    children: Be.westRecess || Be.outline ? "Dimensions hors tout" : "Dimensions",
                                  }),
                                  (0, d.jsxs)("b", {
                                    children: [
                                      yt(Be.width, 1),
                                      " × ",
                                      yt(Be.depth, 1),
                                      " m",
                                    ],
                                  }),
                                ],
                              }),
                              (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsx)("span", { children: cellarEntry ? "Surface sélectionnée" : "Surface au sol" }),
                                  (0, d.jsx)("b", {
                                    children: `${yt(roomArea(Be), 1)} m²`,
                                  }),
                                ],
                              }),
                              (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsx)("span", { children: "Hauteur sous plafond (HSP)" }),
                                  (0, d.jsx)("b", { children: `${yt(Be.height, 2)} m` }),
                                ],
                              }),
                              (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsx)("span", { children: "Volume" }),
                                  (0, d.jsxs)("b", {
                                    children: [
                                      yt(roomVolume(Be), 1),
                                      " m³",
                                    ],
                                  }),
                                ],
                              }),
                              (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsx)("span", { children: "Fumée" }),
                                  (0, d.jsx)("b", { children: smokeConcentrationLabel(a.rooms[Be.id].concentration) }),
                                ],
                              }),
                              el("div",{title:"Distance estimée pour un repère réfléchissant, à partir des suies"},
                                el("span",null,"Visibilité estimée"),
                                el("b",null,visibilityLabel(a.rooms[Be.id].concentration))),
                              !expertMode && (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsx)("span", {
                                    children: "Température moyenne du local",
                                  }),
                                  (0, d.jsxs)("b", {
                                    children: [
                                      yt(a.rooms[Be.id].temperatureC, 1),
                                      " °C",
                                    ],
                                  }),
                                ],
                              }),
                              (0, d.jsxs)("div", {
                                children: [
                                  (0, d.jsx)("span", {
                                    children: "Pression relative",
                                  }),
                                  (0, d.jsxs)("b", {
                                    children: [
                                      yt(a.rooms[Be.id].pressurePa, 2),
                                      " Pa",
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          expertMode
                            ? (0, d.jsx)(ThermalInspector, {
                                reading: a.rooms[Be.id],
                                flashoverIndicator: !backdraftStudy,
                              }, Be.id)
                            : (0, d.jsx)("p", {
                                className: "inspector-hint",
                                children: "Valeurs moyennes sur la pièce entière.",
                              }),
                        ],
                      }),
                    (0, d.jsxs)("section", {
                      className: "live-measures",
                      children: [
                        (0, d.jsxs)("div", {
                          className: "measure-heading",
                          children: [
                            (0, d.jsx)("h3", { children: "MESURES CALCULÉES" }),
                            (0, d.jsxs)("span", {
                              className: u ? "running-label" : "",
                              children: [
                                (0, d.jsx)("i", {}),
                                u
                                  ? "En cours"
                                  : a.time > 0
                                    ? "En pause"
                                    : "Prêt",
                              ],
                            }),
                          ],
                        }),
                        (0, d.jsxs)("div", {
                          className: "measure-cards",
                          children: [
                            (0, d.jsxs)("div", {
                              children: [
                                (0, d.jsx)("span", {
                                  children: "Fumée présente",
                                }),
                                (0, d.jsxs)("strong", {
                                  "data-testid": "smoke-mass",
                                  children: [
                                    yt(a.massG, 1),
                                    (0, d.jsx)("small", { children: "g" }),
                                  ],
                                }),
                              ],
                            }),
                            (0, d.jsxs)("div", {
                              children: [
                                (0, d.jsx)("span", {
                                  children: "Concentration max. actuelle",
                                }),
                                (0, d.jsxs)("strong", {
                                  "data-testid": "peak-concentration",
                                  children: [
                                    formatSmokeConcentration(ah),
                                    (0, d.jsx)("small", { children: SMOKE_CONCENTRATION_UNIT }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, d.jsx)(DetectorExerciseSummary, { history: n.current.detectorHistory }),
                        (0, d.jsxs)("div", {
                          className: "chart-heading",
                          children: [
                            (0, d.jsx)("span", {
                              children: "Concentration maximale",
                            }),
                            (0, d.jsx)("small", { children: SMOKE_CONCENTRATION_UNIT }),
                          ],
                        }),
                        (0, d.jsxs)("svg", {
                          className: "sparkline",
                          viewBox: "0 0 240 68",
                          role: "img",
                          "aria-label":
                            "Évolution calculée de la concentration maximale",
                          children: [
                            (0, d.jsx)("path", {
                              d: "M0 58H240M0 30H240M0 2H240",
                              stroke: "#e6e6e6",
                              strokeDasharray: "3 4",
                            }),
                            (() => {
                              let y = Math.max(1, ...qe.map((H) => H.c)),
                                M = qe
                                  .map(
                                    (H) =>
                                      `${((H.time - qe[0].time) / Math.max(1, qe[qe.length - 1].time - qe[0].time)) * 240},${58 - (H.c / y) * 54}`,
                                  )
                                  .join(" ");
                              return (0, d.jsxs)(d.Fragment, {
                                children: [
                                  (0, d.jsx)("polygon", {
                                    points: `0,58 ${M} 240,58`,
                                    fill: "#da1b280d",
                                  }),
                                  (0, d.jsx)("polyline", {
                                    points: M || "0,58 240,58",
                                    fill: "none",
                                    stroke: "#da1b28",
                                    strokeWidth: "2",
                                  }),
                                ],
                              });
                            })(),
                          ],
                        }),
                        (0, d.jsxs)("div", {
                          className: "chart-axis",
                          children: [
                            (0, d.jsx)("span", { children: Bo(qe[0].time) }),
                            (0, d.jsx)("span", {
                              children: Bo(qe[qe.length - 1].time),
                            }),
                          ],
                        }),
                        (0, d.jsxs)("div", {
                          className: "exhaust-measure",
                          children: [
                            (0, d.jsx)(G, { name: "wind", size: 16 }),
                            (0, d.jsx)("span", {
                              children: "Évacuation extérieure",
                            }),
                            (0, d.jsxs)("b", {
                              children: [
                                yt(ih),
                                " ",
                                (0, d.jsx)("small", { children: "m³/h" }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, d.jsxs)("footer", {
          className: "status-bar",
          children: [
            (0, d.jsxs)("div", {
              children: [
                (0, d.jsx)("span", {
                  className: `status-dot ${u ? "running" : ""}`,
                }),
                u
                  ? "Simulation en cours"
                  : a.time > 0
                    ? "Simulation en pause"
                    : "Prêt à simuler",
                (0, d.jsx)("i", {}),
                a.converged ? "Moteur local · pas fixe 0,1 s" :
                  el("strong",{role:"alert"},"Pressions non convergées · débits suspendus"),
              ],
            }),
            (0, d.jsxs)("div", {
              children: [
                (0, d.jsx)("span", { children: "100 % local, sans connexion ni compte" }),
              ],
            }),
          ],
        }),
        L &&
          (0, d.jsxs)("div", {
            className: `toast ${It ? "error" : ""}`,
            role: It ? "alert" : "status",
            children: [
              (0, d.jsx)(G, { name: It ? "help" : "check", size: 17 }),
              L,
              (0, d.jsx)("button", {
                "aria-label": "Fermer le message",
                onClick: () => et(""),
                children: (0, d.jsx)(G, { name: "close", size: 15 }),
              }),
            ],
          }),
        U &&
          (0, d.jsx)("div", {
            className: "modal-backdrop",
            onClick: (y) => {
              y.target === y.currentTarget && q(null);
            },
            children: (0, d.jsxs)("div", {
              className: "modal",
              role: "dialog",
              "aria-modal": "true",
              "aria-labelledby": "modal-title",
              onKeyDown: (y) => {
                if (y.key !== "Tab") return;
                let M = Array.from(
                    y.currentTarget.querySelectorAll(
                      "button, input, select, a[href]",
                    ),
                  ),
                  H = M[0],
                  xt = M[M.length - 1];
                y.shiftKey && document.activeElement === H
                  ? (y.preventDefault(), xt?.focus())
                  : !y.shiftKey &&
                    document.activeElement === xt &&
                    (y.preventDefault(), H?.focus());
              },
              children: [
                (0, d.jsxs)("div", {
                  className: "modal-header",
                  children: [
                    (0, d.jsxs)("div", {
                      children: [
                        (0, d.jsxs)("span", {
                          className: "eyebrow",
                          children: [
                            "ECASMOKE v",
                            en,
                            " / ATELIER DE VENTILATION",
                          ],
                        }),
                        (0, d.jsx)("h2", {
                          id: "modal-title",
                          children: "Comprendre le simulateur",
                        }),
                      ],
                    }),
                    (0, d.jsx)("button", {
                      autoFocus: !0,
                      "aria-label": "Fermer la fenêtre",
                      onClick: () => q(null),
                      children: (0, d.jsx)(G, { name: "close", size: 21 }),
                    }),
                  ],
                }),
                (0, d.jsxs)(d.Fragment, {
                      children: [
                        (0, d.jsx)("div", {
                          className: "modal-tabs",
                          children: [
                            ["use", "Prise en main"],
                            ["physics", "Limites du modèle"],
                            ["scope", "Périmètre"],
                          ].map(([y, M]) =>
                            (0, d.jsx)(
                              "button",
                              {
                                className: X === y ? "active" : "",
                                onClick: () => k(y),
                                children: M,
                              },
                              y,
                            ),
                          ),
                        }),
                        (0, d.jsxs)("div", {
                          className: "modal-body",
                          children: [
                            X === "use" &&
                              (0, d.jsxs)(d.Fragment, {
                                children: [
                                  (0, d.jsx)("h3", {
                                    children: "Un premier exercice",
                                  }),
                                  (0, d.jsxs)("ol", {
                                    children: [
                                      (0, d.jsx)("li", {
                                        children:
                                          "Démarre la simulation. Le foyer produit de la fumée dans la chambre 1.",
                                      }),
                                      (0, d.jsx)("li", {
                                        children:
                                          "Observe le couloir. Les échanges thermiques transportent la fumée à travers la porte ouverte.",
                                      }),
                                      (0, d.jsx)("li", {
                                        children:
                                          "Ouvre la fenêtre de la chambre 1 sur le plan ou dans la liste. Compare le débit réel à l’entrée.",
                                      }),
                                      (0, d.jsx)("li", {
                                        children:
                                          "Ferme la porte de la chambre, oriente le ventilateur ou change sa vitesse. Observe les nouveaux cheminements.",
                                      }),
                                    ],
                                  }),
                                  (0, d.jsx)("h3", {
                                    children: "Lire les étiquettes",
                                  }),
                                  (0, d.jsx)("p", {
                                    children: "Clique sur une pièce pour afficher son nom et sa surface. Dans les petites pièces, un numéro renvoie à la marge du plan ou à la liste Locaux. Ouvre cette liste sous le plan pour lire les noms complets et sélectionner une pièce.",
                                  }),
                                  (0, d.jsx)("h3", {
                                    children: "Regarder en 3D",
                                  }),
                                  (0, d.jsx)("p", {
                                    children: "Glisse pour tourner autour de la maquette et utilise la molette pour zoomer. Immeuble montre tous les niveaux. Clique sur un étage pour l’ouvrir. Sur un étage, les portes, les fenêtres et les équipements se manipulent comme sur le plan.",
                                  }),
                                  (0, d.jsx)("h3", {
                                    children: "Manipuler le plan",
                                  }),
                                  (0, d.jsx)("p", {
                                    children:
                                      "Clique sur un ouvrant pour l’ouvrir ou le fermer. Sélectionne-le dans la liste pour régler une ouverture partielle. Clique sur Vent pour régler la vitesse, la direction et la température extérieure. Glisse un équipement sélectionné pour le déplacer. Dépose le Multigaz dans un volume pour afficher ses lectures. La molette règle le zoom. La touche H active le déplacement de la vue.",
                                  }),
                                  (0, d.jsxs)("p", {
                                    children: [
                                      (0, d.jsx)("b", { children: "Espace" }),
                                      " : démarrer/pause · ",
                                      (0, d.jsx)("b", { children: "S" }),
                                      " : sélection · ",
                                      (0, d.jsx)("b", { children: "F" }),
                                      " : foyer · ",
                                      (0, d.jsx)("b", { children: "V" }),
                                      " : ventilateur · ",
                                      (0, d.jsx)("b", { children: "A" }),
                                      " : manche à air · ",
                                      (0, d.jsx)("b", { children: "T" }),
                                      " : stop-fumée · ",
                                      (0, d.jsx)("b", { children: "M" }),
                                      " : multigaz · ",
                                      (0, d.jsx)("b", { children: "H" }),
                                      " : déplacer · ",
                                      (0, d.jsx)("b", { children: "Ctrl+Z" }),
                                      " : annuler un réglage.",
                                    ],
                                  }),
                                  (0, d.jsx)("h3", {
                                    children: "Reproduire une situation",
                                  }),
                                  (0, d.jsx)("p", {
                                    children:
                                      "« Réinitialiser » efface le temps et les fumées en conservant les réglages. « Mémoriser le départ » conserve une configuration sans fumée. « Restaurer le départ » revient à cette configuration. Le JSON contient la géométrie et tous les réglages ; il ne constitue pas un instantané des fumées.",
                                  }),
                                ],
                              }),
                            X === "physics" &&
                              (0, d.jsxs)(d.Fragment, {
                                children: [
                                  (0, d.jsxs)("div", {
                                    className: "model-warning",
                                    children: [
                                      (0, d.jsx)(G, {
                                        name: "shield",
                                        size: 20,
                                      }),
                                      (0, d.jsxs)("p", {
                                        children: [
                                          "Estimations pédagogiques. Ne pas utiliser pour décider d’une tactique d’intervention réelle. Ce modèle n’est pas une CFD (",
                                          (0, d.jsx)("em", { children: "Computational Fluid Dynamics" }),
                                          ") validée.",
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, d.jsx)("h3", {
                                    children: "Ce qui est calculé",
                                  }),
                                  (0, d.jsx)("p", {
                                    children:
                                      "Le calcul des flux et du transport de fumée considère chaque pièce comme un volume parfaitement mélangé. Le réseau équilibre les débits massiques. Les flux suivent une loi d’orifice avec un coefficient de décharge réglable de 0,62 par défaut. Le moteur combine les pressions du ventilateur, du vent et de la colonne d’air à la hauteur de chaque ouverture. Le modèle applique un vent uniforme à l’ensemble du bâtiment.",
                                  }),
                                  (0, d.jsx)("p", {
                                    children:
                                      "Le ventilateur utilise une courbe pression/débit simplifiée. Sa distance, son orientation, son cône et les murs déterminent l’ouvrant capté. Son débit nominal n’est jamais imposé au bâtiment.",
                                  }),
                                  (0, d.jsx)("p", {
                                    children:
                                      "Le transport de fumée utilise les concentrations des volumes donneurs et conserve la masse, en comptabilisant la fumée évacuée. Des tranches horizontales permettent aux courants de traverser simultanément une porte dans les deux sens. Le bilan de masse peut être nul même si les volumes diffèrent.",
                                  }),
                                  (0, d.jsx)("h3", {
                                    children: "Limites à retenir",
                                  }),
                                  (0, d.jsx)("p", {
                                    children: "Dans tous les scénarios, la puissance dépend de l’oxygène et de la réserve de combustible. Sous 16 % vol. d’oxygène pour le mobilier rembourré et 12 % pour les autres foyers, réglables dans Conditions thermiques, les flammes s’arrêtent et des braises subsistent à 2 % de la puissance au plus. Entre 18 et 12 % vol., le rendement en CO passe progressivement de sa valeur à l’air libre à 0,24 g par gramme de combustible, moyenne d’essais après embrasement généralisé. Le foyer standard représente du mobilier rembourré : 3,5 g de suie et 2 g de CO par MJ à l’air libre, valeurs publiées sans étalonnage. Dans un parking, un foyer ajouté garde l’ancien profil. Un débit de CO fixé à la main ne suit pas cette loi. La visibilité est estimée pour un repère réfléchissant à partir des suies. L’oxygène affiché est exprimé en pourcentage du volume. En réglage manuel, le rendement en fumée varie selon une loi illustrative.",
                                  }),
                                  expertMode && (0, d.jsx)("p", {
                                    children: "Pour les nouveaux foyers RAMA sur palettes, la puissance de référence passe de 0 à 1 % en 10 s puis suit une croissance quadratique jusqu’à 100 s. Elle décroît en fin de réserve. L’oxygène peut limiter la puissance à chaque phase. Le profil Palette EURO extrapole les essais NIST/NRC sur des palettes de pin de 16 kg à des palettes de 25 kg. Il retient 5,9 % de résidus et, par kg consommé, 17,2 MJ, 3,3 g de suies et 31 g de CO. Le rendement en suies reste fixe. Celui du CO augmente quand l’oxygène baisse. Les valeurs ne sont pas calibrées au RAMA.",
                                  }),
                                  expertMode && (0, d.jsx)("p", {
                                    children:
                                      "Le mode Expert estime deux températures par pièce et le flux radiatif au centre du sol à partir de couches d’épaisseur fixe. Les flux d’air utilisent la température moyenne. Les repères thermiques constituent un indicateur pédagogique sans déclenchement automatique de la combustion des surfaces.",
                                  }),
                                  expertMode && (0, d.jsx)("p", {
                                    children:
                                      "Le modèle ne calcule ni toxicité, ni pyrolyse séparée, ni backdraft, ni propagation du feu, ni extinction par l’eau. Une reprise calculée après réouverture illustre l’effet de l’apport d’air sur un foyer encore activé.",
                                  }),
                                  (0, d.jsx)("p", {
                                    children:
                                      "Le traceur de fumée n’ajoute pas de volume gazeux. L’extérieur est un réservoir d’air propre sans réaspiration. Les coefficients du ventilateur et des échanges thermiques sont illustratifs et non calibrés sur un matériel ou un essai réel.",
                                  }),
                                  (0, d.jsx)("p", {
                                    children:
                                      "Le plan représente la concentration moyenne. En vue 3D, le voile de fumée s’étend sous le plafond et s’assombrit avec la concentration. Sa hauteur est illustrative. Deux courants opposés peuvent transporter les fumées dans une cage ouverte même si le débit massique net est nul. La pression relative est donnée à mi-hauteur du local. Les plans neutres sont estimés par colonne et peuvent être multiples ou absents.",
                                  }),
                                  (0, d.jsx)("h3", {
                                    children: "Contrôles numériques en cours",
                                  }),
                                  (0, d.jsxs)("p", {
                                    children: [
                                      "Erreur de bilan de fumée : ",
                                      a.massErrorG.toExponential(2),
                                      " g.",
                                      (0, d.jsx)("br", {}),
                                      "Résidu maximal du bilan massique en kg/s · ",
                                      a.massResidualKgS.toExponential(2),
                                      (0, d.jsx)("br", {}),
                                      `Erreur de bilan d’oxygène : ${a.combustion.oxygenErrorKg.toExponential(2)} kg.`,
                                    ],
                                  }),
                                ],
                              }),
                            X === "scope" &&
                              (0, d.jsxs)(d.Fragment, {
                                children: [
                                  (0, d.jsxs)("h3", {
                                    children: ["ECASMOKE v", en],
                                  }),
                                  (0, d.jsx)("p", {
                                    children: expertMode
                                      ? "Dans la situation A du RAMA, seul le foyer isolé est activé, porte fermée, avec deux palettes EURO. Règle la charge avec − et + dans l’inspecteur. Dans Foyers du RAMA, sélectionne le foyer ouvert pour l’activer séparément. Le profil Manuel permet de régler la réserve, les fumées et le CO."
                                      : currentMode==="exercise"
                                      ? "En mode Exercices, chaque scénario commence par un foyer en situation A. Le moteur simule cinq minutes puis se met en pause. La situation B, lorsqu’elle existe, propose un autre départ avec foyer."
                                      : "En Standard, chaque scénario s’ouvre sans foyer, portes fermées. Dans le scénario 06, les portes coupe-feu sont ouvertes. Ajoute toi-même le foyer et les ventilateurs. Les situations avec foyer se choisissent en mode Exercices. Les scénarios sont numérotés de 01 à 06. Les scénarios masqués restent accessibles en chargeant un exercice enregistré.",
                                  }),
                                  (0, d.jsx)("h3", { children: "Utilisation" }),
                                  (0, d.jsx)("p", {
                                    children:
                                      "S sélectionne l’objet sous le pointeur ou active la sélection. F ajoute un foyer, V un ventilateur, A une manche à air, T un stop-fumée et M un multigaz. Les minuscules fonctionnent aussi. Tous les ventilateurs sont éteints au départ, y compris après chargement ou réinitialisation. Sélectionne un ventilateur et active son interrupteur dans l’inspecteur. Le stop-fumée se pose sur une porte avec une réduction réglable, 75 % par défaut. Les outils + ajoutent un équipement à chaque clic. L’outil Sélection déplace un équipement existant. La liste Équipements permet de sélectionner, régler et supprimer chacun d’eux. Avec Manche à air, chaque clic prolonge la gaine. Ouvre les portes sur le trajet puis clique au-delà de la façade pour extraire la fumée. La porte et la manche peuvent évacuer de la fumée simultanément selon les débits. Un stop-fumée sur une porte traversée bloque la sortie par cette porte. Seule la manche peut alors y évacuer la fumée, ventilateur en marche. Les boutons Plan 2D, Coupe verticale et Double vue partagent le même exercice. Déplace la ligne A-A ou B-B en double vue. Calques permet de retrouver le tableau des volumes. Le mobilier est graphique. Les cloisons et portes des appartements délimitent les volumes du moteur.",
                                  }),
                                  (0, d.jsx)("h3", { children: "Limites" }),
                                  (0, d.jsxs)("p", {
                                    children: [
                                      "Un stop-fumée réduit la conductance de passage et les échanges thermiques ; le réseau recalcule ensuite ses pressions. Les débits nominaux des quatre types sont ceux fournis pour cet exercice. Pression maximale générique de 80 Pa et échanges verticaux simplifiés, sans calibration constructeur. Le calcul suppose des manches à air sans perte de charge. Chaque niveau de parking est un volume ouvert unique, avec deux cages séparées ; les détails de poteaux et véhicules ne sont pas résolus. Les places de 2,5 × 5 m et l’allée de 6 m sont des dimensions d’exercice, sans validation réglementaire. Le modèle n’est pas une CFD (",
                                      (0, d.jsx)("em", { children: "Computational Fluid Dynamics" }),
                                      ") validée.",
                                    ],
                                  }),
                                  (0, d.jsx)("p", {
                                    children:
                                      "Dans Conditions thermiques, sélectionne une démonstration. Ouvre Effet de cheminée pour comparer deux relectures avec et sans tirage. Au départ, la comparaison se projette à 30 secondes. Pendant un exercice, elle reprend les mêmes actions jusqu’à la pause. L’éditeur de murs, les courbes constructeur vérifiées et les installateurs natifs restent à développer. Le HTML fonctionne hors ligne et les anciens scénarios restent importables.",
                                  }),
                                  (0, d.jsx)("button", {
                                    className: "button",
                                    onClick: () => {
                                      (lf(C || t.residentialPlan || visiblePresets[0].id), q(null));
                                    },
                                    children: "Recharger le scénario fourni",
                                  }),
                                ],
                              }),
                          ],
                        }),
                      ],
                    }),
              ],
            }),
          }),
      ],
    });
  }
  var Is = Pt(He(), 1);
  (0, eh.createRoot)(document.getElementById("root")).render(
    (0, Is.jsx)(th.default.StrictMode, { children: (0, Is.jsx)(P1, {}) }),
  );
})();
