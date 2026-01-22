odoo.define('multi_branch_pos_partner.PartnerDetailsEdit', function (require) {
    'use strict';

    const Registries = require("point_of_sale.Registries");
    const PartnerDetailsEdit = require("point_of_sale.PartnerDetailsEdit");

    const PartnerDetailsEditExtend = PartnerDetailsEdit => class extends PartnerDetailsEdit {
        get branchOptions() {
            return this.env.pos.db.get_res_branch() || [];
        }

        onChangeBranch(ev) {
            const value = ev.target.value ? parseInt(ev.target.value) : false;
            this.props.partner.branch_id = value;
        }
    };

    Registries.Component.extend(PartnerDetailsEdit, PartnerDetailsEditExtend);
});
