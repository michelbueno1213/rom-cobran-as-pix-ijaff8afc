migrate(
  (app) => {
    // Restringe leitura de cobranças ao dono (antes públicas com listRule/viewRule vazias)
    const rule = '@request.auth.id != "" && user_id = @request.auth.id'
    for (const name of ['rom_charges', 'rom_homolog_charges']) {
      const col = app.findCollectionByNameOrId(name)
      col.listRule = rule
      col.viewRule = rule
      app.save(col)
    }
  },
  (app) => {
    // Reverter mantém a regra restritiva: voltar para leitura pública expõe cobranças de todos os clientes
    const rule = '@request.auth.id != "" && user_id = @request.auth.id'
    for (const name of ['rom_charges', 'rom_homolog_charges']) {
      const col = app.findCollectionByNameOrId(name)
      col.listRule = rule
      col.viewRule = rule
      app.save(col)
    }
  },
)
