using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class AimLineScript : MonoBehaviour
{
    LineRenderer lr;
    void Awake()
    {
        lr = GetComponent<LineRenderer>();
        lr.positionCount = 2;
        lr.startWidth = 0.08f;
        lr.endWidth = 0.08f;
        lr.enabled = false;
    }

    public void ShowLine(Vector3 startPos, Vector3 endPos)
    {
        startPos.y = transform.position.y;
        endPos.y = transform.position.y;

        lr.enabled = true;
        lr.SetPosition(0, startPos);
        lr.SetPosition(1, endPos);
    }

    public void HideLine()
    {
        lr.enabled = false;
    }
}
