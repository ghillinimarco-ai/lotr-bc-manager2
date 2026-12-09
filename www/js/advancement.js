
/* ==================================================
   CHARACTER ADVANCEMENT ENGINE
   Phase 11.2A - Pending advancement management
   ================================================== */

(function () {
    'use strict';

    const XP_STEP = 5;

    function xpValue(value) {
        const n = Number(value);

        return Number.isSafeInteger(n) && n >= 0
            ? n
            : 0;
    }

    function pending(unit) {
        if (!unit) return 0;

        if (
            Number.isSafeInteger(unit.advPending) &&
            unit.advPending >= 0
        ) {
            return unit.advPending;
        }

        // Compatibility with existing saved characters.
        return unit.lvUp ? 1 : 0;
    }

    function setPending(unit, value) {
        if (!unit) return 0;

        unit.advPending = xpValue(value);
        unit.lvUp = unit.advPending > 0;

        return unit.advPending;
    }

    function updateXP(unit, value) {
        if (!unit) return 0;

        const previous = xpValue(unit.xp);
        const next = xpValue(value);

        const previousLevel = Math.floor(previous / XP_STEP);
        const nextLevel = Math.floor(next / XP_STEP);

        const difference = nextLevel - previousLevel;

        const count = Math.max(
            0,
            pending(unit) + difference
        );

        unit.xp = next;

        setPending(unit, count);

        return Math.max(0, difference);
    }

    function addXP(unit, amount) {
        if (!unit) return 0;

        return updateXP(
            unit,
            xpValue(unit.xp) + xpValue(amount)
        );
    }

    function completeOne(unit) {
        const count = pending(unit);

        if (count === 0) return false;

        setPending(unit, count - 1);

        return true;
    }

    function hasPending(armyData) {
        if (!armyData) return false;

        const heroes = Array.isArray(armyData.h)
            ? armyData.h
            : [];

        const troops = Array.isArray(armyData.t)
            ? armyData.t
            : [];

        return heroes.concat(troops).some(function (unit) {
            return unit &&
                (unit.model || unit.name) &&
                pending(unit) > 0;
        });
    }

    function totalPending(armyData) {
        if (!armyData) return 0;

        const heroes = Array.isArray(armyData.h)
            ? armyData.h
            : [];

        const troops = Array.isArray(armyData.t)
            ? armyData.t
            : [];

        return heroes.concat(troops).reduce(function (total, unit) {
            if (!unit || !(unit.model || unit.name)) {
                return total;
            }

            return total + pending(unit);
        }, 0);
    }

    window.BCAdvancement = Object.freeze({
        XP_STEP,
        pending,
        setPending,
        updateXP,
        addXP,
        completeOne,
        hasPending,
        totalPending
    });

})();
