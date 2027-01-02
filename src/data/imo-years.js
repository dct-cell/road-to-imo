// 历届 IMO 的主办地和当年的奖牌线，来自 imo-official.org。1980 年没有举办。
// 每行：年、国家、城市、满分和金银铜线、题号。空着的题在 problems/imo 里。
const IMO_YEARS=`
1959|罗马尼亚|Romania|布拉索夫|Brașov|40 37 36 33|,,,,,
1960|罗马尼亚|Romania|锡纳亚|Sinaia|44 41 37 33|,,,,,,
1961|匈牙利|Hungary|维斯普雷姆|Veszprém|40 37 34 30|,343e9f02f740587764,,bcd7007cb8636852ab,,
1962|捷克斯洛伐克|Czechoslovakia|捷克布杰约维采|České Budějovice|46 41 34 29|be1462b8a28ed68478,,,,,6970ebd7c883fe69ac,
1963|波兰|Poland|弗罗茨瓦夫|Wrocław|40 35 28 21|,,,d21820af09e107a2d3,,
1964|苏联|Soviet Union|莫斯科|Moscow|42 38 31 27|,,,,,
1965|民主德国|East Germany|柏林|Berlin|40 38 30 20|,,,d98cd6086f3b7c1901,,
1966|保加利亚|Bulgaria|索非亚|Sofia|40 39 34 31|2e674bb9630ef926e1,,,,,
1967|南斯拉夫|Yugoslavia|采蒂涅|Cetinje|42 38 30 22|b95946c3838db5d5d2,,,,,
1968|苏联|Soviet Union|莫斯科|Moscow|40 39 33 26|,,,,e4d907239a55c0d30d,
1969|罗马尼亚|Romania|布加勒斯特|Bucharest|40 40 30 24|,,,,,
1970|匈牙利|Hungary|凯斯特海伊|Keszthely|40 37 30 19|d764db851947afecd7,,,62befd95eb202f98ae,,
1971|捷克斯洛伐克|Czechoslovakia|日利纳|Žilina|42 35 23 11|,,,,,
1972|波兰|Poland|托伦|Toruń|40 40 30 19|,,,,,
1973|苏联|Soviet Union|莫斯科|Moscow|40 35 27 17|,,,,,
1974|民主德国|East Germany|爱尔福特|Erfurt|40 38 30 23|,9c19e1962841f7e451,,,,
1975|保加利亚|Bulgaria|布尔加斯|Burgas|40 39 32 23|,,,,,
1976|奥地利|Austria|利恩茨|Lienz|40 34 23 15|,,7050238e4a8bb112ca,,09d891e0f29e7d6928,
1977|南斯拉夫|Yugoslavia|贝尔格莱德|Belgrade|40 34 24 17|,472c10843e344022f8,,,,13c4c07e51dec48af7
1978|罗马尼亚|Romania|布加勒斯特|Bucharest|40 35 27 22|,,c1e7706996012adfb5,,,
1979|英国|United Kingdom|伦敦|London|40 37 29 20|,,,,,
1981|美国|United States|华盛顿|Washington|42 41 34 26|,,,,,
1982|匈牙利|Hungary|布达佩斯|Budapest|42 37 30 21|c2f462247da41c64a4,,,,,
1983|法国|France|巴黎|Paris|42 38 26 15|e8b9647863c5ae9d24,,c3a71692e12f2934a3,,,
1984|捷克斯洛伐克|Czechoslovakia|布拉格|Prague|42 40 26 17|6b098d149da64e1aa3,fa3793eeff24278b9a,,,,
1985|芬兰|Finland|约察|Joutsa|42 34 22 15|,,,87549b087c841a1870,,
1986|波兰|Poland|华沙|Warsaw|42 34 26 17|,,,,,
1987|古巴|Cuba|哈瓦那|Havana|42 42 32 18|0e29e7c9b0082b21a5,b09175c1a3c72c5da4,,ec41bfb4daeba2989e,,
1988|澳大利亚|Australia|堪培拉|Canberra|42 32 23 14|,,,5a51d5ef897b8d34be,,
1989|联邦德国|West Germany|不伦瑞克|Braunschweig|42 38 30 18|,,,,,
1990|中国|China|北京|Beijing|42 34 23 16|,,,,,
1991|瑞典|Sweden|锡格蒂纳|Sigtuna|42 39 31 19|,8c8a512835439c27f1,,,,
1992|俄罗斯|Russia|莫斯科|Moscow|42 32 24 14|,,,,,
1993|土耳其|Türkiye|伊斯坦布尔|Istanbul|42 30 20 11|,e45579f7cbaa7fbf76,,,811bdb1f2aaa58b897,
1994|||香港|Hong Kong|42 40 30 19|,,8f796ee3f9e38713fa,,,
1995|加拿大|Canada|多伦多|Toronto|42 37 29 19|de8e7a2b2159ba5122,d6b4b61768211b96b3,,,,
1996|印度|India|孟买|Mumbai|42 28 20 12|,,26738e121e05a6b942,e85d00640e205e8df8,,
1997|阿根廷|Argentina|马德普拉塔|Mar del Plata|42 35 25 15|,,,,,
1998|||台北|Taipei|42 31 24 14|,ab98388fdfcd70e313,33a33dedc6c80fe95f,e25e105754ebe037a0,,
1999|罗马尼亚|Romania|布加勒斯特|Bucharest|42 28 19 12|,,,,,
2000|韩国|South Korea|大田|Daejeon|42 30 21 11|0e3bbe5136efd65738,4066e73765ba60f497,50cddbd23a003d2240,e39ff075b3f620c59a,3d4d38fefa4a7daf92,6573493f6836a6a83d
2001|美国|United States|华盛顿|Washington|42 30 20 11|9f179b39851d5facd5,c5be6ed02821b55ee2,438585d533f7236c72,c34167a5b4d491d655,b2c176835a193cffe2,389cb09c9e9d04e306
2002|英国|United Kingdom|格拉斯哥|Glasgow|42 29 23 14|b66b0e182251ddc6ae,eaf4c9d75ac25c51fd,071991f31f355f0c79,54022d490ed6d2354a,e7cb2d500797cc8dff,36115966808da9e560
2003|日本|Japan|东京|Tokyo|42 29 19 13|d883d48e8471067bf0,7a3c3a6dfaf81e1466,7ec9be2299e5a166d3,b8e5ccc19eca384e04,6499b16f453c2419be,6bf821dcf60124e919
2004|希腊|Greece|雅典|Athens|42 32 24 16|1cc999b1aff7cd9922,2d79cde50a14cdd0a0,ef6cef1cea5ab7e278,f49f5a63e6f1b03be3,246ce39920ec363e53,2417dfa9b60f0624d3
2005|墨西哥|Mexico|梅里达|Mérida|42 35 23 12|d70f6b4c7320edf329,7de733b71a607f1076,dca978bd20ebe44217,6cf2c1e8144439684b,bdf2523d3e4e1719c1,4c45da59482b3b0fc8
2006|斯洛文尼亚|Slovenia|卢布尔雅那|Ljubljana|42 28 19 15|6bcfbd9be26ab63a85,facdbbfd9ad01bdf3f,2f8638e19d37e3fc78,bce38364c61f1d3b3a,ee7f2aed9c8df0179d,c45d1bc6cd2b2ab26a
2007|越南|Vietnam|河内|Hanoi|42 29 21 14|bc88b5f5d9d29cb969,435eca54c305a09099,256156820301f29aa8,b41caadd414a626e7d,acf33e6b215db021ca,8c70f3e16cf80ac0eb
2008|西班牙|Spain|马德里|Madrid|42 31 22 15|7f7f2fad9dd7b3d208,37c9e99e08053d750e,32fdbb1c7967c61ac9,cf65787069ba2f8192,a79a40d52814516711,e3f96769e93b13f8f7
2009|德国|Germany|不来梅|Bremen|42 32 24 14|178865a88fd6549b68,65d48c3eb74a0c47a9,3fcbf49ef95d5c7d24,72ac668418b8226084,067b68dd1d79f2af2b,eb3a1f075a59c2f1db
2010|哈萨克斯坦|Kazakhstan|阿斯塔纳|Astana|42 27 21 15|f7434dbe15f6c4da77,fcd93238318d4097d2,3755a9855c64ff30ee,c82cc7444c586d1422,0d601072714f8080d9,fb9822b343664ed8a8
2011|荷兰|Netherlands|阿姆斯特丹|Amsterdam|42 28 22 16|c3310641248cf26d8b,505e7e939baf349ee6,244d8a9fa316ced771,b153d1987ed5ca63b7,6011a5e4a866f4f3e7,571122158a898d881a
2012|阿根廷|Argentina|马德普拉塔|Mar del Plata|42 28 21 14|af361364dbdf453008,c543c92d1c20494155,4d093e5e76281379f9,c0e4a95db2f852b2f3,67e5cad352b0d50769,b604f153838faf3709
2013|哥伦比亚|Colombia|圣玛尔塔|Santa Marta|42 31 24 15|f8a50d687ff3c1115d,328ad7b4fc57da165e,df62229c43cc14b23f,acdf0060db6e669af6,ea28c33097dc806fef,61b1bcf0de8b5929ee
2014|南非|South Africa|开普敦|Cape Town|42 29 22 16|63f32e6fff449dae6a,3a3336fdcdadc93527,a5f94549d76fce5c63,6004b1cbc161b29a8c,8fc38724367261c63b,c0b447bf53c5dd41ef
2015|泰国|Thailand|清迈|Chiang Mai|42 26 19 14|228f4ad7740e58fd52,5ce2d9c8f581250904,59f5c24d29878155c6,41efe6172604a100d1,3caa4f92b297eaac4b,442562e101cfb32ebb
2016|||香港|Hong Kong|42 29 22 16|97d47f3234fb3194c0,688b82701ad040044d,de9c0895cca8c8359c,75a174f5d7b60f963e,204da24cf6bd577411,10c6afb60d4a9d5646
2017|巴西|Brazil|里约热内卢|Rio de Janeiro|42 25 19 16|33b2658fe5edcf3e36,7aba97610e7826a45b,15b52d421501ab569b,447f6547b00b10cf19,6de5359fd58313785f,0c2d9d556ae25e7ac2
2018|罗马尼亚|Romania|克卢日-纳波卡|Cluj-Napoca|42 31 25 16|68b43a1c92c382715d,954b3dbaee725e9710,7509b42e2bb493c928,5d28c8de0e73ec077c,4bf746c5e87213a744,b6a6d36d229dfb2acf
2019|英国|United Kingdom|巴斯|Bath|42 31 24 17|fe1025bea2c890a28b,a14c676373618acb24,b215850dbfec765a17,cd63b07740788c7bb0,0623570ee14e289e32,bbe7ea0ad57a36a44c
2020|俄罗斯|Russia|圣彼得堡|St Petersburg|42 31 24 15|c74bd90df2de33e8cc,4ff169e5697aef7ba1,77f9fc39223f330b0f,b11e5982c98e6ed891,5226cc2b532bc04634,e7dc3f0a8743796944
2021|俄罗斯|Russia|圣彼得堡|St Petersburg|42 24 19 12|9c73d78821704c8b44,39f33e9ea82422c5ca,13c5a0a6e38393a5d3,8a5f7ca1045d7c458d,7163051de9de075a9c,7f0a953916d28ceea8
2022|挪威|Norway|奥斯陆|Oslo|42 34 29 23|8568af8497b2b632b9,28ff19f14cd963ee89,1af8021784e8a57958,2a83ee7c3aab193b0a,2a9a112300ad3cf05c,f043eefe96cb53a29a
2023|日本|Japan|千叶|Chiba|42 32 25 18|2f7d2cfbde58308319,80d56a4eb336da776c,f58c5112fcc2678ea8,18377b9b30f9f512f7,a6af5ae73032a26536,c1744c5b737a34f024
2024|英国|United Kingdom|巴斯|Bath|42 29 22 16|62506fd155592c0e2a,2f91f90ccec8f3658a,6d4895dea66e4f199a,5a89af1ee8b333c651,82da3e96eb120e211f,7b65d5559a92f8e638
2025|澳大利亚|Australia|阳光海岸|Sunshine Coast|42 35 28 19|3da4530f8c572ec3a4,86f6946cdd9592f631,adf0f59903147b337f,e57017f96a094e193a,39b02fb62dfe947b10,c407c6a25a0e4ca06a
2026|中国|China|上海|Shanghai|42 29 23 16|4d326d839431de608b,ab709d30b2e25f9a6c,424044ccdf875f7fec,dbeacff686800987ce,26968fe4a883648c0c,dd003deafdda30bdcb
`.trim().split('\n').map(s=>{const [y,zh,en,cz,ce,c,q]=s.split('|'),[max,...cuts]=c.split(' ').map(Number);return {year:+y,land:{zh,en},city:{zh:cz,en:ce},max,cuts,ids:q.split(',')}});
for(const x of CURATED)if(x.hall==='imo'){const y=IMO_YEARS.find(y=>y.year===x.year);if(y&&!y.ids[x.num-1])y.ids[x.num-1]=x.id}
