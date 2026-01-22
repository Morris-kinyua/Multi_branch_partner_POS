# -*- coding: utf-8 -*-
from odoo import models


class PosSession(models.Model):
    _inherit = 'pos.session'

    def _loader_params_res_partner(self):
        result = super()._loader_params_res_partner()
        result['search_params']['fields'].append('branch_id')
        return result

    def _pos_ui_models_to_load(self):
        result = super()._pos_ui_models_to_load()
        result.append('res.branch')
        return result

    def _loader_params_res_branch(self):
        return {'search_params': {'domain': [], 'fields': ['id', 'name']}}

    def _get_pos_ui_res_branch(self, params):
        return self.env['res.branch'].search_read(**params['search_params'])
