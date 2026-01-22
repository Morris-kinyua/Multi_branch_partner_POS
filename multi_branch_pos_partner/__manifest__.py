# -*- coding: utf-8 -*-
{
    'name': "Multi Branch POS Partner",
    'summary': "Add branch field to POS partner form",
    'author': "Morris-kinyua",
    'category': 'Point of Sale',
    'version': '16.0.1.0.0',
    'depends': ['point_of_sale', 'multi_branch_base'],
    'data': [],
    'assets': {
        'point_of_sale.assets': [
            'multi_branch_pos_partner/static/src/js/DB.js',
            'multi_branch_pos_partner/static/src/js/models.js',
            'multi_branch_pos_partner/static/src/js/PartnerDetailsEdit.js',
            'multi_branch_pos_partner/static/src/xml/PartnerDetailsEdit.xml',
        ],
    },
    'installable': True,
    'auto_install': False,
}
