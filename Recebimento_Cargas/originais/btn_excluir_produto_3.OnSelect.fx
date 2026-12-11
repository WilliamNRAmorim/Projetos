//RemoveIf(col_transbordo, ID = id);
RemoveIf(Transbordo_W03, ID = id);
Refresh(Transbordo_W03);
    ClearCollect(
        filtro_transb,
        FirstN(
            Sort(
                Transbordo_W03,
                ID,
                SortOrder.Descending
            ),
            2000
        )
    );
Set(vis_ctnr_excluir_1, false);
Notify("Registro excluído com sucesso!", NotificationType.Success, 2000)
