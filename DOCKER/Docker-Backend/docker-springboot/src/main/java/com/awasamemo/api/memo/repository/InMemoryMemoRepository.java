package com.awasamemo.api.memo.repository;

import com.awasamemo.api.memo.model.Memo;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;
import java.util.concurrent.atomic.AtomicLong;
import org.springframework.stereotype.Repository;

@Repository
public class InMemoryMemoRepository implements MemoRepository {

    private final ConcurrentMap<Long, Memo> storage = new ConcurrentHashMap<>();
    private final AtomicLong sequence = new AtomicLong(0);

    @Override
    public List<Memo> findAll() {
        return storage.values().stream()
            .sorted(Comparator.comparing(Memo::id).reversed())
            .toList();
    }

    @Override
    public Optional<Memo> findById(Long id) {
        return Optional.ofNullable(storage.get(id));
    }

    @Override
    public Memo save(Memo memo) {
        Memo valueToStore = memo;

        if (memo.id() == null) {
            valueToStore = new Memo(
                sequence.incrementAndGet(),
                memo.title(),
                memo.content(),
                memo.createdAt(),
                memo.updatedAt()
            );
        }

        storage.put(valueToStore.id(), valueToStore);
        return valueToStore;
    }

    @Override
    public void deleteById(Long id) {
        storage.remove(id);
    }
}
