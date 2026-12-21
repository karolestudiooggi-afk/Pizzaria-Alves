/* ===== Dados da pizzaria: edite aqui ===== */
const ZAP='5579998232379';
const HORAS=[null,[18,23],[18,23],null,[18,23],[18,22],null]; // domingo a sábado
const X=[['bacon','Bacon em cubos',5],['calabresa','Calabresa',5],['mussarela','Mussarela',5],['presunto','Presunto',4],['tomate','Tomate',1],['cebola','Cebola',1],['catupiry','Catupiry premium',5],['cheddar','Cheddar premium',5],['palha','Batata palha',2],['milho','Milho',1],['ervilha','Ervilha',1]];
const TOP=[{n:'Calabresa',im:'calabresa',p:40,c:'#a81e22',a:'calabresa',b:'tomate',d:'Molho de tomate, mussarela, calabresa e orégano',r:'#d62828',bg:'#f9c9c0'},{n:'Frango c/ Catupiry',s:'Frango Catupiry',im:'frango',p:40,c:'#c4640f',a:'frango',b:'catupiry',d:'Molho de tomate, mussarela, frango, catupiry e orégano',r:'#d9791a',bg:'#fbdcae'},{n:'Portuguesa',im:'portuguesa',p:40,c:'#1f6040',a:'ovo',b:'pimentao',d:'Calabresa, presunto, tomate, pimentão, cebola, milho e ovos',r:'#2f7a4d',bg:'#cfe3c4'},{n:'Sergipana',im:'sergipana',p:45,c:'#22406b',a:'carne',b:'milho',d:'Carne do sol, milho, cebola, ovos e pimenta',r:'#22406b',bg:'#c5d8ee'}];
const M='Molho, mussarela, ';
const F=`Mussarela|Molho, mussarela e orégano|40
Margherita|${M}tomate e orégano|40
2 Queijos|${M}catupiry e orégano|40
3 Queijos|${M}catupiry, cheddar e orégano|40
Calabresa|${M}calabresa e orégano|40
Calabresa Acebolada|${M}calabresa, cebola e orégano|40
Calabresa com Ovos||40
Calabresa Crocante|${M}calabresa, milho, batata palha e orégano|40
Calabresa Rústica|${M}calabresa, pimentão, tomate, cebola, azeitona e orégano|40
Calabresa com Cream Cheese|${M}calabresa, cream cheese e orégano|45
Calabresa Especial Catupiry|${M}calabresa, catupiry especial e orégano|45
Baiana|${M}calabresa, pimenta e orégano|40
Baiana 1|${M}calabresa, pimenta, ovos e orégano|40
Baiana 2|${M}calabresa, milho, tomate, ervilha, pimenta e orégano|40
Nordestina 1|${M}calabresa, bacon, milho, pimentão e orégano|40
Nordestina 2|${M}calabresa, bacon, pimentão, milho e carne do sol|45
Portuguesa|${M}calabresa, presunto, tomate, pimentão, cebola, milho, ovos e orégano|40
Caipira|${M}frango, calabresa, cebola e orégano|40
Moda 1|${M}calabresa, frango, tomate, pimentão, cebola, milho, catupiry e cheddar|40
Moda 2|${M}calabresa, carne do sol, presunto, frango, tomate, pimentão, cebola e mais|45
Exagerada|${M}calabresa, presunto, frango, charque, carne do sol, bacon, milho e mais|50
Frango|${M}frango e orégano|40
Frango Acebolado|${M}frango, cebola e orégano|40
Frango com Ovos|${M}frango, ovos, cebola e orégano|40
Frango c/ Catupiry|${M}frango, catupiry e orégano|40
Frango c/ Cheddar|${M}frango, cheddar e orégano|40
Franbacon|${M}frango, bacon e orégano|40
Crocante|${M}frango, milho, batata palha e orégano|40
Frango com Carne do Sol|${M}frango, carne do sol e orégano|45
Frango com Cream Cheese|${M}frango, cream cheese e orégano|45
Frango Especial Catupiry|${M}frango, catupiry especial e orégano|45
Sergipana|${M}carne do sol, milho, cebola, ovos, pimenta e orégano|45
Carne do Sol|${M}carne do sol e orégano|45
Carne do Sol à Moda|${M}carne do sol, milho, cebola e orégano|45
Carne do Sol com Barbecue|${M}carne do sol e barbecue|45
Carne do Sol com Cream Cheese|${M}carne do sol, cream cheese e orégano|45
Carne do Sol Especial Catupiry|${M}carne do sol, catupiry especial e orégano|45
Charque|${M}charque e orégano|45
Charque à Moda|${M}charque, milho, cebola e orégano|45
Charque c/ Frango|${M}charque, frango e orégano|45
Charque com Cream Cheese|${M}charque, cream cheese e orégano|45
Charque Especial Catupiry|${M}charque e catupiry especial|45
Bacon|${M}bacon e orégano|40
Bacon com Ovos|${M}bacon, ovos e orégano|40
Bacon com Barbecue|${M}bacon e barbecue|40
Bacon com Catupiry||40
Bacon com Cheddar||40
Bacon com Catupiry Premium||45
Bacon com Cheddar Premium||45
Bacon com Cream Cheese||45
Camponesa|${M}bacon, milho, tomate e orégano|40
Presunto|${M}presunto e orégano|40
Presunto à Moda|Molho, presunto, cebola, milho e orégano|40
Presunto com Catupiry Premium||45
Presunto com Cheddar Premium||45
Presunto com Cream Cheese||45
Brasileirinha|${M}presunto, tomate, milho, ervilha, cebola e orégano|40
Atum||40
Milho|${M}milho e orégano|40
Milho à Moda|${M}catupiry, cheddar, milho, tomate, azeitona, pimentão e cebola|40
Chocolate|Mussarela e chocolate|40
Prestígio|Mussarela, chocolate e coco ralado|40
Paçoca|Mussarela, chocolate e paçoca|40
Romeu e Julieta|Mussarela e goiabada|40
Doce de Leite|Mussarela e doce de leite|40`.split('\n').map(l=>{const[n,d,p]=l.split('|');return{n,d,p:+p}});
