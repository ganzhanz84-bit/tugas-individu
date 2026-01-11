var wms_layers = [];

var format_DesaIndonesia_0 = new ol.format.GeoJSON();
var features_DesaIndonesia_0 = format_DesaIndonesia_0.readFeatures(json_DesaIndonesia_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaIndonesia_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaIndonesia_0.addFeatures(features_DesaIndonesia_0);
var lyr_DesaIndonesia_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaIndonesia_0, 
                style: style_DesaIndonesia_0,
                popuplayertitle: 'Desa Indonesia',
                interactive: true,
                title: '<img src="styles/legend/DesaIndonesia_0.png" /> Desa Indonesia'
            });
var format_bangunandesatitiuwnganselatan_1 = new ol.format.GeoJSON();
var features_bangunandesatitiuwnganselatan_1 = format_bangunandesatitiuwnganselatan_1.readFeatures(json_bangunandesatitiuwnganselatan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bangunandesatitiuwnganselatan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bangunandesatitiuwnganselatan_1.addFeatures(features_bangunandesatitiuwnganselatan_1);
var lyr_bangunandesatitiuwnganselatan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bangunandesatitiuwnganselatan_1, 
                style: style_bangunandesatitiuwnganselatan_1,
                popuplayertitle: 'bangunan desa titiuwngan selatan',
                interactive: true,
                title: '<img src="styles/legend/bangunandesatitiuwnganselatan_1.png" /> bangunan desa titiuwngan selatan'
            });
var format_sungaidesatitiwunganselatan_2 = new ol.format.GeoJSON();
var features_sungaidesatitiwunganselatan_2 = format_sungaidesatitiwunganselatan_2.readFeatures(json_sungaidesatitiwunganselatan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sungaidesatitiwunganselatan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sungaidesatitiwunganselatan_2.addFeatures(features_sungaidesatitiwunganselatan_2);
var lyr_sungaidesatitiwunganselatan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sungaidesatitiwunganselatan_2, 
                style: style_sungaidesatitiwunganselatan_2,
                popuplayertitle: 'sungai desa titiwungan selatan',
                interactive: true,
                title: '<img src="styles/legend/sungaidesatitiwunganselatan_2.png" /> sungai desa titiwungan selatan'
            });
var format_katorkepaladesadititiwunganselatan_3 = new ol.format.GeoJSON();
var features_katorkepaladesadititiwunganselatan_3 = format_katorkepaladesadititiwunganselatan_3.readFeatures(json_katorkepaladesadititiwunganselatan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_katorkepaladesadititiwunganselatan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_katorkepaladesadititiwunganselatan_3.addFeatures(features_katorkepaladesadititiwunganselatan_3);
var lyr_katorkepaladesadititiwunganselatan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_katorkepaladesadititiwunganselatan_3, 
                style: style_katorkepaladesadititiwunganselatan_3,
                popuplayertitle: 'kator kepala desa di titiwungan selatan',
                interactive: true,
                title: '<img src="styles/legend/katorkepaladesadititiwunganselatan_3.png" /> kator kepala desa di titiwungan selatan'
            });
var format_jalandesatitiwunganselatan_4 = new ol.format.GeoJSON();
var features_jalandesatitiwunganselatan_4 = format_jalandesatitiwunganselatan_4.readFeatures(json_jalandesatitiwunganselatan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalandesatitiwunganselatan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalandesatitiwunganselatan_4.addFeatures(features_jalandesatitiwunganselatan_4);
var lyr_jalandesatitiwunganselatan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalandesatitiwunganselatan_4, 
                style: style_jalandesatitiwunganselatan_4,
                popuplayertitle: 'jalan desa titiwungan selatan',
                interactive: true,
                title: '<img src="styles/legend/jalandesatitiwunganselatan_4.png" /> jalan desa titiwungan selatan'
            });

lyr_DesaIndonesia_0.setVisible(true);lyr_bangunandesatitiuwnganselatan_1.setVisible(true);lyr_sungaidesatitiwunganselatan_2.setVisible(true);lyr_katorkepaladesadititiwunganselatan_3.setVisible(true);lyr_jalandesatitiwunganselatan_4.setVisible(true);
var layersList = [lyr_DesaIndonesia_0,lyr_bangunandesatitiuwnganselatan_1,lyr_sungaidesatitiwunganselatan_2,lyr_katorkepaladesadititiwunganselatan_3,lyr_jalandesatitiwunganselatan_4];
lyr_DesaIndonesia_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_bangunandesatitiuwnganselatan_1.set('fieldAliases', {'id': 'id', 'nama_bgn': 'nama_bgn', 'keterengan': 'keterengan', });
lyr_sungaidesatitiwunganselatan_2.set('fieldAliases', {'id': 'id', 'nama_sunga': 'nama_sunga', 'keterengan': 'keterengan', });
lyr_katorkepaladesadititiwunganselatan_3.set('fieldAliases', {'id': 'id', 'nama_bgn': 'nama_bgn', 'keterangan': 'keterangan', 'foto': 'foto', });
lyr_jalandesatitiwunganselatan_4.set('fieldAliases', {'id': 'id', 'nama@jalan': 'nama@jalan', 'keterngan': 'keterngan', 'foto': 'foto', });
lyr_DesaIndonesia_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_bangunandesatitiuwnganselatan_1.set('fieldImages', {'id': '', 'nama_bgn': '', 'keterengan': '', });
lyr_sungaidesatitiwunganselatan_2.set('fieldImages', {'id': 'TextEdit', 'nama_sunga': 'TextEdit', 'keterengan': 'TextEdit', });
lyr_katorkepaladesadititiwunganselatan_3.set('fieldImages', {'id': 'TextEdit', 'nama_bgn': 'TextEdit', 'keterangan': 'TextEdit', 'foto': 'ExternalResource', });
lyr_jalandesatitiwunganselatan_4.set('fieldImages', {'id': 'TextEdit', 'nama@jalan': 'TextEdit', 'keterngan': 'TextEdit', 'foto': '', });
lyr_DesaIndonesia_0.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_bangunandesatitiuwnganselatan_1.set('fieldLabels', {'id': 'no label', 'nama_bgn': 'no label', 'keterengan': 'no label', });
lyr_sungaidesatitiwunganselatan_2.set('fieldLabels', {'id': 'no label', 'nama_sunga': 'no label', 'keterengan': 'no label', });
lyr_katorkepaladesadititiwunganselatan_3.set('fieldLabels', {'id': 'no label', 'nama_bgn': 'no label', 'keterangan': 'no label', 'foto': 'no label', });
lyr_jalandesatitiwunganselatan_4.set('fieldLabels', {'id': 'no label', 'nama@jalan': 'no label', 'keterngan': 'no label', 'foto': 'no label', });
lyr_jalandesatitiwunganselatan_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});