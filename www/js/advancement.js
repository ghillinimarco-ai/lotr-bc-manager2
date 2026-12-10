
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

        if (!unit.lvUp) {
            delete unit.advTroopRoll;
        }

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
        delete hero.advTroopRoll;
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


    

    /* TROOP ADVANCEMENT ENGINE */

    function troopGear(unit) {
        return (unit.g.bw || [])
            .concat(unit.g.aw || [])
            .filter(Boolean);
    }

    function modelMatches(model, source) {
        const name = String(model).toLowerCase();
        const base = String(source).toLowerCase();

        return name === base ||
            name.startsWith(base + ' with ') ||
            (
                base === 'galadhrim warrior' &&
                name.startsWith(base + ' elven spear')
            );
    }

    function getTroopPromotions(unit) {
        const rules = BCPromotionData[S.bc] || [];
        const gear = troopGear(unit);

        const company = D.bcs.find(function (b) {
            return b.id === S.bc;
        });

        const models = company ? company.models : [];
        const options = [];
        const unresolved = [];

        rules.forEach(function (rule) {
            const [source, required, target, granted = []] = rule;

            if (!modelMatches(unit.model, source)) return;

            if (!required.every(function (item) {
                return gear.includes(item);
            })) return;

            if (granted.length && granted.every(function (item) {
                return gear.includes(item);
            })) return;

            let candidates = models.filter(function (model) {
                return modelMatches(model, target);
            });

            // Explicit promotion allowed by the Mirkwood chart.
            if (
                S.bc === 'Mirkwood' &&
                target === 'Fell Warg' &&
                D.profiles[target]
            ) {
                candidates = [target];
            }

            candidates = candidates.filter(function (model) {
                return Array.isArray(D.profiles[model]) &&
                    (
                        Array.isArray(D.bwbase[model]) ||
                        model === 'Fell Warg'
                    );
            });

            if (!candidates.length) {
                unresolved.push(target);
                return;
            }

            candidates.forEach(function (model) {
                const base = (D.bwbase[model] || []).slice();

                granted.forEach(function (item) {
                    if (!base.includes(item)) base.push(item);
                });

                if (model === unit.model && !granted.length) return;

                const key = model + '|' + granted.join('|');

                if (options.some(function (item) {
                    return item.key === key;
                })) return;

                options.push({
                    key,
                    model,
                    base,
                    granted
                });
            });
        });

        return {options, unresolved};
    }

    function finishTroop(unit, change) {
        if (!S.t.includes(unit) || pending(unit) === 0) {
            return false;
        }

        const previous = Object.assign({}, unit);
        const oldDirty = S.tDirty;

        if (typeof change === 'function') {
            change();
        }

        completeOne(unit);
        delete unit.advTroopRoll;

        S.tDirty = true;

        if (!save()) {
            Object.keys(unit).forEach(function (key) {
                delete unit[key];
            });

            Object.assign(unit, previous);
            S.tDirty = oldDirty;

            toast('Avanzamento non salvato. Riprova.');
            return false;
        }

        render();

        return true;
    }

    function applyTroopPromotion(unit, option) {
        return finishTroop(unit, function () {
            const base = option.base.slice();

            const additional = (unit.g.aw || [])
                .filter(Boolean)
                .filter(function (item) {
                    return !base.includes(item);
                });

            while (base.length < TS.bw[1]) {
                base.push('');
            }

            while (additional.length < TS.aw[1]) {
                additional.push('');
            }

            unit.model = option.model;

            unit.g = Object.assign({}, unit.g, {
                bw: base,
                aw: additional
            });

            unit.bwa = 1;
            delete unit.bt;
        });
    }

    function improveTroop(unit) {
        return finishTroop(unit, function () {
            const mod = Array.from({length: 9}, function (_, i) {
                return Number(
                    Array.isArray(unit.mod) ? unit.mod[i] : 0
                ) || 0;
            });

            const base = D.profiles[unit.model];

            [7, 8].forEach(function (index) {
                if (
                    base &&
                    Number.isFinite(base[index]) &&
                    base[index] - mod[index] > 3
                ) {
                    mod[index]++;
                }
            });

            unit.mod = mod;
        });
    }

    function openTroopAdvancement(unit) {
        if (!unit || pending(unit) === 0) return;

        if (!unit.model) {
            toast('Seleziona prima il profilo base.');
            return;
        }

        if (unit.inj) {
            toast('Risolvi prima le ferite del personaggio.');
            return;
        }

        const armyData = S;
        const previous = document.getElementById('bcTroopModal');

        if (previous) previous.remove();

        const overlay = document.createElement('div');

        overlay.className = 'mdl';
        overlay.id = 'bcTroopModal';

        const roll = unit.advTroopRoll;
        const validRoll = Number.isInteger(roll) &&
            roll >= 1 && roll <= 6;

        const result = getTroopPromotions(unit);
        const options = result.options;

        let html =
            '<div class="mb" role="dialog" aria-modal="true">' +
            '<h3>Avanzamento truppa</h3>' +
            '<p><b>' + esc(unit.name || unit.model) + '</b></p>' +
            '<p>' + pending(unit) + ' avanzamenti pendenti</p>';

        function button(action, label, primary) {
            return '<button class="btn' +
                (primary ? ' pri' : '') +
                '" data-troop-advance="' + esc(action) + '">' +
                esc(label) + '</button>';
        }

        if (!validRoll) {
            html +=
                '<label>Inserisci il risultato del D6</label>' +
                '<select id="bcTroopRoll">' +
                '<option value="">Seleziona risultato</option>' +
                [1,2,3,4,5,6].map(function (n) {
                    return '<option value="' + n + '">' +
                        n + '</option>';
                }).join('') +
                '</select><p>' +
                button('roll', 'Conferma tiro', true) +
                '</p>';
        } else {
            html += '<p>Risultato del D6: <b>' + roll + '</b></p>';

            if (roll <= 3) {
                html += '<p>Nessun cambiamento.</p>' +
                    button('none', 'Concludi avanzamento', true);
            } else {
                if (roll === 6) {
                    html += '<p>' +
                        button('hero', 'Promuovi a eroe', true) +
                        '</p>';
                }

                options.forEach(function (option, index) {
                    const label = option.model +
                        (
                            option.granted.length
                                ? ' + ' + option.granted.join(', ')
                                : ''
                        );

                    html += '<div style="margin:8px 0">' +
                        button('promotion:' + index, label, true) +
                        '<p style="font-size:12px">Wargear base: ' +
                        esc(option.base.join(', ') || 'Nessuno') +
                        '</p></div>';
                });

                if (result.unresolved.length) {
                    html += '<p>Profili da verificare: ' +
                        esc(result.unresolved.join(', ')) +
                        '</p>';
                }

                if (
                    roll <= 5 &&
                    !options.length &&
                    !result.unresolved.length
                ) {
                    html +=
                        '<p>Nessuna promozione disponibile.</p>' +
                        button(
                            'improve',
                            'Migliora Courage e Intelligence',
                            true
                        );
                }
            }
        }

        html += '<hr><div>' +
            button('cancel', 'Annulla', false) +
            button('manual', 'Gestione manuale', false) +
            '</div></div>';

        overlay.innerHTML = html;

        overlay.addEventListener('click', function (event) {
            event.stopPropagation();

            const btn = event.target.closest('[data-troop-advance]');

            if (!btn) return;

            const action = btn.dataset.troopAdvance;

            if (action === 'cancel') {
                overlay.remove();
                return;
            }

            if (
                S !== armyData ||
                !S.t.includes(unit) ||
                pending(unit) === 0 ||
                unit.inj
            ) {
                overlay.remove();
                toast('Personaggio non disponibile.');
                return;
            }

            if (action === 'roll') {
                const value = Number(
                    overlay.querySelector('#bcTroopRoll').value
                );

                if (!Number.isInteger(value) || value < 1 || value > 6) {
                    toast('Seleziona un risultato da 1 a 6.');
                    return;
                }

                unit.advTroopRoll = value;

                if (!save()) {
                    delete unit.advTroopRoll;
                    toast('Risultato non salvato. Riprova.');
                    return;
                }

                openTroopAdvancement(unit);
                return;
            }

            if (action === 'manual') {
                confirmBox(
                    'Concludere questo avanzamento senza applicare modifiche automatiche? Potrai gestire il personaggio manualmente.',
                    function () {
                        if (S !== armyData) return;

                        if (finishTroop(unit)) {
                            overlay.remove();
                        }
                    }
                );

                return;
            }

            if (action === 'hero' && roll === 6) {
                overlay.remove();
                openHeroPromotion(unit, true);
                return;
            }

            if (action === 'none' && roll <= 3 && validRoll) {
                if (finishTroop(unit)) {
                    overlay.remove();
                    toast('Avanzamento concluso.');
                }

                return;
            }

            if (
                action === 'improve' &&
                roll >= 4 &&
                roll <= 5 &&
                !options.length &&
                !result.unresolved.length
            ) {
                if (improveTroop(unit)) {
                    overlay.remove();
                    toast('Caratteristiche aggiornate.');
                }

                return;
            }

            if (action.startsWith('promotion:') && roll >= 4) {
                const index = Number(action.split(':')[1]);
                const option = options[index];

                if (!option) return;

                if (applyTroopPromotion(unit, option)) {
                    overlay.remove();
                    toast('Promozione completata!');
                }
            }
        });

        document.body.appendChild(overlay);
    }

    /* HERO CHARACTERISTIC LIMITS — phase 11.4B */

    const HERO_STATS = ['Mv','Fv','Sv','S','D','A','W','C','I'];
    const HERO_RESOURCES = ['Might','Will','Fate'];

    function heroStatPlan(unit, stat, delta) {
        const data = window.BCAdvancementData;
        const path = data.paths[unit.path];
        const profile = D.profiles[unit.model];
        const index = HERO_STATS.indexOf(stat);
        const resource = HERO_RESOURCES.indexOf(stat);
        const lower = ['Sv','C','I'].includes(stat);

        if (!path || !Array.isArray(profile) ||
            (index < 0 && resource < 0) ||
            !Number.isInteger(delta) || !delta ||
            (lower ? delta > 0 : delta < 0)) return null;

        const base = resource >= 0 ? 1 : profile[index];
        const values = resource >= 0 ? unit.mfw : unit.mod;
        if (!Array.isArray(values) || !Number.isFinite(base)) return null;
        const slot = resource >= 0 ? resource : index;
        const offset = Number(values[slot] || 0);
        if (!Number.isSafeInteger(offset)) return null;
        const current = resource >= 0 ? offset :
            base + (lower ? -offset : offset);
        // A zero Shoot Value denotes a model without a shooting value.
        if (lower && current <= 0) return null;

        const limits = [data.globalLimits[stat], path.limits[stat]];
        if (stat === 'Will' && path.globalWillMax) {
            limits[0] = {absolute: path.globalWillMax};
        }
        // Movement has no permitted increase unless the Path defines one.
        if (!limits[1]) return null;
        const bounds = limits.filter(Boolean).map(function (limit) {
            return Number.isFinite(limit.absolute) ? limit.absolute :
                base + limit.relative;
        });
        if (!bounds.length || bounds.some(b => !Number.isFinite(b))) return null;
        const maximum = lower ? Math.max(...bounds) : Math.min(...bounds);
        const next = lower ? Math.max(maximum, current + delta) :
            Math.min(maximum, current + delta);
        if (lower ? next >= current : next <= current) return null;
        // A +2 Will result may reach the cap without exceeding it.
        return {stat, current, next, maximum, slot,
            field: resource >= 0 ? 'mfw' : 'mod',
            value: resource >= 0 ? next : (lower ? base-next : next-base)};
    }

    function applyHeroStat(unit, stat, delta) {
        const plan = heroStatPlan(unit, stat, delta);
        if (!plan) return false;
        const values = unit[plan.field].slice();
        values[plan.slot] = plan.value;
        unit[plan.field] = values;
        return true;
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
        openHeroPromotion,
        getTroopPromotions,
        openTroopAdvancement,
        heroStatPlan,
        applyHeroStat
    });

})();

