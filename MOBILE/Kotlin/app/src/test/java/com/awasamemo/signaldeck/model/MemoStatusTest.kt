package com.awasamemo.signaldeck.model

import org.junit.Assert.assertEquals
import org.junit.Test

class MemoStatusTest {
    @Test
    fun cyclesThroughExpectedOrder() {
        assertEquals(MemoStatus.WORKING, MemoStatus.DRAFT.next())
        assertEquals(MemoStatus.READY, MemoStatus.WORKING.next())
        assertEquals(MemoStatus.ARCHIVED, MemoStatus.READY.next())
        assertEquals(MemoStatus.DRAFT, MemoStatus.ARCHIVED.next())
    }
}
