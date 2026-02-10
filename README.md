1º          npm create vue@latest 


            # selecionar: Router + Pinia



2º          Escolher Vue e Pinia



3º          cd (Dish-pratos)*
            npm install
            npm run dev


4º          já dentro abro [src/App.vue] e deixo só:   <template>
                                                         <router-view />
                                                       <template>


5º          Na raiz do projeto (onde está o package.json), cria o ficheiro:          db.json(o stor dá)



6º          No package.json, em "scripts", adiciona:  ["json-server": "json-server --watch db.json --port 3000"]
            
Depois, no terminal:  npm run json-server  (se der erro ,é a pasta que esta mal colocada [cd note-keeper
                      npm run json-server])
           


7º      Criar as views



8º      Configurar o route.js:    src/router/index.js



9º      Criar api.js




10º      Criar src/stores/menu.js



11º           Confirmar que o Pinia está ligado ao projeto
              src/main.js

