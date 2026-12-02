/* Automatic held-cel animation. Never changes the selected outfit or sends chat. */
(()=>{
 'use strict';
 const catalog={"dracona-camisa-anudada-v5.png":{"idle":"/static/conversation/camisa-idle.webp","listen":"/static/conversation/camisa-listen.webp","proud":"/static/conversation/camisa-proud.webp","angry":"/static/conversation/camisa-angry.webp","shy":"/static/conversation/camisa-shy.webp","quiet":"/static/conversation/camisa-quiet.webp","restricted":false},"dracona-toalla-v17.png":{"idle":"/static/conversation/toalla-idle.webp","listen":"/static/conversation/toalla-listen.webp","proud":"/static/conversation/toalla-proud.webp","angry":"/static/conversation/toalla-angry.webp","shy":"/static/conversation/toalla-shy.webp","quiet":"/static/conversation/toalla-quiet.webp","restricted":true},"dracona-sabana-v17.png":{"idle":"/static/conversation/sabana-idle.webp","listen":"/static/conversation/sabana-listen.webp","proud":"/static/conversation/sabana-proud.webp","angry":"/static/conversation/sabana-angry.webp","shy":"/static/conversation/sabana-shy.webp","quiet":"/static/conversation/sabana-quiet.webp","restricted":true},"dracona-almohada-v17.png":{"idle":"/static/conversation/almohada-idle.webp","listen":"/static/conversation/almohada-listen.webp","proud":"/static/conversation/almohada-proud.webp","angry":"/static/conversation/almohada-angry.webp","shy":"/static/conversation/almohada-shy.webp","quiet":"/static/conversation/almohada-quiet.webp","restricted":true},"dracona-corset-marfil-v5-joyas-v19.png":{"idle":"/static/conversation/corset-marfil-idle.webp","listen":"/static/conversation/corset-marfil-listen.webp","proud":"/static/conversation/corset-marfil-proud.webp","angry":"/static/conversation/corset-marfil-angry.webp","shy":"/static/conversation/corset-marfil-shy.webp","quiet":"/static/conversation/corset-marfil-quiet.webp","restricted":false},"dracona-cafe-casual-joyas-v19.png":{"idle":"/static/conversation/cafe-casual-idle.webp","listen":"/static/conversation/cafe-casual-listen.webp","proud":"/static/conversation/cafe-casual-proud.webp","angry":"/static/conversation/cafe-casual-angry.webp","shy":"/static/conversation/cafe-casual-shy.webp","quiet":"/static/conversation/cafe-casual-quiet.webp","restricted":false},"dracona-biker-v6-joyas-v19.png":{"idle":"/static/conversation/biker-v6-idle.webp","listen":"/static/conversation/biker-v6-listen.webp","proud":"/static/conversation/biker-v6-proud.webp","angry":"/static/conversation/biker-v6-angry.webp","shy":"/static/conversation/biker-v6-shy.webp","quiet":"/static/conversation/biker-v6-quiet.webp","restricted":false},"dracona-bolero-noche-v6-joyas-v19.png":{"idle":"/static/conversation/bolero-noche-v6-idle.webp","listen":"/static/conversation/bolero-noche-v6-listen.webp","proud":"/static/conversation/bolero-noche-v6-proud.webp","angry":"/static/conversation/bolero-noche-v6-angry.webp","shy":"/static/conversation/bolero-noche-v6-shy.webp","quiet":"/static/conversation/bolero-noche-v6-quiet.webp","restricted":false},"dracona-camisa-hombros-v6-joyas-v19.png":{"idle":"/static/conversation/camisa-hombros-v6-idle.webp","listen":"/static/conversation/camisa-hombros-v6-listen.webp","proud":"/static/conversation/camisa-hombros-v6-proud.webp","angry":"/static/conversation/camisa-hombros-v6-angry.webp","shy":"/static/conversation/camisa-hombros-v6-shy.webp","quiet":"/static/conversation/camisa-hombros-v6-quiet.webp","restricted":false},"dracona-corset-chaqueta-v6-joyas-v19.png":{"idle":"/static/conversation/corset-chaqueta-v6-idle.webp","listen":"/static/conversation/corset-chaqueta-v6-listen.webp","proud":"/static/conversation/corset-chaqueta-v6-proud.webp","angry":"/static/conversation/corset-chaqueta-v6-angry.webp","shy":"/static/conversation/corset-chaqueta-v6-shy.webp","quiet":"/static/conversation/corset-chaqueta-v6-quiet.webp","restricted":false},"dracona-gala-cristal-v6-joyas-v19.png":{"idle":"/static/conversation/gala-cristal-v6-idle.webp","listen":"/static/conversation/gala-cristal-v6-listen.webp","proud":"/static/conversation/gala-cristal-v6-proud.webp","angry":"/static/conversation/gala-cristal-v6-angry.webp","shy":"/static/conversation/gala-cristal-v6-shy.webp","quiet":"/static/conversation/gala-cristal-v6-quiet.webp","restricted":false},"dracona-gala-terciopelo-v5-joyas-v19.png":{"idle":"/static/conversation/gala-terciopelo-v5-idle.webp","listen":"/static/conversation/gala-terciopelo-v5-listen.webp","proud":"/static/conversation/gala-terciopelo-v5-proud.webp","angry":"/static/conversation/gala-terciopelo-v5-angry.webp","shy":"/static/conversation/gala-terciopelo-v5-shy.webp","quiet":"/static/conversation/gala-terciopelo-v5-quiet.webp","restricted":false},"dracona-halter-dorado-v5-joyas-v19.png":{"idle":"/static/conversation/halter-dorado-v5-idle.webp","listen":"/static/conversation/halter-dorado-v5-listen.webp","proud":"/static/conversation/halter-dorado-v5-proud.webp","angry":"/static/conversation/halter-dorado-v5-angry.webp","shy":"/static/conversation/halter-dorado-v5-shy.webp","quiet":"/static/conversation/halter-dorado-v5-quiet.webp","restricted":false},"dracona-denim-noche-v5-joyas-v19.png":{"idle":"/static/conversation/denim-noche-v5-idle.webp","listen":"/static/conversation/denim-noche-v5-listen.webp","proud":"/static/conversation/denim-noche-v5-proud.webp","angry":"/static/conversation/denim-noche-v5-angry.webp","shy":"/static/conversation/denim-noche-v5-shy.webp","quiet":"/static/conversation/denim-noche-v5-quiet.webp","restricted":false},"dracona-cuero-esmeralda-v5-joyas-v19.png":{"idle":"/static/conversation/cuero-esmeralda-v5-idle.webp","listen":"/static/conversation/cuero-esmeralda-v5-listen.webp","proud":"/static/conversation/cuero-esmeralda-v5-proud.webp","angry":"/static/conversation/cuero-esmeralda-v5-angry.webp","shy":"/static/conversation/cuero-esmeralda-v5-shy.webp","quiet":"/static/conversation/cuero-esmeralda-v5-quiet.webp","restricted":false},"dracona-kimono-moderno-v6-joyas-v19.png":{"idle":"/static/conversation/kimono-moderno-v6-idle.webp","listen":"/static/conversation/kimono-moderno-v6-listen.webp","proud":"/static/conversation/kimono-moderno-v6-proud.webp","angry":"/static/conversation/kimono-moderno-v6-angry.webp","shy":"/static/conversation/kimono-moderno-v6-shy.webp","quiet":"/static/conversation/kimono-moderno-v6-quiet.webp","restricted":false},"dracona-desayuno-joyas-v19.png":{"idle":"/static/conversation/desayuno-idle.webp","listen":"/static/conversation/desayuno-listen.webp","proud":"/static/conversation/desayuno-proud.webp","angry":"/static/conversation/desayuno-angry.webp","shy":"/static/conversation/desayuno-shy.webp","quiet":"/static/conversation/desayuno-quiet.webp","restricted":false},"dracona-vestuario-invierno-joyas-v19.png":{"idle":"/static/conversation/vestuario-invierno-v19-idle.png","proud":"/static/conversation/vestuario-invierno-v19-proud.png","restricted":false,"listen":"/static/conversation/vestuario-invierno-v19-listen.png","quiet":"/static/conversation/vestuario-invierno-v19-quiet.png","shy":"/static/conversation/vestuario-invierno-v19-shy.png","angry":"/static/conversation/vestuario-invierno-v19-angry.png"},"dracona-vestido-plateado-joyas-v19.png":{"idle":"/static/conversation/vestido-plateado-v19-idle.png","proud":"/static/conversation/vestido-plateado-v19-proud.png","restricted":false,"listen":"/static/conversation/vestido-plateado-v19-listen.png","quiet":"/static/conversation/vestido-plateado-v19-quiet.png","shy":"/static/conversation/vestido-plateado-v19-shy.png","angry":"/static/conversation/vestido-plateado-v19-angry.png"},"dracona-vestuario-trabajo-joyas-v19.png":{"idle":"/static/conversation/vestuario-trabajo-v19-idle.png","proud":"/static/conversation/vestuario-trabajo-v19-proud.png","restricted":false,"listen":"/static/conversation/vestuario-trabajo-v19-listen.png","quiet":"/static/conversation/vestuario-trabajo-v19-quiet.png","shy":"/static/conversation/vestuario-trabajo-v19-shy.png","angry":"/static/conversation/vestuario-trabajo-v19-angry.png"},"dracona-vestido-verano-joyas-v19.png":{"idle":"/static/conversation/vestido-verano-v19-idle.png","proud":"/static/conversation/vestido-verano-v19-proud.png","restricted":false,"listen":"/static/conversation/vestido-verano-v19-listen.png","quiet":"/static/conversation/vestido-verano-v19-quiet.png","shy":"/static/conversation/vestido-verano-v19-shy.png","angry":"/static/conversation/vestido-verano-v19-angry.png"},"dracona-yukata-festival-v18.png":{"idle":"/static/conversation/yukata-festival-v18-idle.png","proud":"/static/conversation/yukata-festival-v18-proud.png","restricted":false,"listen":"/static/conversation/yukata-festival-v18-listen.png","quiet":"/static/conversation/yukata-festival-v18-quiet.png","shy":"/static/conversation/yukata-festival-v18-shy.png","angry":"/static/conversation/yukata-festival-v18-angry.png"}};
 Object.values(catalog).forEach(item=>{ for(const kind of ['proud','angry','shy','quiet']) if(typeof item[kind]==='string'&&item[kind].endsWith('.webp')) item[kind]+='?v=27-motion-once-20261202'; });
 const portraitTable={"camisa-idle.webp":{"scale":1.01685,"x":-0.08567,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"camisa-listen.webp":{"scale":1.01685,"x":-0.08567,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"camisa-proud.webp":{"scale":1.01685,"x":0.00702,"y":0.00281,"ratio":1.0,"bottom":1,"cut":1},"camisa-angry.webp":{"scale":1.01685,"x":-0.08427,"y":0.00281,"ratio":1.0,"bottom":1,"cut":1},"camisa-shy.webp":{"scale":1.01685,"x":-0.08708,"y":0.00281,"ratio":1.0,"bottom":1,"cut":1},"camisa-quiet.webp":{"scale":1.01685,"x":-0.08567,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"toalla-idle.webp":{"scale":1.02309,"x":-0.00808,"y":0.01155,"ratio":0.8893905191873589,"bottom":1,"cut":1},"toalla-listen.webp":{"scale":1.02309,"x":-0.00808,"y":0.01155,"ratio":0.8893905191873589,"bottom":1,"cut":1},"toalla-proud.webp":{"scale":1.02309,"x":-0.00808,"y":0.01155,"ratio":0.8893905191873589,"bottom":1,"cut":1},"toalla-angry.webp":{"scale":1.02546,"x":-0.0081,"y":0.01157,"ratio":0.8893905191873589,"bottom":1,"cut":1},"toalla-shy.webp":{"scale":1.02309,"x":-0.00808,"y":0.00924,"ratio":0.8893905191873589,"bottom":1,"cut":1},"toalla-quiet.webp":{"scale":1.02309,"x":-0.00808,"y":0.00924,"ratio":0.8893905191873589,"bottom":1,"cut":1},"sabana-idle.webp":{"scale":1.01174,"x":-0.04577,"y":0.00704,"ratio":0.9396751740139211,"bottom":1,"cut":1},"sabana-listen.webp":{"scale":1.01174,"x":-0.04577,"y":0.00704,"ratio":0.9396751740139211,"bottom":1,"cut":1},"sabana-proud.webp":{"scale":1.01174,"x":-0.04577,"y":0.00704,"ratio":0.9396751740139211,"bottom":1,"cut":1},"sabana-angry.webp":{"scale":1.01651,"x":-0.04481,"y":0.00708,"ratio":0.9396751740139211,"bottom":1,"cut":1},"sabana-shy.webp":{"scale":1.01651,"x":-0.04481,"y":0.00708,"ratio":0.9396751740139211,"bottom":1,"cut":1},"sabana-quiet.webp":{"scale":1.01651,"x":-0.04481,"y":0.00708,"ratio":0.9396751740139211,"bottom":1,"cut":1},"almohada-idle.webp":{"scale":1.01176,"x":-0.05294,"y":0.00471,"ratio":0.9441860465116279,"bottom":1,"cut":1},"almohada-listen.webp":{"scale":1.01176,"x":-0.05294,"y":0.00471,"ratio":0.9441860465116279,"bottom":1,"cut":1},"almohada-proud.webp":{"scale":1.01176,"x":-0.05294,"y":0.00471,"ratio":0.9441860465116279,"bottom":1,"cut":1},"almohada-angry.webp":{"scale":1.01655,"x":-0.05319,"y":0.00473,"ratio":0.9441860465116279,"bottom":1,"cut":1},"almohada-shy.webp":{"scale":1.01655,"x":-0.05319,"y":0.00236,"ratio":0.9441860465116279,"bottom":1,"cut":1},"almohada-quiet.webp":{"scale":1.01655,"x":-0.05319,"y":0.00236,"ratio":0.9441860465116279,"bottom":1,"cut":1},"corset-marfil-idle.webp":{"scale":1.01117,"x":-0.09078,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"corset-marfil-listen.webp":{"scale":1.01117,"x":-0.09078,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"corset-marfil-proud.webp":{"scale":1.00836,"x":0.01532,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"corset-marfil-angry.webp":{"scale":1.01117,"x":-0.09218,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"corset-marfil-shy.webp":{"scale":1.01117,"x":-0.09078,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"corset-marfil-quiet.webp":{"scale":1.01117,"x":-0.09078,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"cafe-casual-idle.webp":{"scale":1.0226,"x":-0.03672,"y":0.0113,"ratio":1.0,"bottom":1,"cut":1},"cafe-casual-listen.webp":{"scale":1.0226,"x":-0.03672,"y":0.0113,"ratio":1.0,"bottom":1,"cut":1},"cafe-casual-proud.webp":{"scale":1.01972,"x":-0.03944,"y":0.01408,"ratio":1.0,"bottom":1,"cut":1},"cafe-casual-angry.webp":{"scale":1.01972,"x":-0.03521,"y":0.01408,"ratio":1.0,"bottom":1,"cut":1},"cafe-casual-shy.webp":{"scale":1.0226,"x":-0.03672,"y":0.01412,"ratio":1.0,"bottom":1,"cut":1},"cafe-casual-quiet.webp":{"scale":1.0226,"x":-0.03672,"y":0.0113,"ratio":1.0,"bottom":1,"cut":1},"biker-v6-idle.webp":{"scale":1.00836,"x":-0.07521,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"biker-v6-listen.webp":{"scale":1.00836,"x":-0.07521,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"biker-v6-proud.webp":{"scale":1.01117,"x":0.01257,"y":0.00559,"ratio":1.0,"bottom":1,"cut":1},"biker-v6-angry.webp":{"scale":1.00556,"x":-0.06111,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"biker-v6-shy.webp":{"scale":1.00836,"x":-0.06546,"y":0.00279,"ratio":1.0,"bottom":1,"cut":1},"biker-v6-quiet.webp":{"scale":1.00836,"x":-0.07521,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"bolero-noche-v6-idle.webp":{"scale":1.01401,"x":-0.01541,"y":0.0056,"ratio":1.0,"bottom":1,"cut":1},"bolero-noche-v6-listen.webp":{"scale":1.01401,"x":-0.01541,"y":0.0056,"ratio":1.0,"bottom":1,"cut":1},"bolero-noche-v6-proud.webp":{"scale":1.0226,"x":-0.03249,"y":0.01412,"ratio":1.0,"bottom":1,"cut":1},"bolero-noche-v6-angry.webp":{"scale":1.0226,"x":-0.01695,"y":0.01412,"ratio":1.0,"bottom":1,"cut":1},"bolero-noche-v6-shy.webp":{"scale":1.01972,"x":-0.0169,"y":0.01408,"ratio":1.0,"bottom":1,"cut":1},"bolero-noche-v6-quiet.webp":{"scale":1.01401,"x":-0.01541,"y":0.0056,"ratio":1.0,"bottom":1,"cut":1},"camisa-hombros-v6-idle.webp":{"scale":1.00556,"x":-0.00278,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"camisa-hombros-v6-listen.webp":{"scale":1.00556,"x":-0.00278,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"camisa-hombros-v6-proud.webp":{"scale":1.01117,"x":-0.02793,"y":0.00559,"ratio":1.0,"bottom":1,"cut":1},"camisa-hombros-v6-angry.webp":{"scale":1.00836,"x":-0.00557,"y":0.00279,"ratio":1.0,"bottom":1,"cut":1},"camisa-hombros-v6-shy.webp":{"scale":1.00836,"x":-0.00836,"y":0.00279,"ratio":1.0,"bottom":1,"cut":1},"camisa-hombros-v6-quiet.webp":{"scale":1.00556,"x":-0.00278,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"corset-chaqueta-v6-idle.webp":{"scale":1.00556,"x":-0.0625,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"corset-chaqueta-v6-listen.webp":{"scale":1.00556,"x":-0.0625,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"corset-chaqueta-v6-proud.webp":{"scale":1.00836,"x":0.0376,"y":0.00279,"ratio":1.0,"bottom":1,"cut":1},"corset-chaqueta-v6-angry.webp":{"scale":1.00556,"x":-0.0625,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"corset-chaqueta-v6-shy.webp":{"scale":1.00556,"x":-0.0625,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"corset-chaqueta-v6-quiet.webp":{"scale":1.00556,"x":-0.0625,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"gala-cristal-v6-idle.webp":{"scale":1.00836,"x":-0.07103,"y":0.00279,"ratio":1.0,"bottom":1,"cut":1},"gala-cristal-v6-listen.webp":{"scale":1.00836,"x":-0.07103,"y":0.00279,"ratio":1.0,"bottom":1,"cut":1},"gala-cristal-v6-proud.webp":{"scale":1.01117,"x":-0.06145,"y":0.00559,"ratio":1.0,"bottom":1,"cut":1},"gala-cristal-v6-angry.webp":{"scale":1.00836,"x":-0.06825,"y":0.00279,"ratio":1.0,"bottom":1,"cut":1},"gala-cristal-v6-shy.webp":{"scale":1.01117,"x":-0.06983,"y":0.00559,"ratio":1.0,"bottom":1,"cut":1},"gala-cristal-v6-quiet.webp":{"scale":1.00836,"x":-0.07103,"y":0.00279,"ratio":1.0,"bottom":1,"cut":1},"gala-terciopelo-v5-idle.webp":{"scale":1.00556,"x":-0.07639,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"gala-terciopelo-v5-listen.webp":{"scale":1.00556,"x":-0.07639,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"gala-terciopelo-v5-proud.webp":{"scale":1.00556,"x":0.0,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"gala-terciopelo-v5-angry.webp":{"scale":1.00556,"x":-0.075,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"gala-terciopelo-v5-shy.webp":{"scale":1.00556,"x":-0.075,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"gala-terciopelo-v5-quiet.webp":{"scale":1.00556,"x":-0.07639,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"halter-dorado-v5-idle.webp":{"scale":1.00556,"x":-0.08056,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"halter-dorado-v5-listen.webp":{"scale":1.00556,"x":-0.08056,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"halter-dorado-v5-proud.webp":{"scale":1.00556,"x":0.03889,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"halter-dorado-v5-angry.webp":{"scale":1.00556,"x":-0.08056,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"halter-dorado-v5-shy.webp":{"scale":1.00556,"x":-0.07917,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"halter-dorado-v5-quiet.webp":{"scale":1.00556,"x":-0.08056,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"denim-noche-v5-idle.webp":{"scale":1.00556,"x":-0.05417,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"denim-noche-v5-listen.webp":{"scale":1.00556,"x":-0.05417,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"denim-noche-v5-proud.webp":{"scale":1.00556,"x":-0.03333,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"denim-noche-v5-angry.webp":{"scale":1.00556,"x":-0.05417,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"denim-noche-v5-shy.webp":{"scale":1.00556,"x":-0.05417,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"denim-noche-v5-quiet.webp":{"scale":1.00556,"x":-0.05417,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"cuero-esmeralda-v5-idle.webp":{"scale":1.00556,"x":-0.04167,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"cuero-esmeralda-v5-listen.webp":{"scale":1.00556,"x":-0.04167,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"cuero-esmeralda-v5-proud.webp":{"scale":1.00556,"x":-0.07083,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"cuero-esmeralda-v5-angry.webp":{"scale":1.00556,"x":-0.04028,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"cuero-esmeralda-v5-shy.webp":{"scale":1.00556,"x":-0.04167,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"cuero-esmeralda-v5-quiet.webp":{"scale":1.00556,"x":-0.04167,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"kimono-moderno-v6-idle.webp":{"scale":1.01685,"x":-0.09551,"y":0.00281,"ratio":1.0,"bottom":1,"cut":1},"kimono-moderno-v6-listen.webp":{"scale":1.01685,"x":-0.09551,"y":0.00281,"ratio":1.0,"bottom":1,"cut":1},"kimono-moderno-v6-proud.webp":{"scale":1.01685,"x":-0.07584,"y":0.00281,"ratio":1.0,"bottom":1,"cut":1},"kimono-moderno-v6-angry.webp":{"scale":1.01685,"x":-0.08567,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"kimono-moderno-v6-shy.webp":{"scale":1.01117,"x":-0.09218,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"kimono-moderno-v6-quiet.webp":{"scale":1.01685,"x":-0.09551,"y":0.00281,"ratio":1.0,"bottom":1,"cut":1},"desayuno-idle.webp":{"scale":1.00556,"x":-0.06528,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"desayuno-listen.webp":{"scale":1.00556,"x":-0.06528,"y":0.0,"ratio":1.0,"bottom":1,"cut":1},"desayuno-proud.webp":{"scale":1.00836,"x":-0.06964,"y":0.00279,"ratio":1.0,"bottom":1,"cut":1},"desayuno-angry.webp":{"scale":1.01401,"x":-0.05602,"y":0.0056,"ratio":1.0,"bottom":1,"cut":1},"desayuno-shy.webp":{"scale":1.01401,"x":-0.07423,"y":0.0056,"ratio":1.0,"bottom":1,"cut":1},"desayuno-quiet.webp":{"scale":1.00556,"x":-0.06528,"y":0.0,"ratio":1.0,"bottom":1,"cut":1}};
 Object.assign(portraits,portraitTable);
 const input=document.querySelector('#q'),avatar=document.querySelector('#av');
 let replyUntil=0,quietUntil=0,suspendedUntil=0,replyOutfit='',expression='proud';
 let lastURL='',lastOutfit='',generation=0,hadVoice=false;
 let stillReplyKey='',stillReplyTimer=0,stillReplyIndex=0,stillReplyEpoch=0;
 const failed=new Set();
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function current(){return cur==='dracona'?CH.dracona.p[CH.dracona.sel]?.split('/').at(-1):null;}
 function entry(){return catalog[current()]||null;}
 function expressionFor(result){
  const emotion=sceneEmotion(result.scene_emotion,result.scene_action||'');
  if(emotion==='angry')return 'angry';
  if(emotion==='shy'||emotion==='affection')return 'shy';
  // A quiet action must not turn into speech or an angry smile.
  if(['sad','sleepy'].includes(emotion))return 'quiet';
  return 'proud';
 }
 function stopStillReply(){
  clearTimeout(stillReplyTimer);stillReplyTimer=0;stillReplyKey='';stillReplyEpoch++;
 }
 function showStillFrame(item,kind){
  const url=item[kind]||item.idle;
  if(!url||failed.has(url))return;
  if(url===lastURL)return;
  lastURL=url;const token=++generation;
  setImg(url,undefined,()=>{
   if(token!==generation)return;
   failed.add(url);lastURL='';avatar.dataset.motion='off';
  });
 }
 function animateStillReply(outfit,item){
  const key=outfit+':'+expression;
  if(stillReplyKey===key)return;
  stopStillReply();stillReplyKey=key;stillReplyIndex=0;
  const epoch=stillReplyEpoch;
  // Una sola secuencia por respuesta; el yukata hace el gesto una vez y vuelve a una pose cerrada.
  const frames=expression==='shy'
   ? [{kind:'shy',ms:1250}]
   : expression==='quiet'
    ? [{kind:'quiet',ms:900}]
    : expression==='angry'
     ? [{kind:'angry',ms:950},{kind:'listen',ms:320},{kind:'angry',ms:900}]
     : [{kind:'proud',ms:1000},{kind:'quiet',ms:500}];
  const holdKind=frames[frames.length-1].kind;
  const step=()=>{
   if(epoch!==stillReplyEpoch||stillReplyKey!==key)return;
   if(current()!==outfit||mode!=='avatar'||document.hidden){stopStillReply();return;}
   const remaining=replyUntil-Date.now();
   if(remaining>0&&remaining<900){showStillFrame(item,'quiet');stillReplyTimer=setTimeout(()=>renderMotion(),remaining);return;}
   if(stillReplyIndex>=frames.length){showStillFrame(item,holdKind);stillReplyTimer=0;return;}
   const frame=frames[stillReplyIndex++];
   showStillFrame(item,frame.kind);
   stillReplyTimer=setTimeout(step,frame.ms);
  };
  step();
 }
 function animateStillListen(outfit,item){
  const key=outfit+':listen';
  if(stillReplyKey===key)return;
  stopStillReply();stillReplyKey=key;stillReplyIndex=0;
  const epoch=stillReplyEpoch;
  const step=()=>{
   if(epoch!==stillReplyEpoch||stillReplyKey!==key)return;
   if(current()!==outfit||mode!=='avatar'||document.hidden){stopStillReply();return;}
   const blink=stillReplyIndex%2===1;
   showStillFrame(item,blink?'quiet':'listen');
   stillReplyIndex++;
   stillReplyTimer=setTimeout(step,blink?145:2850);
  };
  step();
 }
 function renderMotion(force=false){
  const outfit=current(),item=entry(),now=Date.now();
  if(outfit!==lastOutfit){generation++;lastOutfit=outfit;replyUntil=quietUntil=suspendedUntil=0;lastURL='';hadVoice=false;
   if(item)Object.values(item).filter(url=>typeof url==='string'&&url.endsWith('.png')).forEach(url=>{const preloaded=new Image();preloaded.src=url;});
  }
  if(!item||mode!=='avatar'||document.hidden){avatar.dataset.motion='off';return false;}
  if(now<suspendedUntil)return true;
  let phase='idle',kind='idle';
  if((state==='thinking'&&now>=replyUntil&&now>=quietUntil)||state==='listening'||input.value.trim())phase=kind='listen';
  else if(now<quietUntil){phase='reaction';kind='quiet';}
  else if(replyOutfit===outfit&&(now<replyUntil||state==='speaking')){phase='reply';kind=expression;}
  const url=item[kind]||item.idle;
  if(phase==='listen'&&url.endsWith('.png')){
   avatar.dataset.motion=phase;
   animateStillListen(outfit,item);
   return true;
  }
  if(phase==='reply'&&url.endsWith('.png')){
   avatar.dataset.motion=phase;
   animateStillReply(outfit,item);
   return true;
  }
  stopStillReply();
  if(!url||failed.has(url)){avatar.dataset.motion='off';return false;}
  avatar.dataset.motion=phase;
  if(force||url!==lastURL){
   lastURL=url;const token=++generation;
   setImg(url,undefined,()=>{
    if(token!==generation)return;
    failed.add(url);lastURL='';avatar.dataset.motion='off';
    const selected=CH[cur]?.p[CH[cur].sel];
    if(selected)setImg(selected);
   });
  }
  return true;
 }
 function accept(result){
  const item=entry();if(!item)return false;
  suspendedUntil=0;clearTimeout(gestureTimer);
  expression=expressionFor(result);replyOutfit=current();hadVoice=false;
  const text=spokenText(result.reply||'');
  replyUntil=text&&!result.reaction_only?Date.now()+Math.max(6500,Math.min(30000,text.length/14*1000)):0;
  quietUntil=replyUntil?0:Date.now()+6000;
  // askStored is still in 'thinking'; render after its synchronous completion.
  setTimeout(()=>renderMotion(),0);return true;
 }
 function onState(value){
  if(value==='thinking'){replyUntil=quietUntil=0;hadVoice=false;suspendedUntil=0;}
  if(value==='speaking')hadVoice=true;
  // Conserva la pose de respuesta durante el tiempo estimado del texto, aunque el audio termine antes.
  if(value==='idle'&&hadVoice){hadVoice=false;}
  renderMotion();
 }
 function mouthLevel(value){
  const svg=document.querySelector('#talk-mouth');if(!svg)return;
  const enabled=current()==='dracona-yukata-festival-v18.png'&&mode==='avatar'&&state==='speaking';
  const level=enabled?Math.max(0,Math.min(3,Math.round(Number(value)||0))):0;
  svg.dataset.level=String(level);svg.style.opacity=enabled?'1':'0';
 }
 window.lunaMotion={
  showOutfit:()=>renderMotion(true),accept,state:onState,
  supportsMouth:()=>current()==='dracona-yukata-festival-v18.png'&&mode==='avatar',
  mouthLevel,
  supports:()=>!!entry(),
  suspend:(duration)=>{suspendedUntil=Date.now()+duration;lastURL='';},
  cancel:()=>{replyUntil=quietUntil=0;replyOutfit='';lastURL='';renderMotion();},
  coverage:()=>({completed:Object.keys(catalog),total:CH.dracona.p.length})
 };
 input.addEventListener('input',()=>{
  if(mode==='avatar'){
   if(input.value.trim()&&state==='idle')setState('listening');
   else if(!input.value.trim()&&state==='listening')setState('idle');
  }
  renderMotion();
 });
 document.addEventListener('visibilitychange',()=>renderMotion(true));
 setInterval(()=>renderMotion(),200);
 renderMotion(true);
})();
