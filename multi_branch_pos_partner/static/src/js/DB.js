odoo.define('multi_branch_pos_partner.DB', function (require) {
    'use strict';

    const PosDB = require('point_of_sale.DB');

    PosDB.include({
        init: function(options) {
            this._super.apply(this, arguments);
            this.res_branch = [];
        },

        add_res_branch: function(branches) {
            this.res_branch = branches;
        },

        get_res_branch: function() {
            return this.res_branch;
        },
    });
});
