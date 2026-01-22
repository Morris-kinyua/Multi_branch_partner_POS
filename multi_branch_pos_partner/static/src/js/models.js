odoo.define('multi_branch_pos_partner.models', function (require) {
    'use strict';

    const { PosGlobalState } = require('point_of_sale.models');
    const Registries = require('point_of_sale.Registries');

    const PosGlobalStateExtend = (PosGlobalState) => class extends PosGlobalState {
        async _processData(loadedData) {
            await super._processData(...arguments);
            if (loadedData['res.branch']) {
                this.db.add_res_branch(loadedData['res.branch']);
            }
        }
    };

    Registries.Model.extend(PosGlobalState, PosGlobalStateExtend);
});
