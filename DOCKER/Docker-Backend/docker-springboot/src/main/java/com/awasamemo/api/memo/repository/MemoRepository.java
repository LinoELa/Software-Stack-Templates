package com.awasamemo.api.memo.repository;

import com.awasamemo.api.memo.model.Memo;
import java.util.List;
import java.util.Optional;

public interface MemoRepository {

    List<Memo> findAll();

    Optional<Memo> findById(Long id);

    Memo save(Memo memo);

    void deleteById(Long id);
}
