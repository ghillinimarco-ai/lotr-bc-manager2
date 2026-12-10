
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

    /* HERO PROMOTION AND PATH SELECTION */

    function addUniqueSlot(slots, value) {
        if (!value || slots.includes(value)) return;

        const index = slots.indexOf('');

        if (index >= 0) {
            slots[index] = value;
        } else {
            slots.push(value);
        }
    }

    function applyInitialPath(hero, path) {
        if (!Object.keys(D.paths).includes(path)) {
            return false;
        }

        hero.path = path;

        const action = 'Heroic ' + path;

        if (D.heroic.includes(action)) {
            addUniqueSlot(hero.g.ha, action);
        }

        if (path === 'Channeling') {
            const spell = D.spells.find(function (value) {
                return value.startsWith('Wither (');
            });

            if (spell) {
                addUniqueSlot(hero.g.spl, spell);
            }
        }

        return true;
    }

    function promoteToHero(unit, path, consumeAdvance) {
        const index = S.t.indexOf(unit);

        if (index < 0 || !unit.model) return false;

        if (consumeAdvance && pending(unit) === 0) {
            return false;
        }

        const hero = Object.assign(newH(), unit);

        hero.rank = '';
        hero.pre = 0;
        
        hero.mod = Array.from({length: 9}, function (_, i) {
            return Number(
                Array.isArray(unit.mod) ? unit.mod[i] : 0
            ) || 0;
        });

        hero.mfw = [1, 1, 1];
        hero.g = mk(HS);

        Object.keys(HS).forEach(function (key) {
            const old = unit.g && unit.g[key];

            if (!Array.isArray(old)) return;

            const values = old.filter(Boolean);

            while (values.length < HS[key][1]) {
                values.push('');
            }

            hero.g[key] = values;
        });

        if (!applyInitialPath(hero, path)) {
            return false;
        }

        setPending(
            hero,
            pending(unit) - (consumeAdvance ? 1 : 0)
        );

        delete hero.bt;
        hero.bx = [];
        hero.kl = 0;

        const oldHeroes = S.h.slice();
        const oldTroops = S.t.slice();
        const oldDirty = S.tDirty;

        let position = S.h.findIndex(emp);

        if (position < 0) {
            position = S.h.length;
            S.h.push(hero);
        } else {
            S.h[position] = hero;
        }

        S.t.splice(index, 1);
        S.tDirty = true;

        if (!save()) {
            S.h = oldHeroes;
            S.t = oldTroops;
            S.tDirty = oldDirty;

            toast('Promozione non salvata. Riprova.');
            return false;
        }

        Object.keys(OP).forEach(function (key) {
            if (
                key.startsWith('t.') ||
                key.startsWith('h.' + position + '.')
            ) {
                delete OP[key];
            }
        });

        tab = 'h';
        render();
        scrollTo(0, 0);

        toast('Promozione a eroe completata!');

        return true;
    }

    function openHeroPromotion(unit, consumeAdvance) {
        if (!unit || !unit.model) {
            toast('Seleziona prima il profilo base.');
            return;
        }

        const armyData = S;
        const previous = document.getElementById('bcPathModal');

        if (previous) previous.remove();

        const overlay = document.createElement('div');

        overlay.className = 'mdl';
        overlay.id = 'bcPathModal';

        const options = Object.keys(D.paths).map(function (path) {
            return '<option value="' + esc(path) + '">' +
                'Path of ' + esc(path) +
                '</option>';
        }).join('');

        overlay.innerHTML =
            '<div class="mb" role="dialog" aria-modal="true">' +
            '<h3>Promozione a eroe</h3>' +
            '<p>' + esc(unit.name || unit.model) + '</p>' +
            '<label>Scegli il Path del tuo eroe</label>' +
            '<select id="bcHeroPath">' +
            '<option value="">Seleziona un Path</option>' +
            options +
            '</select>' +
            '<p>+1 Might · +1 Will · +1 Fate</p>' +
            '<div>' +
            '<button class="btn" data-path-action="cancel">Annulla</button>' +
            '<button class="btn pri" data-path-action="confirm">Conferma promozione</button>' +
            '</div></div>';

        overlay.addEventListener('click', function (event) {
            event.stopPropagation();

            const button = event.target.closest('[data-path-action]');

            if (!button) return;

            if (button.dataset.pathAction === 'cancel') {
                overlay.remove();
                return;
            }

            const path = overlay.querySelector('#bcHeroPath').value;

            if (!path) {
                toast('Seleziona un Path.');
                return;
            }

            if (S !== armyData || !S.t.includes(unit)) {
                overlay.remove();
                toast('Personaggio non disponibile.');
                return;
            }

            if (promoteToHero(unit, path, consumeAdvance)) {
                overlay.remove();
            }
        });

        document.body.appendChild(overlay);
    }


    
    window.BCAdvancement = Object.freeze({
        XP_STEP,
        pending,
        setPending,
        updateXP,
        addXP,
        completeOne,
        hasPending,
        totalPending,
        applyInitialPath,
        promoteToHero,
        openHeroPromotion
    });

})();

